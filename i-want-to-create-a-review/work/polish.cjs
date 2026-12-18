const fs=require('fs');
const read=n=>fs.readFileSync(n,'utf8');
let s=read('studio.js');
s=s.replace('let answering={},','saved.responses??={};\nlet answering=saved.responses,')
.replace('answering={};mix=', 'answering=saved.responses;mix=')
.replace("case 'redo':answering={};sets('quiz').forEach((s,j)=>$('#q'+j).innerHTML=checkMarkup(s,j));", "case 'redo':sets('quiz').forEach((s,j)=>{delete answering[s.id];$('#q'+j).innerHTML=checkMarkup(s,j)});save();")
.replace("function tickCount(){return sets('quiz').filter(s=>saved.passed[s.id]).length", "function tickCount(){return sets('quiz').filter(s=>answering[s.id]?.good||answering[s.id]?.guesses.length>=2).length")
.replace("findIndex(s=>!saved.passed[s.id]);","findIndex(s=>!answering[s.id]?.good&&!(answering[s.id]?.guesses.length>=2));")
.replace("if(ids.length&&panel.getBoundingClientRect().top>innerHeight)panel.scrollIntoView({block:'center'})","if(panel.getBoundingClientRect().top>innerHeight-90||panel.getBoundingClientRect().bottom<96)panel.scrollIntoView({block:'center'})")
.replace("class=\"scene\" id=", "class=\"scene '+(saved.heard[s.id]?'heard':'')+'\" id=")
.replace("return block(s.title,s.write?'Luyện viết':'Luyện nói','<p>'+s.en+vi(s.vi)+'</p>'","return block(s.title,s.write?'Luyện viết':'Luyện nói','<p>'+s.en+vi(s.vi)+'</p>'")
.replace("+'</div></details>');","+'</div></details>',aud(s.id));")
.replace("'Step by step ›','chip')","(saved.cursor[idx]&&!saved.done[idx]?'Resume slides ›':'Step by step ›'),'chip')")
.replace("'<div class=\"finish\" id=\"result\">'", "'<div class=\"finish\" id=\"result\">'");
s+=`
function changeLanguage(){
 const anchor=mode==='studio'?[...document.querySelectorAll('.quick,.scene,.sample,.ruleSheet,.tip,.sheet,.lead,.paintMap,.finish')].filter(n=>n.getBoundingClientRect().bottom>100&&n.getBoundingClientRect().top<innerHeight).sort((a,b)=>Math.abs(a.getBoundingClientRect().top-100)-Math.abs(b.getBoundingClientRect().top-100))[0]:null;
 const anchoring=anchor?anchor.classList[0]:null;
 const at=anchor?Array.from(document.querySelectorAll('.'+anchoring)).indexOf(anchor):0;
 const delta=anchor?.getBoundingClientRect().top;
 const details=Array.from(document.querySelectorAll('details')).map(d=>d.open);
 const typing=$('#spelling')?.value;
 saved.vi=!saved.vi;save();draw();
 document.querySelectorAll('details').forEach((d,i)=>d.open=!!details[i]);
 if(typing&&$('#spelling'))$('#spelling').value=typing;
 if(anchor){const el=document.querySelectorAll('.'+anchoring)[at];if(el)window.scrollBy(0,el.getBoundingClientRect().top-delta)}
}
`;
fs.writeFileSync('studio.js',s);
let l=read('legacy.js');
l=l.replace("case 'vi':saved.vi=!saved.vi;save();break;", "case 'vi':return changeLanguage();")
.replace("if(mode==='lesson'&&(correct||tries.length>=2)){saved.passed[slide.id]=1;save()}","if(mode==='lesson'&&(correct||tries.length>=2)){saved.passed[slide.id]=1;saved.responses[slide.id]={options:selection,good:correct,guesses:[...tries]};save()}")
.replace("const all=count()===8,started=Object.keys(saved.cursor).length>0;","const all=count()===8,started=Object.keys(saved.cursor).length>0;")
.replace("started?'Continue':'Start'", "started?'Continue':'Start lesson 1'")
.replace("all?'Play again':started?'Continue':'Start lesson 1'","all?'Review again':started?'Continue lesson '+(i+1):'Start lesson 1'")
.replace("a('#practice/0/1','Practice'+vi('Luyện tập')", "a('#practice/0/1','41 questions'+vi('Luyện tập')")
.replace("a('#games','Games'+vi('Trò chơi')","a('#games','4 games'+vi('Trò chơi')");
fs.writeFileSync('legacy.js',l);

