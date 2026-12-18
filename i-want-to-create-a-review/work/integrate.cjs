const fs=require('fs');
const read=n=>fs.readFileSync(n,'utf8');
if(!fs.existsSync('legacy.js'))fs.copyFileSync('art.js','legacy.js');
let art=read('legacy.js');
function change(x,y){if(!art.includes(x))throw Error(x);art=art.replace(x,y)}
change("function stop(){","function stop(){hush();");
change("if(mode==='home')return landing();","if(mode==='home')return landing();if(mode==='studio')return studio();if(mode==='games')return gameMenu();if(mode==='duel'||mode==='spell')return drill();");
change("const [path,p,t]=location.hash.slice(1).split('/');","let [path,p,t]=location.hash.slice(1).split('/');if(/^lesson-[1-8]$/.test(path)){p=path.slice(-1);path='studio'}");
change("'match','order','games'].includes(path)","'match','order','games','duel','spell','studio'].includes(path)");
change("resetSlide();draw();window.scrollTo(0,0);","if(mode==='studio')loadStudio();if(mode==='spell')resetSpell();if(mode==='duel')resetTeam();resetSlide();draw();window.scrollTo(0,0);");
change("chapter(i)+'\" style=\"'+tint(i)","'#lesson-'+(i+1)+'\" style=\"'+tint(i)");
change("a(chapter(i),(all?", "a('#lesson-'+(i+1),(all?");
change("const home=mode==='home';","const home=mode==='home',guide=mode==='lesson',inStudio=mode==='studio';");
change("home?'Family-and-Friends.html#book-6':'#home'","home?'Family-and-Friends.html#book-6':guide?'#lesson-'+(idx+1):'#home'");
change("home?'Book 6':'Unit 1'","home?'Book 6':guide?'Lesson '+(idx+1):'Unit 1'");
change("'<div class=\"tools\">'+btn('vi'",`(inStudio?a('#practice/'+(idx+1)+'/1','Practice','link')+a('#games','Games','link'):'')+'<div class="tools">'+btn('vi'`);
change("case 'present':hiddenBar=false;location.hash=mode==='lesson'", "case 'present':hiddenBar=false;location.hash=mode==='studio'?'#class/'+(idx+1)+'/1':mode==='lesson'");
change("case 'exit':if(document.fullscreenElement)document.exitFullscreen();location.hash='#home';return;","case 'exit':if(document.fullscreenElement)document.exitFullscreen();location.hash='#lesson-'+(idx+1);return;");
change("window.addEventListener('hashchange',route);",read('studio-data.js')+'\n'+read('studio.js')+"\nwindow.addEventListener('hashchange',route);");
fs.writeFileSync('art.js',art);
let pkg=read('package.cjs').replace("read('art.css')+","read('art.css')+read('studio.css')+");
fs.writeFileSync('studio-build.cjs',pkg);

