const fs=require('node:fs');
const data=eval(fs.readFileSync('lesson.js','utf8')+'\nlessons.flat()');
const track={};
for(const s of data){
 track[s.id]=s.kind==='word'?s.title+'. '+s.en:s.kind==='prefix'?s.rows.map(r=>r[0]+'. '+r[1]+'.').join(' '):s.en;
 if(s.model)track[s.id+'m']=s.model;
}
fs.writeFileSync('speech.json',JSON.stringify(track));
