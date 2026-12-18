const fs=require('fs');
const read=n=>fs.readFileSync(n,'utf8').replace(/^\uFEFF/,'');
const data=require('./complete.json');
function emit(html,name){
for(const n of ['fredoka','nunito']){
 const dir='node_modules/@fontsource-variable/'+n+'/';
 const enc=r=>fs.readFileSync(dir+'files/'+n+'-'+r+'-wght-normal.woff2').toString('base64');
 html=html.replace('%'+n+'%',enc('latin')).replace('%'+n+'-license%',read(dir+'LICENSE'));
 if(n==='nunito')html=html.replace('%vietnamese%',enc('vietnamese'));
}
fs.writeFileSync('D:/cali-review/'+name+'.html',html);
}
let html=read('hub.html');
const fonts=html.split('<style>')[1].split(':root{')[0];
html=html.replace(/^.*id:'starter'.*$/m,'').replace(/(mark:'[56]', units:)15/g,'$112')
.replace(/\/\/ To connect a finished review[^\n]+\nconst reviewLinks = \{\};/,'')
.replace('</style>',()=>read('shelf.css')+'</style>')
.replace(/function unitLink[\s\S]*?let audio,enabled=false;/,()=>'const allUnits='+JSON.stringify(data.map(({thumb,note,url,ref,type,source,...rest})=>rest))+';\n'+read('shelf.js')+'\nlet audio,enabled=false;')
.replace(/<li>Tap “All books”[\s\S]*?<\/li>/,'<li>Tap a picture to play.<span lang="vi">Chọn bài có tranh để làm bài thử. Bài có nhãn “Full review” đã có đủ các phần ôn tập. Phần “Your turn” gợi ý cách luyện nói thêm.</span></li>');
emit(html,'Family-and-Friends');
emit(read('teacher.html').replace('%fonts%',()=>fonts).replace('%table%',()=>JSON.stringify(data.map(({pic,answers,meaning,...rest})=>rest))),'Theme-Map');
