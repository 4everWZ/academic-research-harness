#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {canvas, svg, validate, round} = require('./figureatlas/craft/scene.js');
const {encode} = require('./figureatlas/export/pptx.js');

// These aliases index the upstream author's 20 original design sketches, not published results.
const aliases = {
  patch:'region of interest inset zoom texture', nearest:'nearest neighbors retrieval scatter',
  window:'time series signal event temporal interval', index:'tree hierarchical lookup',
  channels:'multimodal fusion audio vision', tiles:'patch embedding image tokenization',
  parts:'hierarchical decomposition segmentation', votes:'majority ensemble aggregation',
  cutoff:'threshold score filtering', route:'robot navigation motion replanning obstacle',
  branch:'confidence decision selective review', tradeoff:'latency quality scatter trade-off',
  review:'agent revision feedback loop', shift:'registration spatial alignment displacement',
  iterate:'gradient optimization trajectory', cache:'memory cache retrieval feedback',
  ablation:'ablation matched comparison', confusion:'error confusion matrix false positives',
  range:'uncertainty estimates intervals', evidence:'provenance citation evidence retrieval'
};

function lookup(query='') {
  const refs = require('./figureatlas/picker/guide-examples.js').examples();
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return refs.rows.map(row => {
    const key = row.id.replace(/^guide-/, '');
    return {key, title:row.title, operation:row.operation, layout:row.layout, topics:row.topics,
      caption:row.caption, keywords:aliases[key] || ''};
  }).filter(row => terms.every(term => Object.values(row).join(' ').toLowerCase().includes(term)));
}

const rights = () => 'Original icons and composition sketches. Copyright (c) FigureAtlas contributors.\n' +
  fs.readFileSync(path.join(__dirname,'figureatlas','LICENSE'),'utf8');
const glyphs = require('./figureatlas/research-glyphs.json');

function glyph(c,key,x,y,size,name=key) {
  if (!Object.hasOwn(glyphs,key)) throw Error('Unknown glyph: '+key);
  if (![x,y,size].every(Number.isFinite) || size<=0) throw Error('Provide a finite position and positive size.');
  const scale=size/32, xAt=v=>round(x+scale*v), yAt=v=>round(y+scale*v), len=v=>round(scale*v);
  const license=rights();
  c.scene.notices ||= [];
  if (!c.scene.notices.includes(license)) c.scene.notices.push(license);
  c.group(name,()=>glyphs[key].shapes.forEach(([kind,fill,...p],i)=>{
    const layer=key+' '+(i+1);
    if (kind==='r') c.rect(layer,xAt(p[0]),yAt(p[1]),len(p[2]),len(p[3]),fill,len(p[4]));
    else if (kind==='o') c.oval(layer,xAt(p[0]),yAt(p[1]),len(p[2]),len(p[2]),fill);
    else {
      let axis=0;
      const d=p.map(v=>{ if(typeof v==='string'){axis=0;return v;} return axis++%2?yAt(v):xAt(v); }).join(' ');
      c.path(layer,d,fill);
    }
  }));
}

function reference(key) {
  const refs = require('./figureatlas/picker/guide-examples.js').examples();
  const url = refs.image('guide-' + key);
  const source=Buffer.from(url.slice(url.indexOf(',') + 1), 'base64').toString('utf8');
  const notice=rights().replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  return source.replace('</title>','</title><metadata>'+notice+'</metadata>');
}

// Build marks only from supplied, ordered samples. Null y values break the line.
function series(c, name, points, frame, xDomain, yDomain, color, {marker='none',width=2}={}) {
  const domain = v => Array.isArray(v) && v.length===2 && v.every(Number.isFinite) && v[1]>v[0];
  if (!domain(xDomain) || !domain(yDomain) || ![frame.x,frame.y,frame.w,frame.h,width].every(Number.isFinite) || frame.w<=0 || frame.h<=0 || width<=0)
    throw Error('Provide increasing numeric domains, a positive frame and a positive stroke width.');
  if (!Array.isArray(points) || !['none','circle','square'].includes(marker)) throw Error('Invalid points or marker.');
  let previous=-Infinity, runs=[], run=[];
  for (const point of points) {
    if (!Array.isArray(point) || point.length!==2) throw Error('Expected [x,y] or [x,null].');
    const [x,y]=point;
    if (!Number.isFinite(x) || x<previous || x<xDomain[0] || x>xDomain[1]) throw Error('Unordered or out-of-domain x value.');
    previous=x;
    if (y===null) { if(run.length) runs.push(run); run=[]; continue; }
    if (!Number.isFinite(y) || y<yDomain[0] || y>yDomain[1]) throw Error('Out-of-domain y value.');
    run.push([round(frame.x+(x-xDomain[0])/(xDomain[1]-xDomain[0])*frame.w),
              round(frame.y+frame.h-(y-yDomain[0])/(yDomain[1]-yDomain[0])*frame.h)]);
  }
  if (run.length) runs.push(run);
  if (!runs.length) return;
  c.group(name, () => runs.forEach((r,i) => {
    if (r.length>1) c.path('run '+(i+1), r.map(([x,y],j)=>(j?'L ':'M ')+x+' '+y).join(' '),'none',color,width);
    r.forEach(([x,y],j)=>{
      const id='sample '+(i+1)+'.'+(j+1);
      if (marker==='square') c.rect(id,x-3.5,y-3.5,7,7,color);
      else if (marker==='circle' || r.length===1) c.oval(id,x,y,3.5,3.5,color);
    });
  }));
}

function save(scene, file) {
  validate(scene);
  const ext=path.extname(file).toLowerCase();
  const data=ext==='.svg'?svg(scene):ext==='.pptx'?encode(scene):
    ext==='.json'?JSON.stringify(scene,null,2)+'\n':null;
  if (data===null) throw Error('Choose .svg, .pptx or .json for a scene.');
  fs.writeFileSync(file,data);
}

const usage = [
  'node atlas.cjs refs [english-or-chinese query]        List matching composition sketches',
  'node atlas.cjs glyphs                               List the original scientific vector components',
  'node atlas.cjs glyph KEY OUT.svg|OUT.pptx             Export a native, editable component',
  'node atlas.cjs ref KEY OUT.svg                       Open one original reference offline',
  'node atlas.cjs demo OUT.svg|OUT.pptx|OUT.json        Try the editable two-receiver example',
  'node atlas.cjs render SCENE.json OUT.svg|OUT.pptx    Render an authored scene'
].join('\n');

function main([command,...args]) {
  if (command==='glyphs' && !args.length) {
    console.log(Object.entries(glyphs).map(([key,r])=>key+'  '+r.title).join('\n'));return;
  }
  if (command==='glyph' && args.length===2) {
    const c=canvas(args[0],128,128); glyph(c,args[0],8,8,112);save(c.scene,args[1]);return;
  }
  if (command==='refs') {
    const matches=lookup(args.join(' '));
    if (!matches.length) { console.log('No local match. Try a different term or inspect a primary paper.'); return; }
    console.log(matches.map(r=>r.key+'  '+r.title+'  ['+r.layout+']  '+r.caption).join('\n')); return;
  }
  if (command==='ref' && args.length===2) {
    if (path.extname(args[1]).toLowerCase()!=='.svg') throw Error('The original composition sketches export as SVG.');
    fs.writeFileSync(args[1],reference(args[0])); return;
  }
  if (command==='demo' && args.length===1) { save(require('./paired-sensors.cjs')({canvas,series}),args[0]); return; }
  if (command==='render' && args.length===2) {
    if (!['.svg','.pptx'].includes(path.extname(args[1]).toLowerCase())) throw Error('Render to .svg or .pptx.');
    save(JSON.parse(fs.readFileSync(args[0],'utf8').replace(/^\uFEFF/,'')),args[1]); return;
  }
  if (!command || command==='--help' || command==='-h') { console.log(usage); return; }
  throw Error(usage);
}
module.exports = {canvas,svg,validate,series,glyph,save,lookup,reference};
if (require.main===module) {
  try { main(process.argv.slice(2)); } catch (error) { console.error(error.message); process.exitCode=1; }
}
