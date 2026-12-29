// The narrow, declarative interchange shared by SVG, PowerPoint and Figma.
(() => {
  'use strict';
  // Additional families can be chosen explicitly without changing the three presets.
  const fontFamilies={
    'sans-serif':['Avenir Next','Helvetica Neue','Gill Sans','Futura','Optima','DIN Condensed','Verdana','Trebuchet MS','Arial Narrow'],
    serif:['Baskerville','Iowan Old Style','Palatino','Times New Roman','Charter','Didot','Cochin','Rockwell','American Typewriter'],
    monospace:['Menlo','Monaco','Courier New','Andale Mono'],
    handwritten:['Noteworthy','Marker Felt']
  };
  for(const names of Object.values(fontFamilies))Object.freeze(names);
  Object.freeze(fontFamilies);
  const fontNames=Object.freeze(['Arial','Georgia','Chalkboard SE',...Object.values(fontFamilies).flat()]);
  function fontStack(font='Arial'){
    if(font==='Georgia')return 'Georgia, Times New Roman, serif';
    if(fontFamilies.serif.includes(font))return font+', Georgia, serif';
    if(fontFamilies.monospace.includes(font))return font+', monospace';
    if(fontFamilies.handwritten.includes(font))return font+', Chalkboard SE, cursive';
    return (font==='Arial'?'':font+', ')+'Arial, Helvetica, PingFang SC, sans-serif';
  }
  const round=x=>Math.round(x*100)/100;
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  function walk(nodes,fn){
    for(const n of nodes){fn(n);if(n.type==='group')walk(n.children,fn);}
  }
  function validate(scene){
    const finite=x=>Number.isFinite(x)&&Math.abs(x)<=32768;
    const str=(v,max)=>typeof v==='string'&&v.length<=max&&v.isWellFormed()&&!/[\x00-\x1f\ufffe\uffff]/.test(v);
    const color=v=>v==null||v==='none'||(typeof v==='string'&&/^#[a-fA-F0-9]{6}$/.test(v));
    const check=(ok,item)=>{if(!ok)throw Error('无效的图层数据 · '+item);};
    check(scene?.version===1 && str(scene.name,160)&&[scene.width,scene.height].every(x=>finite(x)&&x>=16),'canvas');
    const allowed=(obj,keys)=>Object.keys(obj).every(key=>keys.includes(key));
    check(allowed(scene,['version','name','width','height','nodes','notices','font']),'scene keys');
    check(scene.font===undefined||fontNames.includes(scene.font),'font');
    if(scene.notices!==undefined)check(Array.isArray(scene.notices)&&scene.notices.length<=64&&
      scene.notices.every(v=>typeof v==='string'&&v.length<=40000&&v.isWellFormed()&&
        !/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/.test(v)),'notices');
    const geometry=['x','y','w','h'];
    const extra={group:['children'],path:['d','dash'],text:[...geometry,'text','size','bold','align'],rect:[...geometry,'r'],ellipse:geometry};
    let total=0,chars=0;
    function visit(nodes,depth){
      check(depth<=10&&Array.isArray(nodes)&&nodes.length>0,'nodes');
      for(const n of nodes){
        check(++total<=3500&&str(n?.name,180),'name');
        check(typeof n.type==='string'&&Object.hasOwn(extra,n.type)&&
          allowed(n,['type','name',...extra[n.type],...(n.type==='group'?[]:['fill','stroke','sw'])]),'node keys');
        for(const prop of ['dash','bold'])if(n[prop]!==undefined)check(typeof n[prop]==='boolean',prop);
        if(n.type==='group'){visit(n.children,depth+1);continue;}
        check(color(n.fill)&&color(n.stroke)&&(n.sw===undefined||finite(n.sw)&&n.sw>=0&&n.sw<=500),'color');
        if(n.type==='path'){
          check(str(n.d,140000)&&(chars+=n.d.length)<2000000&&/^M[MLCQZ \d.,-]+$/.test(n.d),'path');
          let need=0;
          for(const token of n.d.match(/[MLCQZ]|-?\d+(?:\.\d+)?|[^ ,]/g)||[]){
            if(/[MLCQZ]/.test(token)){
              check(!need,'path command');
              need=({M:2,L:2,C:6,Q:4,Z:0})[token];
            }else{check(need>0&&finite(Number(token)),'path point');need--;}
          }
          check(!need,'incomplete path');continue;
        }
        check(['text','rect','ellipse'].includes(n.type)&&[n.x,n.y,n.w,n.h].every(finite)&&n.w>0&&n.h>0,'geometry');
        if(n.type==='text')check(str(n.text,600)&&finite(n.size)&&n.size>=1.34&&n.size<500&&
          ['left','center','right',undefined].includes(n.align),'text');
        if(n.r!==undefined)check(finite(n.r)&&n.r>=0,'radius');
      }
    }
    visit(scene.nodes,0);
    return scene;
  }
  function svg(scene){
    validate(scene);
    let index=0;
    function render(n){
      const attr='id="layer-'+(++index)+'" data-name="'+esc(n.name)+'"';
      if(n.type==='group')return '<g '+attr+'>'+n.children.map(render).join('')+'</g>';
      const paint=attr+' fill="'+(n.fill||'none')+'" stroke="'+(n.stroke||'none')+'" stroke-width="'+(n.sw??1)+'"'+
        (n.dash?' stroke-dasharray="11 10"':'');
      if(n.type==='path')return '<path '+paint+' d="'+n.d+'"/>';
      if(n.type==='ellipse')return '<ellipse '+paint+' cx="'+(n.x+n.w/2)+'" cy="'+(n.y+n.h/2)+'" rx="'+n.w/2+'" ry="'+n.h/2+'"/>';
      if(n.type==='rect')return '<rect '+paint+' x="'+n.x+'" y="'+n.y+'" width="'+n.w+'" height="'+n.h+'" rx="'+(n.r||0)+'"/>';
      const k=n.align==='center'?.5:n.align==='right'?1:0;
      return '<text '+paint+' x="'+round(n.x+k*n.w)+'" y="'+round(n.y+n.h/2+n.size*.34)+'" text-anchor="'+
        (k===0?'start':k===1?'end':'middle')+'" font-weight="'+(n.bold?700:400)+'" font-size="'+n.size+'">'+esc(n.text)+'</text>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="'+scene.width+'" height="'+scene.height+'" viewBox="0 0 '+scene.width+' '+scene.height+
      '" font-family="'+fontStack(scene.font)+'" stroke-linecap="round" stroke-linejoin="round"><title>'+esc(scene.name)+'</title>'+
      (Array.isArray(scene.notices)?'<metadata>'+esc(scene.notices.join('\n'))+'</metadata>':'')+scene.nodes.map(render).join('')+'</svg>';
  }
  function canvas(name,width=1600,height=900){
    const scene={version:1,name,width,height,nodes:[]};
    let target=scene.nodes;
    const add=(type,name,x,y,w,h,o)=>target.push({type,name,x,y,w,h,...o});
    function group(name,draw){
      const parent=target;
      target=[];
      try{draw();if(target.length)parent.push({type:'group',name,children:target});}
      finally{target=parent;}
    }
    const rect=(name,x,y,w,h,fill,r=0,stroke='none',sw=1)=>add('rect',name,x,y,w,h,{fill,r,stroke,sw});
    const oval=(name,cx,cy,rx,ry,fill,stroke='none',sw=1)=>add('ellipse',name,cx-rx,cy-ry,rx*2,ry*2,{fill,stroke,sw});
    const path=(name,d,fill='none',stroke='none',sw=1,dash=false)=>target.push({type:'path',name,d,fill,stroke,sw,dash});
    const line=(name,x1,y1,x2,y2,stroke,sw=2,dash=false)=>path(name,'M '+[x1,y1].map(round).join(' ')+' L '+[x2,y2].map(round).join(' '),'none',stroke,sw,dash);
    const text=(name,text,x,y,w,size,fill,bold=false,align='left')=>add('text',name,x,y,w,round(size*1.22),{text,size,fill,bold,align});
    return {scene,group,rect,oval,path,line,text};
  }
  const api={canvas,svg,validate,walk,round,fontFamilies,fontNames};
  globalThis.AtlasScene=api;
  if(typeof module!=='undefined')module.exports=api;
})();
