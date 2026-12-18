const fs=require('fs');let source=fs.readFileSync('museum.js','utf8');
function patch(x,y){if(!source.includes(x))throw Error(x);source=source.replace(x,()=>y)}
patch("}else if(['lesson','practice'].includes(mode)&&slide&&$('.inside')){",`}else if(mode==='match'&&gameRound<4){
 document.querySelectorAll('[data-act^="pick:"]').forEach(el=>el.insertAdjacentHTML('afterbegin',artImage([0,4,9,13][gameRound]+Number(el.dataset.act.split(':')[1]),'pairArt','')));
 }else if(mode==='order'){
 $('.tray')?.insertAdjacentHTML('beforebegin',artImage([7,28,31,32,8,22][gameRound],'gamePrint',''));
 }else if(mode==='spell'&&spell.i<spell.deck.length){
 const i=spellWords.indexOf(spell.deck[spell.i]);
 if(i<16) $('.inside h2')?.insertAdjacentHTML('beforebegin',artImage(i<8?i:i+1,'gamePrint',''));
 }else if(mode==='duel'&&team.deck[team.round]){
 $('.scores')?.insertAdjacentHTML('afterend',illustration(team.deck[team.round],'gamePrint'));
 }else if(['lesson','practice'].includes(mode)&&slide&&$('.inside')){`);
patch("let deckAnswer=-1,","let coverChoices=false,deckAnswer=-1,");
patch("vi(s.vi)+'<div class=\"choices\">'+selection.map","vi(s.vi)+(coverChoices?'':'<div class=\"choices\">'+selection.map");
patch("vi(s.hint,true):'')+'</p>';","vi(s.hint,true):'')+'</p>');");
patch("(canReveal?deckButton", "(quiz?deckButton('choices',coverChoices?'Show choices':'Hide choices','Show or hide answer choices (Q)'):'')+\n (canReveal?deckButton");
patch("case 'answer':if(slide.kind", "case 'choices':coverChoices=!coverChoices;return draw();\n case 'answer':coverChoices=false;if(slide.kind");
patch("e:'example'","e:'example',q:'choices'");
patch("and A for answers.","A for answers and Q to hide the choices.");

fs.writeFileSync('museum.js',source);
let build=fs.readFileSync('museum-build.cjs','utf8');
build=build.replace("deckMenu=false;deckAnswer=-1;","deckMenu=false;coverChoices=false;deckAnswer=-1;");
build=build.replace("const css=read(",`patch("const canNext=!s","const canNext=mode==='lesson'||!s");
patch("if(slide.kind==='quiz'&&!isTeacher()", "if(slide.kind==='quiz'&&mode==='practice'");
patch("if(missing>=0)return gotoPos(missing);","if(missing>=0){pos=list.length;draw();window.scrollTo(0,0);return}");
patch("const all=count()===8,miss=", "const missed=list.findIndex(s=>s.kind==='quiz'&&!saved.passed[s.id]);if(missed>=0)return '<h2>End of the slides</h2><p>Try the questions to collect your color.'+vi('Làm các câu hỏi để nhận màu của em.')+'</p>'+a('#lesson/'+(idx+1)+'/'+(missed+1),'Review questions','chip')+(idx<7?a('#lesson/'+(idx+2)+'/1','Next lesson ›','chip navy'):a('#home','All lessons','chip navy'));const all=count()===8,miss=");
patch("if(mode==='lesson'&&$('.collection'))","if(mode==='lesson'&&$('.collection'))");
const css=read(`);
fs.writeFileSync('museum-build.cjs',build);
let qa=fs.readFileSync('qav2.cjs','utf8').replace("test($('[data-act=next]').disabled,'move blocked')","test(!$('[data-act=next]').disabled,'move unlocked')");
fs.writeFileSync('qaillustrated.cjs',qa);
