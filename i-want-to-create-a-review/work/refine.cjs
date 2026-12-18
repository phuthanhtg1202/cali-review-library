const fs=require('fs');
const css=fs.readFileSync('paint.css','utf8').replaceAll(':is(.chip,.primary,.home .extras',':where(.chip,.primary,.home .extras').replace('inset:-5% -1%','inset:-5% 0').replace('inset:auto -2% 1% -2%','inset:auto 0 1% 0').replace('right:-1.8em;top:-1.1em','right:-1.95em;top:-.38em').replace('height:88%;aspect-ratio:1;background:var(--jar)','width:13%;aspect-ratio:1;background:var(--jar)').replace('width:125%;height:125%;','width:112%;height:112%;').replace('transform:rotate(-39deg) translate(-3%,20%)','transform:rotate(-39deg) translate(-6%,13%)');
fs.writeFileSync('paint.css',css);
fs.writeFileSync('paint-see.cjs',fs.readFileSync('paint-see.cjs','utf8').replaceAll('class/1/5','class/1/6'));
