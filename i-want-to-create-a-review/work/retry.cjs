const fs=require('fs');let s=fs.readFileSync('art.js','utf8');
function patch(a,b){if(!s.includes(a))throw new Error(a);s=s.replace(a,b)}
patch('let saved={heard:', 'let saved={missed:{},retryList:[],heard:');
patch("function landing(){",`function retryLink(){
 const n=Object.keys(saved.missed).length;
 return n?btn('retry','Try missed questions ('+n+')'+vi('Ôn lại các câu chưa đúng'),'chip retry'):'';
}
function landing(){`);
patch("a('#games','Games'+vi('Trò chơi'),'link')+'</div></div>'","a('#games','Games'+vi('Trò chơi'),'link')+'</div>'+retryLink()+'</div>'");
patch("['All lessons',...titles]","['All lessons',...titles,...(filter===9||Object.keys(saved.missed).length?['Missed questions']:[])]");
patch("(i?i+'. ':'')+v","(i&&i!==9?i+'. ':'')+v");
patch("&&+p<=8","&&+p<=9");
patch(" list=mode==='practice'?bank.filter(s=>!filter||s.lesson+1===filter):lessons[idx];",` if(filter===9&&!saved.retryList.length){saved.retryList=Object.keys(saved.missed)}
 list=mode==='practice'?bank.filter(s=>filter===9?saved.retryList.includes(s.id):!filter||s.lesson+1===filter):lessons[idx];
 if(!list.length){filter=0;list=bank}`);
patch("case 'answer':\n if(selection",`case 'retry':{
 saved.retryList=Object.keys(saved.missed);save();
 history.replaceState(null,'','#practice/9/1');route();return;
 }
 case 'answer':
 if(!isTeacher()&&!tries.length){
 if(selection[k]===slide.ans)delete saved.missed[slide.id];else saved.missed[slide.id]=1;
 save();
 }
 if(selection`);
patch("if(e.target.id==='filter')location.hash='#practice/'+e.target.value+'/1';",`if(e.target.id==='filter'){
 if(e.target.value==='9'){saved.retryList=Object.keys(saved.missed);save()}
 location.hash='#practice/'+e.target.value+'/1';
 }`);
patch("+'</p>'+btn('again','Try again','primary')","+'</p>'+retryLink()+btn('again','Play again','primary')");
patch("a('#home','All lessons','link');","retryLink()+a('#home','All lessons','link');");
patch("return (mode==='practice'&&s.en.includes('our plan')", "return (mode==='practice'&&s.en.includes('our plan')");
patch("function nav(){","function nav(){");
patch("case 'again':return gotoPos(0);", "case 'again':return gotoPos(0);");
patch("let startTouch;", "let startTouch;");
fs.writeFileSync('art.js',s);
