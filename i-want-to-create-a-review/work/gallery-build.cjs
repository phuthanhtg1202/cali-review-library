const fs=require('fs'),read=n=>fs.readFileSync(n,'utf8').replace(/^\uFEFF/,'');
const encode=n=>'data:image/webp;base64,'+fs.readFileSync('prints/'+n+'.webp').toString('base64');
let code=read('art.js');
function patch(a,b){if(!code.includes(a))throw Error(a);code=code.replace(a,()=>b)}
patch('function draw(){renderPage();fit()}','function draw(){renderPage();if(!isTeacher()){artDetails();fit()}}');
patch("if(mode==='home')return landing();","if(isTeacher())return deck();if(mode==='home')return landing();");
patch("function route(){","function route(){\n deckMenu=false;coverChoices=false;deckAnswer=-1;deckReveal=false;deckText=false;");
patch("case 'present':hiddenBar=false;", "case 'present':fullscreenOn();hiddenBar=false;");
patch("if(!['lesson','practice','class'].includes(mode))return;","if(!['lesson','practice'].includes(mode))return;");
patch("if(e.target.id==='seek')gotoPos(+e.target.value-1);","");
patch("e.target.value+' / '+list.length","e.target.value+' / '+allSlides.length");
patch('if(Math.abs(dx)>80&&Math.abs(dy)<50)dx<0?advance():back();',"if(Math.abs(dx)>60&&Math.abs(dy)<55&&!deckMenu){if(isTeacher())deckGo(dx<0?1:-1);else dx<0?advance():back()}");
patch("window.addEventListener('hashchange',route);",read('museum.js')+"\nwindow.addEventListener('hashchange',route);");
patch("const canNext=!s","const canNext=mode==='lesson'||!s");
patch("if(slide.kind==='quiz'&&!isTeacher()", "if(slide.kind==='quiz'&&mode==='practice'");
patch("if(missing>=0)return gotoPos(missing);","if(missing>=0){pos=list.length;draw();window.scrollTo(0,0);return}");
patch("const all=count()===8,miss=", "const missed=list.findIndex(s=>s.kind==='quiz'&&!saved.passed[s.id]);if(missed>=0)return '<h2>End of the slides</h2><p>Try the questions to collect your color.'+vi('Làm các câu hỏi để nhận màu của em.')+'</p>'+a('#lesson/'+(idx+1)+'/'+(missed+1),'Review questions','chip')+(idx<7?a('#lesson/'+(idx+2)+'/1','Next lesson ›','chip navy'):a('#home','All lessons','chip navy'));const all=count()===8,miss=");
patch("if(mode==='lesson'&&$('.collection'))","if(mode==='lesson'&&$('.collection'))");
patch("'games','duel','spell','studio'].includes(path)", "'games','duel','spell','studio','gallery'].includes(path)");
patch("if(isTeacher())return deck();","if(mode==='gallery')return collectionView();if(isTeacher())return deck();");
patch("a('#games','4 games'", "a('#gallery','Gallery'+vi('Phòng tranh'),'link')+a('#games','4 games'");
patch("if($('.passage'))", "if($('.recap'))$('.recap').insertAdjacentHTML('afterend','<div class=\"foot\">'+a('#gallery','Our art gallery'+vi('Phòng tranh của lớp'),'chip navy')+'</div>');if($('.passage'))");
code=read('gallery.js')+'\n'+code;

const css=read('gallery.css')+read('museum.css').replace('%mural%',()=>encode('mural'));
const pictures=Array.from({length:36},(_,i)=>encode(i));
let unit=read('hub.html').split(':root{')[0].replace('Family &amp; Friends | Review time!','Art project! | Book 6 · Unit 1')+read('art.css')+read('studio.css')+css+`
</style></head><body>
<a href="#app" class="skip" onclick="event.preventDefault();document.getElementById('app').focus()">Skip to lesson</a>
<header id="topbar"></header><main id="app" tabindex="-1"></main>
<script>
(()=>{
${read('lesson.js')}
const paintings=${JSON.stringify(pictures)};
// English speech synthesized locally with Piper en_US-ljspeech-medium.
const tracks=${JSON.stringify(Object.fromEntries(fs.readdirSync('recordings').map(n=>[n.split('.')[0],fs.readFileSync('recordings/'+n).toString('base64')])))};
${code}
})();
</script>
<!-- Bundled font licenses
%fredoka-license%
%nunito-license%
-->
</body></html>`;
for(const n of ['fredoka','nunito']){
 const dir='node_modules/@fontsource-variable/'+n+'/';
 const enc=r=>fs.readFileSync(dir+'files/'+n+'-'+r+'-wght-normal.woff2').toString('base64');
 unit=unit.replace('%'+n+'%',enc('latin')).replace('%'+n+'-license%',read(dir+'LICENSE'));
 if(n==='nunito')unit=unit.replace('%vietnamese%',enc('vietnamese'));
}
fs.writeFileSync('museum-out.js',code);
fs.writeFileSync('D:/cali-review/Book-6-Unit-1.html',unit);
