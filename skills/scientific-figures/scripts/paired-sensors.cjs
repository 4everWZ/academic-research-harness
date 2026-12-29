'use strict';
// Original worked example. Positions below define a hypothetical instrument, not measurements.
module.exports = ({canvas,series}) => {
  const c=canvas('One transmit position, two sampling midpoints',820,367);
  const ink='#182C38', muted='#465D67', grid='#D0DADF', teal='#006D73', orange='#A44414',
        surface='#E8EFF1', paper='#FFFFFF', bottom=283, shots=[0,20,40,60,80];
  const channels=[{offset:20,color:teal,marker:'circle'},{offset:60,color:orange,marker:'square'}];
  c.rect('background',0,0,820,367,paper);
  c.text('headline','One transmit position, two sampling midpoints',28,14,770,25,ink,true);
  c.text('subtitle','Illustrative geometry   /   midpoint = (transmitter position + receiver position) / 2',29,51,770,15,muted);
  c.line('header rule',28,86,792,86,grid,1);
  c.group('A – sensor geometry at shot zero',()=>{
    c.text('A heading','A   Sensor geometry',28,96,345,18,ink,true);
    c.text('A subtitle','First emission at x = 0 mm',28,125,340,14,muted);
    const source=65, px=4.45, y=218;
    c.rect('material cross-section',39,y+7,314,57,surface);
    c.line('surface',39,y+7,353,y+7,muted,1.4);
    c.text('material label','medium',45,y+27,90,13,muted);
    c.path('transmitter triangle','M 58 209 L 72 209 L 65 220 Z',ink);
    c.text('transmitter label','Tx',source-18,184,36,15,ink,true,'center');
    channels.forEach(({offset,color,marker},i)=>{
      const receiver=source+offset*px, mid=(source+receiver)/2, level=i===0?183:157;
      c.group('receiver offset '+offset,()=>{
        c.line('offset dimension',source,level,receiver,level,color,1.6);
        [source,receiver].forEach(x=>c.line('dimension end',x,level-3,x,level+3,color,1.6));
        c.rect('label knockout',mid-23,level-10,46,19,paper);
        c.text('offset length',offset+' mm',mid-26,level-10,52,13,color,true,'center');
        if(marker==='circle') c.oval('receiver',receiver,y-3,5.5,5.5,color);
        else c.rect('receiver',receiver-5.5,y-8.5,11,11,color);
        c.text('receiver label','Rx',receiver-19,y-29,38,14,color,true,'center');
        c.line('midpoint guide',mid,y+10,mid,y+32,color,1.5);
        c.oval('surface midpoint',mid,y+8,3.3,3.3,color);
        c.text('midpoint label',String(offset/2),mid-15,y+34,30,13,color,true,'center');
      });
    });
    c.text('midpoint units','Midpoints: 10 and 30 mm',39,293,322,15,ink);
  });
  c.line('separator',382,107,382,316,grid,1);
  c.group('B – midpoint for each transmitted shot',()=>{
    c.text('B heading','B   Midpoint across five emissions',407,96,384,18,ink,true);
    c.text('y axis label','Midpoint x (mm)',409,126,200,14,muted);
    const f={x:444,y:159,w:239,h:124}, xmax=80,ymax=120, yy=v=>bottom-v/ymax*f.h;
    [0,40,80,120].forEach(v=>{
      c.line('y grid '+v,f.x,yy(v),f.x+f.w,yy(v),grid,1);
      c.text('y tick '+v,String(v),407,yy(v)-8,29,12,muted,false,'right');
    });
    c.line('y axis',f.x,f.y,f.x,bottom,muted,1.4);
    c.line('x axis',f.x,bottom,f.x+f.w,bottom,muted,1.4);
    shots.forEach(v=>{
      const x=f.x+v/xmax*f.w;
      c.line('x tick '+v,x,bottom,x,bottom+4,muted,1);
      c.text('shot position '+v,String(v),x-15,bottom+6,30,12,muted,false,'center');
    });
    c.text('x axis label','Transmitter x (mm)',445,307,238,14,muted,false,'center');
    channels.forEach(({offset,color,marker})=>{
      const values=shots.map(x=>[x,x+offset/2]);
      series(c,'offset '+offset+' mm',values,f,[0,xmax],[0,ymax],color,{marker,width:2.5});
      c.text('series label','Rx +'+offset+' mm',694,yy(values.at(-1)[1])-9,101,14,color,true);
    });
  });
  c.line('footer rule',28,333,792,333,grid,1);
  c.text('takeaway','Same shot index; offsets of 20 and 60 mm place their midpoints 20 mm apart.',29,341,763,14,ink);
  return c.scene;
};
