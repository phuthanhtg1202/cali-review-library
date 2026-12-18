const fs=require('fs'),sharp=require('./tools/node_modules/sharp');
const clean=n=>fs.readFileSync(n,'utf8').replace(/^\uFEFF/,'').trim();
const rows=n=>clean(n).split(/\r?\n/).map(s=>s.split('|'));
const topics=rows('topics.txt'),map=rows('map.txt'),lib=require('./library.json');
const titles=rows('unit-titles.txt');
const root='C:/Users/Admin/.codex/generated_images/01a281e8-6a76-7bb0-86a0-41abed05d6ea/';
const atlases=['69c0','479e','903c','f7c1'].map(k=>root+fs.readdirSync(root).find(n=>n.startsWith('exec-'+k)));
(async()=>{
const data=[];
for(const [b,B] of titles.entries()){
 for(const [u,title] of B.entries()){
 const id=(b+1)+'-'+(u+1);
 const unit={b:b+1,u:u+1,id,title};
 data.push(unit);
 const match=map.find(r=>r[0]===id);if(!match)continue;
 const [,ref,type,note,mission,ask,answers,line,meaning]=match;
 const src=lib.find(s=>s.id===ref);
 const i=topics.findIndex(r=>r[0]===id),art=id==='6-1';
 if(!src||(!art&&(i<0||!meaning||answers.split('~').length!==3)))throw Error(id);
 const name=art?'Art project!':topics[i][1];
 const buffer=art?fs.readFileSync('prints/7.webp'):await sharp(atlases[Math.floor(i/16)]).extract({left:Math.round(i%4*313.5)+6,top:Math.round(Math.floor(i%16/4)*313.5)+6,width:301,height:301}).webp({quality:89}).toBuffer();
 const thumb=await sharp(buffer).resize(120).webp({quality:82}).toBuffer();
 Object.assign(unit,{name,ref,source:src.title,url:src.url,color:src.color,type,note,mission,ask,answers:answers.split('~'),line,meaning,art,pic:'data:image/webp;base64,'+buffer.toString('base64'),thumb:'data:image/webp;base64,'+thumb.toString('base64')});
 }
}
console.log(data.length,'units',data.filter(d=>d.name).length,'matched',data.filter(d=>d.type==='A').length,'A',new Set(data.map(d=>d.ref).filter(Boolean)).size,'PEA sources');
console.log('blank',data.filter(d=>!d.name).map(d=>d.id));
fs.writeFileSync('assigned.json',JSON.stringify(data));
})()
