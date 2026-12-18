const fs=require('fs'),read=n=>fs.readFileSync(n,'utf8').replace(/^\uFEFF/,'');
let page=read('original-review.html').replace('.class .choices:has(:nth-child(2):last-child){grid-template-columns:1fr 1fr}','');
const path='fonts/node_modules/@fontsource/knewave/';
const font='@font-face{font-family:Knewave;src:url(data:font/woff2;base64,'+fs.readFileSync(path+'files/knewave-latin-400-normal.woff2').toString('base64')+') format("woff2");font-weight:400;font-display:swap}';
page=page.replace('</style>',()=>font+read('paint-vars.css')+read('paint.css')+'</style>').replace('</body>',()=>'<!-- '+read(path+'LICENSE')+' -->\n</body>');
const original=read('museum-out.js');
if(!page.includes(original))throw Error('Missing code');
const code=original.replace("poster.prepend(hero);","poster.prepend(hero);hero.querySelector('h1').insertAdjacentHTML('afterend','<div aria-hidden=\"true\" class=\"flick\"></div>');")
.replace("'<div class=\"slideArt\">'+", "'<div class=\"slideArt\">'+")
.replace('class="slideArt">','class="slideArt"><i class="artSplash" aria-hidden="true"></i>')
.replaceAll('s.en+vi(s.vi)', 'brushText(s.en)+vi(s.vi)')
.replace("'<h2 class=\"deckQuestion\">'",`'<div class="quizMark">Quick check '+(sets('quiz').findIndex(q=>q.id===s.id)+1)+' / '+sets('quiz').length+'</div><h2 class="deckQuestion">'`)
.replace("const vi=",`const brushText=s=>s.replace(/_{2,}/g,m=>'<span class="blankLine">'+m+'</span>');
const vi=`)
.replace("const covers=", "const covers=");
page=page.replace(original,()=>code+'\n'+read('paint.js'));
fs.writeFileSync('D:/cali-review/Book-6-Unit-1.html',page)

