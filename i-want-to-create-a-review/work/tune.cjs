const fs=require('fs');
let src=fs.readFileSync('art.js','utf8');
src=src.replace('function draw(){','function draw(){renderPage();fit()}\nfunction renderPage(){').replace("s.en.includes('guide')?'5-10':null","s.en.includes('guide')?lessons[5].find(z=>z.kind==='listen').id:null").replace("list.find(z=>z.kind==='listen')?.id||lessons[5].find(z=>z.kind==='listen').id","listenId")
.replace("'<div class=\"inside\">'+(end?endPage():content(s))",`'<div class="inside '+(s?.kind||'')+'-page">'+(end?endPage():content(s))`)
.replace("return '<p class=\"prompt\">'+s.en+vi(s.vi)+'</p><div class=\"choices\">'",`return (mode==='practice'&&s.en.includes('our plan')?'<p class="example">'+lessons[3][0].en+vi(lessons[3][0].vi)+'</p>':'')+'<p class="prompt">'+s.en+vi(s.vi)+'</p><div class="choices">'`)
.replace("correct?'Well done! ':'Answer: '+s.ans+'. '","correct?'Well done! ':'Answer: '+s.ans+' — '")
.replace("if(!slide)return;","if(!slide||pos>=list.length)return;")
.replace('function route(){',`function fit(){
 const body=$('.inside'), box=$('.canvas');
 if(!box||!body)return;
 body.style.zoom='';box.style.minHeight='';
 if(innerWidth<900||innerHeight<580||!['lesson','class','practice'].includes(mode))return;
 const avail=innerHeight-box.getBoundingClientRect().top-(isTeacher()?74:24);
 box.style.minHeight=avail+'px';
 for(let z=1;box.getBoundingClientRect().height>avail+2&&z>(isTeacher()?.58:.79);){
  z-=.025;body.style.zoom=z;
 }
}
document.addEventListener('toggle',fit,true);
window.addEventListener('resize',fit);
document.fonts.ready.then(fit);
function route(){`)
.replace("if(!b)return;","if(!b)return;")
.replace("case 'exit':if(document.fullscreenElement)document.exitFullscreen();location.hash='#home';return;", "case 'exit':if(document.fullscreenElement)document.exitFullscreen();location.hash='#home';return;")
.replace("'<div class=\"poster\">", "'<div class=\"poster\">");
fs.writeFileSync('art.js',src);
