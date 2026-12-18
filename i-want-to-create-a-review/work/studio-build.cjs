const fs=require('fs');
const read=n=>fs.readFileSync(n,'utf8').replace(/^\uFEFF/,'');
let html=read('hub.html');
const tracks=Object.fromEntries(fs.readdirSync('recordings').map(n=>[n.split('.')[0],fs.readFileSync('recordings/'+n).toString('base64')]));
let unit=html.split(':root{')[0].replace('Family &amp; Friends | Review time!','Art project! | Book 6 · Unit 1')+read('art.css')+read('studio.css')+`
</style></head><body>
<a href="#app" class="skip" onclick="event.preventDefault();document.getElementById('app').focus()">Skip to lesson</a>
<header id="topbar"></header>
<main id="app" tabindex="-1"></main>
<script>
(()=>{
${read('lesson.js')}
// English speech synthesized locally with Piper en_US-ljspeech-medium.
const tracks=${JSON.stringify(tracks)};
${read('art.js')}
})();
</script>
<!-- Bundled font licenses
%fredoka-license%
%nunito-license%
-->
</body></html>`;
function emit(page,file){
for(const name of ['fredoka','nunito']){
const folder='node_modules/@fontsource-variable/'+name+'/';
const encode=r=>fs.readFileSync(folder+'files/'+name+'-'+r+'-wght-normal.woff2').toString('base64');
page=page.replace('%'+name+'%',encode('latin')).replace('%'+name+'-license%',read(folder+'LICENSE'));
if(name==='nunito')page=page.replace('%vietnamese%',encode('vietnamese'));
}
fs.writeFileSync('D:/cali-review/'+file,page);
}
html=html.replace('const reviewLinks = {};',"const reviewLinks = {'book-6/unit-1':'Book-6-Unit-1.html'};")
.replace('const key=b.id+\'/unit-\'+i;',`const key=b.id+'/unit-'+i;
  if(reviewLinks[key])return '<a class="unit ready" href="'+reviewLinks[key]+'" aria-label="Unit 1 review, Art project!">Unit 1<small>Art project!</small></a>';`)
.replace('let title=\'Review time!\';',`if(reviewLinks[route.join('/')]){location.replace(reviewLinks[route.join('/')]);return}
  let title='Review time!';`)
.replace('</style>',`.unit.ready,.unit.ready:hover{flex-direction:column;gap:3px;background:#ffdeeb;border-color:var(--edge);color:#842044}
.unit.ready small{font-size:.68em;font-weight:550}
.unit.ready::after{display:none}
@media(max-width:610px){.unit.ready small{font-size:.78em}}
</style>`);
emit(html,'Family-and-Friends.html');
emit(unit,'Book-6-Unit-1.html');
