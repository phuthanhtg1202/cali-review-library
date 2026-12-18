const fs=require('fs');
const extra=eval(fs.readFileSync('lesson.js','utf8')+'\n'+fs.readFileSync('studio-data.js','utf8')+`
const out={};
voices.forEach(([en],i)=>out['idea'+i]=en);
lessons.flat().filter(s=>s.kind==='word').forEach(s=>out['word'+s.id]=s.title);
for(const n of [0,1])for(let x=0;x<2+n;x++)for(let y=0;y<3;y++)for(let z=0;z<(n?3:1);z++)
out['mix'+n+x+y+z]=sentence(n,x,y,z)[0].join(' ');
out`);
fs.writeFileSync('speech.json',JSON.stringify(extra));
