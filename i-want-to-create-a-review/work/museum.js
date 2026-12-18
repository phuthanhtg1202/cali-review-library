const covers=[19,7,27,33,21,8,25,35];
const frames=[
 [18,18,19,19,20,20,20,7],
 [0,1,2,3,1,1,4,5,6,7,5,6,19,28,20,19],
 [27,27,27,27,1,28,28,28,28,28,29,29,29,29,29,0,3],
 [33,30,30,30,30,31,31,31,31,31,31,32,32,32,32,32,31,31],
 [21,17,22,22,23,24,24,21],
 [9,10,11,12,11,13,14,15,16,17,8,1,1,8],
 [25,25,26,26,25,34,34,34],
 [18,0,27,28,28,7,30,17,21,34]
];
const descriptions=[
'A paintbrush adding waves to a seascape','Paintings in a bright art gallery','A framed portrait of a grandmother','A river winding through green hills','Red flowers close to the viewer','Distant mountains beyond a lake','A carved horse on a stone pedestal','Students painting a wall','A red boat on a calm lake below two peaks',
'A boy gazing at a distant light','A child rowing a boat','One child lends a pencil to another','Gray smoke rising above a beach','Waves hitting rocks','A frog splashing into water','Leaves floating on water','Rope tied around a tree','A green island in the sea',
'The art club looks at a blank wall','Children share drawings of an animal, a portrait and flags','Three students planning in the library','Two cousins rowing to an island','The cousins look for their boat','A fire on the beach at dusk','An older brother brings the boat back','A father and son in a storm','Calm after the storm',
'A student plans a mural in her sketchbook','A boy offers to help carry supplies','A child keeps his hands away from a sculpture','Two friends meeting by a clock','Friends choosing a date on a calendar','A girl phones a friend from home','A yellow bus outside the art gallery','Writing an adventure story','The art club shares its finished mural'
];
function artImage(n,cls='',alt=descriptions[n]){
 return '<img class="artwork '+cls+'" alt="'+alt+'" src="'+paintings[n]+'" draggable="false" decoding="sync">';
}
const pictureIndex=s=>frames[s.lesson][Number(s.id.split('-')[1])];
const illustration=(s,c='')=>artImage(pictureIndex(s),c,s.kind==='quiz'?'':descriptions[pictureIndex(s)]);
function artDetails(){
 if(mode==='home'){
 const poster=$('.poster');
 const hero=document.createElement('div');hero.className='mural';
 for(const el of poster.querySelectorAll(':scope > .stamp,:scope > h1,:scope > p,:scope > .primary'))hero.append(el);
 poster.prepend(hero);
 document.querySelectorAll('.swatch').forEach((el,i)=>el.insertAdjacentHTML('afterbegin',artImage(covers[i],'','')));
 }else if(mode==='studio'){
 const lead=$('.lead');
 lead.insertAdjacentHTML('afterbegin',artImage(covers[idx],'leadArt',''));
 document.querySelectorAll('.scene').forEach((el,i)=>el.insertAdjacentHTML('afterbegin',illustration(sets('story')[i],'storyArt')));
 document.querySelectorAll('.wordTop').forEach((el,i)=>el.insertAdjacentHTML('afterbegin',illustration(sets('word')[i],'vocabArt')));
 document.querySelectorAll('.ruleSheet').forEach((el,i)=>el.querySelector('.sceneTop').insertAdjacentHTML('beforebegin',illustration(sets('rule')[i],'ruleArt')));
 document.querySelectorAll('.recap a').forEach((el,i)=>el.insertAdjacentHTML('afterbegin',artImage(covers[i],'tiny','')));
 if($('.passage'))$('.passage').insertAdjacentHTML('afterbegin',artImage(8,'passArt','A landscape painting'));
 if($('#draft'))$('#draft').insertAdjacentHTML('beforebegin',artImage(34,'pen',''));
 if($('.sorter'))$('#lab').insertAdjacentHTML('beforebegin','<div class="sequenceArt">'+[23,21,24,22].map(n=>artImage(n,'')).join('')+'</div>');
 }else if(mode==='games'){
 document.querySelectorAll('.gamesGrid a').forEach((el,i)=>el.insertAdjacentHTML('afterbegin',artImage([2,31,34,35][i],'tiny','')));
 }else if(mode==='match'&&gameRound<4){
 document.querySelectorAll('[data-act^="pick:"]').forEach(el=>el.insertAdjacentHTML('afterbegin',artImage([0,4,9,13][gameRound]+Number(el.dataset.act.split(':')[1]),'pairArt','')));
 }else if(mode==='order'){
 $('.tray')?.insertAdjacentHTML('beforebegin',artImage([7,28,31,32,8,22][gameRound],'gamePrint',''));
 }else if(mode==='spell'&&spell.i<spell.deck.length){
 const i=spellWords.indexOf(spell.deck[spell.i]);
 if(i<16) $('.inside h2')?.insertAdjacentHTML('beforebegin',artImage(i<8?i:i+1,'gamePrint',''));
 }else if(mode==='duel'&&team.deck[team.round]){
 $('.scores')?.insertAdjacentHTML('afterend',illustration(team.deck[team.round],'gamePrint'));
 }else if(['lesson','practice'].includes(mode)&&slide&&$('.inside')){
 const inner=$('.inside');inner.classList.add('printView');
 inner.innerHTML='<div class="pageCopy">'+inner.innerHTML+'</div>';
 inner.insertAdjacentHTML('afterbegin',illustration(slide,'guideArt'));
 }else if(mode==='lesson'&&$('.collection'))$('.collection').insertAdjacentHTML('beforebegin',artImage(35,'award'));
}
let coverChoices=false,deckAnswer=-1,deckReveal=false,deckText=false,deckMenu=false;
const lessonStart=i=>lessons.slice(0,i).reduce((sum,x)=>sum+x.length,0);
const allSlides=lessons.flat();
function atDeck(n){
 n=(n+allSlides.length)%allSlides.length;
 const s=allSlides[n],j=n-lessonStart(s.lesson);
 history.replaceState(null,'','#class/'+(s.lesson+1)+'/'+(j+1));route();
}
function deckGo(delta){atDeck(lessonStart(idx)+pos+delta)}
function deckContent(s){
 if(s.kind==='quiz'){
 const attempted=deckAnswer>=0;
 return '<h2 class="deckQuestion">'+s.en+'</h2>'+vi(s.vi)+(coverChoices?'':'<div class="choices">'+selection.map((w,j)=>{
 const good=(deckReveal||deckAnswer===j)&&w===s.ans,bad=deckAnswer===j&&!good;
 return make('guess:'+j,'<b>'+(good?'✓':bad?'×':'ABC'[j])+'</b><span>'+w+'</span>','choice '+(good?'yes':bad?'no':''),'aria-pressed="'+(deckAnswer===j)+'"')
 }).join('')+'</div><p role="status" class="deckFeedback">'+(deckReveal||selection[deckAnswer]===s.ans?s.why+vi(s.hint):attempted?'Try again.'+vi(s.hint,true):'')+'</p>');
 }
 if(s.kind==='task')return '<h2>'+s.title+'</h2><p>'+s.en+vi(s.vi)+'</p>'+(deckReveal?'<p class="example">'+s.model+vi(s.meaning)+'</p>':'');
 if(s.kind==='listen')return '<h2>'+s.title+'</h2>'+(deckReveal?'<p>'+s.en+vi(s.vi)+'</p>':'<p>Listen for the colors and places.'+vi('Lắng nghe màu sắc và vị trí các vật trong tranh.')+'</p>');
 if(s.kind==='word'&&deckText)return '<h2>What is it?</h2>'+vi('Đây là gì?');
 return content(s);
}
function deckButton(key,label,title,cls=''){
 return make('deck:'+key,label,'deckBtn '+cls,'title="'+title+'" aria-label="'+title+'"');
}
function deck(){
 slide=list[pos];const s=slide,n=lessonStart(idx)+pos;
 if(s.kind==='quiz'&&!selection)selection=shuffle(s.options);
 const quiz=s.kind==='quiz',key=s.kind==='word'?'word'+s.id:s.id;
 const canReveal=['quiz','task','listen','word'].includes(s.kind);
 topbar.innerHTML='';
 app.innerHTML='<section class="easel" style="'+tint(idx)+'"><div class="slideFrame"><div class="slideArt">'+illustration(s,'slidePicture')+'</div>'+
 '<div class="lessonCopy '+s.kind+'-page"><div class="boardCopy">'+deckContent(s)+'</div></div></div>'+
 '<div class="deckTools" aria-label="Presentation controls"><div class="deckRow"><button class="deckBtn" data-act="exit" aria-label="Exit class" title="Exit class">×</button>'+
 '<select id="jumpLesson" aria-label="Choose lesson">'+titles.map((t,i)=>'<option value="'+i+'" '+(i===idx?'selected':'')+'>'+(i+1)+'. '+t+'</option>').join('')+'</select>'+
 deckButton('previous','‹','Previous slide (←)')+
 '<div class="meter"><input id="seek" type="range" aria-label="All slides" min="1" max="'+allSlides.length+'" value="'+(n+1)+'"><span>'+(n+1)+' / '+allSlides.length+'</span></div>'+
 deckButton('next','›','Next slide (→)')+
 deckButton('index','Slides','Choose any slide (M)')+
 deckButton('sound',listenIcon,'Listen (L)')+
 (s.kind==='word'||(s.kind==='task'&&deckReveal)?deckButton('example','Example','Hear the example (E)'):'')+
 (s.en.includes('guide')&&quiz?deckButton('passage','Passage','Listen to the passage'):'')+
 (quiz?deckButton('choices',coverChoices?'Show choices':'Hide choices','Show or hide answer choices (Q)'):'')+
 (canReveal?deckButton('answer',s.kind==='word'?deckText?'Show word':'Hide word':deckReveal?'Reset':s.kind==='task'?'Model':s.kind==='listen'?'Read':'Answer','Show or reset (A)'):'')+
 deckButton('vi','VI','Tiếng Việt (V)',saved.vi?'lit':'')+
 deckButton('full','⛶','Toggle full screen (F)')+
 deckButton('hide','Hide','Hide controls (H). Tap the slide to bring them back.')+'</div></div></section>';
 if(deckMenu)makeIndex();
 fitDeck();
}
function makeIndex(){
 const pop=document.createElement('dialog');pop.className='slidePicker';
 pop.innerHTML='<div class="pickerTitle"><h2>All 99 slides</h2>'+deckButton('close','×','Close slide list')+'</div><p>Tap the slide to hide or show controls. Use ← and → to move, H to hide, F for full screen, V for Vietnamese A for answers and Q to hide the choices.</p>'+
 titles.map((t,i)=>'<section style="'+tint(i)+'"><h3>'+(i+1)+'. '+t+'</h3><div>'+lessons[i].map((s,j)=>make('jumpDeck:'+(lessonStart(i)+j),'<b>'+(j+1)+'</b> '+esc(s.kind==='build'?s.en:s.title||s.en),'pickSlide '+(s===slide?'here':''))).join('')+'</div></section>').join('');
 app.append(pop);pop.addEventListener('cancel',e=>{e.preventDefault();closeIndex()});pop.showModal();pop.querySelector('.here')?.scrollIntoView({block:'center'});
}
function closeIndex(){deckMenu=false;$('.slidePicker')?.remove()}
function fitDeck(){
 const copy=$('.boardCopy');if(!isTeacher()||!copy)return;
 const area=copy.parentElement;
 copy.style.zoom='1';
 if(copy.offsetHeight<=area.clientHeight&&copy.scrollWidth<=area.clientWidth)return;
 let lo=.28,hi=1;
 for(let i=0;i<8;i++){
 const scale=(hi+lo)/2;copy.style.zoom=scale;
 if(copy.getBoundingClientRect().height<=area.clientHeight-2&&copy.scrollWidth*scale<=area.clientWidth+1)lo=scale;else hi=scale;
 }
 copy.style.zoom=lo;
}
function fullscreenOn(){
 if(!document.fullscreenElement&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{});
}
function toggleTools(){
 hiddenBar=!hiddenBar;document.body.classList.toggle('hiddenBar',hiddenBar);
 if(hiddenBar)document.activeElement?.blur();fitDeck();
}
function deckAction(act){
 if(!isTeacher())return;
 switch(act){
 case 'previous':return deckGo(-1);
 case 'next':return deckGo(1);
 case 'vi':saved.vi=!saved.vi;save();return draw();
 case 'full':if(document.fullscreenElement)document.exitFullscreen();else fullscreenOn();return;
 case 'hide':return toggleTools();
 case 'index':if(deckMenu)closeIndex();else{deckMenu=true;makeIndex()}return;
 case 'close':return closeIndex();
 case 'choices':coverChoices=!coverChoices;return draw();
 case 'answer':coverChoices=false;if(slide.kind==='word')deckText=!deckText;else {deckReveal=!deckReveal;deckAnswer=-1}return draw();
 case 'sound':case 'example':case 'passage':{
 const key=act==='passage'?lessons[5].find(s=>s.kind==='listen').id:act==='example'?slide.id+(slide.kind==='task'?'m':''):(slide.kind==='word'?'word':'')+slide.id;
 const el=$('[data-do="deck:'+act+'"]');if(!el||!tracks[key])return;
 if(el.classList.contains('playing')){stop();return}
 stop();const audio=player=new Audio('data:audio/mpeg;base64,'+tracks[key]);el.classList.add('playing');
 audio.onended=()=>{if(player===audio)stop()};audio.play().catch(()=>{if(player===audio)stop()});return;
 }
 }
}
document.addEventListener('click',e=>{
 if(!isTeacher())return;
 const cmd=e.target.closest('[data-do]')?.dataset.do;
 if(cmd){
 const [name,k]=cmd.split(':');
 if(name==='guess'){deckAnswer=deckAnswer===+k?-1:+k;deckReveal=false;draw()}
 if(name==='deck')deckAction(k);
 if(name==='jumpDeck'){closeIndex();atDeck(+k)}
 return;
 }
 if(e.target.closest('.slideFrame')&&!e.target.closest('button,select,input,textarea')&&!getSelection().toString())toggleTools();
});
document.addEventListener('change',e=>{
 if(!isTeacher())return;
 if(e.target.id==='jumpLesson')atDeck(lessonStart(+e.target.value));
 if(e.target.id==='seek')atDeck(+e.target.value-1);
});
document.addEventListener('keydown',e=>{
 if(!isTeacher()||e.altKey||e.ctrlKey||e.metaKey)return;
 if(deckMenu){if(e.key==='Escape'||e.key.toLowerCase()==='m'){e.preventDefault();closeIndex()}return}
 if(e.target.matches('input,select')&&['ArrowLeft','ArrowRight','ArrowDown','ArrowUp',' '].includes(e.key))return;
 if(e.target.matches('button')&&e.key===' ')return;
 const k=e.key.toLowerCase();
 const keymap={arrowright:'next',pagedown:'next',' ':'next',arrowleft:'previous',pageup:'previous',f:'full',h:'hide',v:'vi',a:'answer',m:'index',l:'sound',e:'example',q:'choices'};
 if(keymap[k]){e.preventDefault();deckAction(keymap[k])}
 if(k==='home')atDeck(0);
 if(k==='end')atDeck(allSlides.length-1);
 if(k==='escape'&&hiddenBar)toggleTools();
 if(/^[1-8]$/.test(k)&&!e.target.matches('select,input'))atDeck(lessonStart(+k-1));
});
window.addEventListener('resize',fitDeck);document.addEventListener('fullscreenchange',()=>requestAnimationFrame(fitDeck));
document.fonts.ready.then(fitDeck);

