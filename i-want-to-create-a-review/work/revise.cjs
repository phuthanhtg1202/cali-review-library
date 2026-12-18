const fs=require("node:fs");
let h=fs.readFileSync(__dirname+'/hub.html','utf8');
for(const [orig,next] of [
['color:#ff9460;color:#ff843d','color:#f77729'],
['padding:0 20px 54px','padding:0 20px 32px'],
['--width:min(91vw,114vh,1100px)','--width:min(91vw,calc(124vh - 110px),1100px)'],
['.starter .number{font-size:40cqw;line-height:1.35;letter-spacing:-.065em}', '.starter .ribbon{right:6.5%}\n.starter .label{font-size:14cqw;line-height:1.07}\n.starter .number{font-size:40cqw;line-height:1.35;letter-spacing:-.025em}'],
['@media(max-width:800px){','@media(max-width:800px), (min-width:801px) and (max-width:960px) and (orientation:portrait){'],
['--width:min(94vw,660px)','--width:min(100%,max(550px,61vh),685px)'],
['#ff6266','#fa545e'],['#448ef9','#397ff0'],['#17bd98','#08ab89'],['#089476','#008267'],['#ff923c','#ff8335'],['#e5681b','#cb5316'],['#f55d9c','#ec4e90'],
['.label{text-shadow:', '.book:not(.starter) :is(.label,.number){-webkit-text-stroke:1.05cqw var(--edge);paint-order:stroke fill}\n.label{text-shadow:'],
['.tag{display:inline-block;', '.tag{display:inline-block;'],
['<li>Open the review.<span lang="vi">Mỗi bài có một phần ôn tập riêng.</span></li>','<li>Tap “All books” to go back.<span lang="vi">Nhấn “All books” để chọn sách khác.</span></li>'],
['<li>Choose a unit.<span lang="vi">Chọn bài em muốn ôn.</span></li>','<li>Choose a unit to review.<span lang="vi">Chọn bài em muốn ôn.</span></li>'],
['.stage-top{justify-content:space-between}', '.stage-top{justify-content:space-between}'],
['.unit:hover{background:var(--mist);', '.unit:hover{background:linear-gradient(var(--mist),var(--mist)),white;'],
['<a class="brand" href="#home"', '<a class="brand" href="#home"']
]){if(!h.includes(orig))throw Error(orig);h=h.replace(orig,next)}
fs.writeFileSync(__dirname+'/hub.html',h);
