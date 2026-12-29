// Native DrawingML export for FigureAtlas scenes. No raster fallback or remote resources.
(() => {
  'use strict';
  if(typeof module!=='undefined' && module.exports)require('../craft/scene');
  const base = 'http://schemas.openxmlformats.org/';
  const rel = base + 'officeDocument/2006/relationships';
  const ns = `xmlns:p="${base}presentationml/2006/main" xmlns:a="${base}drawingml/2006/main" xmlns:r="${rel}"`;
  const xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const emu = n => Math.round(n*9525);
  const pt = ([x,y]) => `<a:pt x="${x}" y="${y}"/>`;
  function check(ok, what) {
    if (!ok) throw Error('PPTX 导出失败，检查' + what);
  }
  function escape(value) {
    check(typeof value==='string' && value.length<=32767 && !/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/.test(value),'文字');
    return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  }
  function color(value='none') {
    if (value==null || value==='none') return '<a:noFill/>';
    check(typeof value==='string' && /^#[\da-f]{6}$/i.test(value),'颜色');
    return `<a:solidFill><a:srgbClr val="${value.slice(1).toUpperCase()}"/></a:solidFill>`;
  }
  function extent(boxes) {
    let left=Infinity, top=Infinity, right=-Infinity, bottom=-Infinity;
    for (const {x,y,w=0,h=0} of boxes) {
      left=Math.min(left,x);
      top=Math.min(top,y);
      right=Math.max(right,x+w);
      bottom=Math.max(bottom,y+h);
    }
    return {x:left,y:top,w:Math.max(1,right-left),h:Math.max(1,bottom-top)};
  }
  function transform({x,y,w,h}, group=false) {
    const off=`x="${x}" y="${y}"`, size=`cx="${w}" cy="${h}"`;
    // The scene uses absolute coordinates even in subgroups. An identity child
    // transform preserves them and leaves each group's selection bounds tight.
    return `<a:xfrm><a:off ${off}/><a:ext ${size}/>${group?`<a:chOff ${off}/><a:chExt ${size}/>`:''}</a:xfrm>`;
  }
  const commands = {M:['moveTo',1], L:['lnTo',1], Q:['quadBezTo',2], C:['cubicBezTo',3], Z:['close',0]};
  const finite = x => Number.isFinite(x) && Math.abs(x)<=100000;
  function freeform(d, budget) {
    check(typeof d==='string' && d.length<=500000,'路径长度');
    const tokens=d.match(/[MLQCZ]|[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|[^\s,]/g) || [];
    check(tokens[0]==='M','路径起点');
    const parts=[], points=[];
    let i=0, op;
    while (i<tokens.length) {
      if (Object.hasOwn(commands,tokens[i])) op=tokens[i++];
      check(op && --budget.segments>=0,'路径命令或数量');
      const [tag,count]=commands[op], args=[];
      for (let j=0;j<count;j++) {
        const x=Number(tokens[i++]), y=Number(tokens[i++]);
        check(finite(x) && finite(y),'路径坐标');
        const p={x:emu(x), y:emu(y)};
        points.push(p);
        args.push(p);
      }
      parts.push({tag,args});
      if (op==='M') op='L';
      if (op==='Z') op=null;
    }
    const box=extent(points);
    const path=parts.map(({tag,args})=>args.length?
      `<a:${tag}>${args.map(({x,y})=>pt([x-box.x,y-box.y])).join('')}</a:${tag}>`:'<a:close/>').join('');
    const geom='<a:custGeom><a:avLst/><a:gdLst/><a:ahLst/><a:cxnLst/>'+
      `<a:rect l="l" t="t" r="r" b="b"/><a:pathLst><a:path w="${box.w}" h="${box.h}">${path}</a:path></a:pathLst></a:custGeom>`;
    return {box,geom};
  }
  function geometry(node, budget) {
    if (node.type==='path') return freeform(node.d,budget);
    const {x,y,w,h,r=0}=node;
    check(['rect','ellipse','text'].includes(node.type) && [x,y,w,h,r].every(finite) && w>0 && h>0 && r>=0,'图形类型或尺寸');
    const box={x:emu(x),y:emu(y),w:emu(w),h:emu(h)};
    const preset=node.type==='ellipse'?'ellipse':node.type==='rect' && r?'roundRect':'rect';
    const radius=Math.round(100000*Math.min(.5,r/Math.min(w,h)));
    const guide=preset==='roundRect'?`<a:gd name="adj" fmla="val ${radius}"/>`:'';
    return {box,geom:`<a:prstGeom prst="${preset}"><a:avLst>${guide}</a:avLst></a:prstGeom>`};
  }
  function textBody({align='left', size, bold, fill='none', text}, font='Arial') {
    const alignments={left:'l',center:'ctr',right:'r'};
    check(Object.hasOwn(alignments,align) && typeof align==='string' && finite(size) && size>=1.34 && size<=1600,'字号或对齐方式');
    const attrs=`sz="${Math.round(size*75)}" b="${bold?1:0}"`;
    return '<p:txBody><a:bodyPr wrap="none" lIns="0" tIns="0" rIns="0" bIns="0" anchor="ctr"><a:noAutofit/></a:bodyPr>'+
      `<a:lstStyle/><a:p><a:pPr algn="${alignments[align]}"/><a:r><a:rPr ${attrs}>${color(fill)}`+
      `<a:latin typeface="${font}"/><a:ea typeface="Microsoft YaHei"/></a:rPr><a:t>${escape(text)}</a:t></a:r>`+
      `<a:endParaRPr ${attrs}/></a:p></p:txBody>`;
  }
  const nvGroup=attrs=>`<p:nvGrpSpPr><p:cNvPr ${attrs}/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>`;
  function slide(scene, budget) {
    const fonts=globalThis.AtlasScene?.fontNames||['Arial','Chalkboard SE','Georgia'];
    check(scene.font===undefined||fonts.includes(scene.font),'场景字体');
    let id=1;
    function shape(node,depth) {
      check(node && depth<=32 && --budget.nodes>=0,'图层深度或数量');
      budget.chars-=(node.name?.length??0)+(node.text?.length??0);
      check(budget.chars>=0,'文字总量');
      const attrs=`id="${++id}" name="${escape(node.name)}"`;
      if (node.type==='group') {
        check(Array.isArray(node.children) && node.children.length,'分组');
        const children=node.children.map(child=>shape(child,depth+1));
        const box=extent(children.map(c=>c.box));
        const markup=`<p:grpSp>${nvGroup(attrs)}<p:grpSpPr>${transform(box,true)}</p:grpSpPr>${children.map(c=>c.markup).join('')}</p:grpSp>`;
        return {box,markup};
      }
      const {box,geom}=geometry(node,budget);
      const text=node.type==='text', sw=node.sw??1;
      check(finite(sw) && sw>=0 && sw<=2112,'描边宽度');
      const stroke=`<a:ln w="${emu(sw)}" cap="rnd">${color(sw && !text?node.stroke:'none')}`+
        `<a:prstDash val="${node.dash?'dash':'solid'}"/><a:round/></a:ln>`;
      const markup=`<p:sp><p:nvSpPr><p:cNvPr ${attrs}/><p:cNvSpPr${text?' txBox="1"':''}/><p:nvPr/></p:nvSpPr>`+
        `<p:spPr>${transform(box)}${geom}${color(text?'none':node.fill)}${stroke}</p:spPr>${text?textBody(node,scene.font):''}</p:sp>`;
      return {box,markup};
    }
    const content=scene.nodes.map(n=>shape(n,0).markup).join('');
    return `<p:sld ${ns}><p:cSld name="${escape(scene.name)}">${tree(content, scene.notices?.join('\n'))}</p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>`;
  }
  // ARH: preserve third-party artwork notices without adding visible shapes or sidecar files.
  const tree=(content,notice)=>`<p:spTree>${nvGroup('id="1" name=""'+(notice?' descr="'+escape(notice)+'"':''))}<p:grpSpPr/>${content}</p:spTree>`;

  function theme() {
    const scheme={dk1:'152535',lt1:'FFFFFF',dk2:'374960',lt2:'F1F5F9',accent1:'147D75',accent2:'C75539',
      accent3:'365F91',accent4:'D19A24',accent5:'873A81',accent6:'53955F',hlink:'2357BA',folHlink:'77368E'};
    const colors=Object.entries(scheme).map(([slot,rgb])=>`<a:${slot}><a:srgbClr val="${rgb}"/></a:${slot}>`).join('');
    const font='<a:latin typeface="Arial"/><a:ea typeface="Microsoft YaHei"/><a:cs typeface="Arial"/>';
    const fill='<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>';
    return `<a:theme ${ns} name="FigureAtlas"><a:themeElements><a:clrScheme name="Atlas">${colors}</a:clrScheme>`+
      `<a:fontScheme name="Atlas"><a:majorFont>${font}</a:majorFont><a:minorFont>${font}</a:minorFont></a:fontScheme>`+
      `<a:fmtScheme name="Atlas"><a:fillStyleLst>${fill.repeat(3)}</a:fillStyleLst>`+
      `<a:lnStyleLst>${[1,2,3].map(w=>`<a:ln w="${emu(w)}">${fill}</a:ln>`).join('')}</a:lnStyleLst>`+
      `<a:effectStyleLst>${'<a:effectStyle><a:effectLst/></a:effectStyle>'.repeat(3)}</a:effectStyleLst>`+
      `<a:bgFillStyleLst>${fill.repeat(3)}</a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>`;
  }
  function relationships(links) {
    const entries=links.map(([type,target],i)=>`<Relationship Id="rId${i+1}" Type="${rel}/${type}" Target="${target}"/>`);
    return `<Relationships xmlns="${base}package/2006/relationships">${entries.join('')}</Relationships>`;
  }
  function encode(value) {
    const scenes=Array.isArray(value)?value:[value];
    check(scenes.length>0 && scenes.length<=100 && scenes[0],'页数');
    const {width,height}=scenes[0];
    check([width,height].every(n=>finite(n)&&n>=96&&n<=5376),'页面尺寸（96–5376 px）');
    const budget={nodes:50000,segments:300000,chars:4000000};
    const files={}, types=[];
    function add(path,type,body) {
      const content=type==='theme'?'theme':'presentationml.'+type;
      types.push(`<Override PartName="/ppt/${path}.xml" ContentType="application/vnd.openxmlformats-officedocument.${content}+xml"/>`);
      files['ppt/'+path+'.xml']=body;
    }
    const slideIds=[], links=[['slideMaster','slideMasters/slideMaster1.xml']];
    for (const [i,s] of scenes.entries()) {
      check(s && s.version===1 && s.width===width && s.height===height && Array.isArray(s.nodes) && s.nodes.length,'场景版本及画布是否一致');
      const part='slide'+(i+1);
      add('slides/'+part,'slide',slide(s,budget));
      links.push(['slide','slides/'+part+'.xml']);
      slideIds.push(`<p:sldId id="${256+i}" r:id="rId${i+2}"/>`);
      files['ppt/slides/_rels/'+part+'.xml.rels']=relationships([['slideLayout','../slideLayouts/slideLayout1.xml']]);
    }
    add('presentation','presentation.main',`<p:presentation ${ns}><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/>`+
      `</p:sldMasterIdLst><p:sldIdLst>${slideIds.join('')}</p:sldIdLst><p:sldSz cx="${emu(width)}" cy="${emu(height)}"/>`+
      '<p:notesSz cx="6858000" cy="9144000"/></p:presentation>');
    add('slideMasters/slideMaster1','slideMaster',`<p:sldMaster ${ns}><p:cSld>${tree('')}</p:cSld>`+
      '<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" '+
      'accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>'+
      '<p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst></p:sldMaster>');
    add('slideLayouts/slideLayout1','slideLayout',`<p:sldLayout ${ns} type="blank" preserve="1"><p:cSld name="Blank">${tree('')}</p:cSld>`+
      '<p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>');
    add('theme/theme1','theme',theme());
    files['_rels/.rels']=relationships([['officeDocument','ppt/presentation.xml']]);
    files['ppt/_rels/presentation.xml.rels']=relationships(links);
    files['ppt/slideMasters/_rels/slideMaster1.xml.rels']=relationships([
      ['slideLayout','../slideLayouts/slideLayout1.xml'],['theme','../theme/theme1.xml']]);
    files['ppt/slideLayouts/_rels/slideLayout1.xml.rels']=relationships([['slideMaster','../slideMasters/slideMaster1.xml']]);
    files['[Content_Types].xml']=`<Types xmlns="${base}package/2006/content-types">`+
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'+
      `<Default Extension="xml" ContentType="application/xml"/>${types.join('')}</Types>`;
    return zip(files);
  }

  // Deterministic ZIP32 (stored entries, ASCII part names, UTF-8 XML).
  const crcTable=Uint32Array.from({length:256},(_,v)=>{
    for(let i=0;i<8;i++) v=(v>>>1)^((v&1)?0xedb88320:0);
    return v;
  });
  function zip(files) {
    const encoder=new TextEncoder(), blocks=[], directory=[];
    const u16=n=>[n&255,(n>>>8)&255];
    const u32=n=>[...u16(n),...u16(n>>>16)];
    let offset=0, dirSize=0;
    for(const [name,body] of Object.entries(files)){
      const data=encoder.encode(xml+body), filename=encoder.encode(name);
      let crc=-1;
      for(const byte of data) crc=(crc>>>8)^crcTable[(crc^byte)&255];
      const fields=[...u16(20),...u16(0),...u16(0),...u16(0),...u16(33),...u32(~crc),
        ...u32(data.length),...u32(data.length),...u16(filename.length),...u16(0)];
      const header=new Uint8Array([...u32(0x04034b50),...fields,...filename]);
      const record=new Uint8Array([...u32(0x02014b50),...u16(20),...fields,...u16(0),...u16(0),
        ...u16(0),...u32(0),...u32(offset),...filename]);
      blocks.push(header,data);
      directory.push(record);
      offset+=header.length+data.length;
      check(offset<=128*1024**2,'总文件大小');
      dirSize+=record.length;
    }
    const end=new Uint8Array([...u32(0x06054b50),...u32(0),...u16(directory.length),...u16(directory.length),
      ...u32(dirSize),...u32(offset),...u16(0)]);
    const result=new Uint8Array(offset+dirSize+end.length);
    let cursor=0;
    for(const block of [...blocks,...directory,end]){
      result.set(block,cursor);
      cursor+=block.length;
    }
    return result;
  }

  globalThis.AtlasPPTX=Object.freeze({encode});
  if(typeof module!=='undefined' && module.exports) module.exports=globalThis.AtlasPPTX;
})();
