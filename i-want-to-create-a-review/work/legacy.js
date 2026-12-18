const $=s=>document.querySelector(s), app=$('#app'), topbar=$('#topbar');
let saved={missed:{},retryList:[],heard:{},done:{},passed:{},cursor:{},draft:'',vi:false,last:0};
try{Object.assign(saved,JSON.parse(localStorage.getItem('art-6-1-v1')||'{}'))}catch{}
function save(){try{localStorage.setItem('art-6-1-v1',JSON.stringify(saved))}catch{}}
const vi=(t,always=false)=>t&&(always||saved.vi)?'<span lang="vi">'+t+'</span>':'';
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const a=(url,label,cls='chip')=>'<a class="'+cls+'" href="'+url+'">'+label+'</a>';
const btn=(act,label,cls='chip',extra='')=>'<button class="'+cls+'" data-act="'+act+'" '+extra+'>'+label+'</button>';
const shuffle=arr=>{let r=[...arr];for(let i=r.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r};
const tint=i=>'--paint:'+colors[i]+';--deep:'+inks[i]+';--pale:'+colors[i]+'21';
const chapter=(i,mode='lesson')=>'#'+mode+'/'+(i+1)+'/'+(mode==='lesson'&&!saved.done[i]?(saved.cursor[i]||0)+1:1);
let mode='home',idx=0,pos=0,filter=0,list=[],slide,player,selection,reveal=false,tries=[],correct=false,hiddenBar=false,ordered=[],solved={},match=[],left=[],right=[],pick=null,feedback='',bad=false,gameRound=0;
const marked=i=>saved.done[i]?'✓':i+1, count=()=>titles.filter((_,i)=>saved.done[i]).length;
const isTeacher=()=>mode==='class';
const listenIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3Z M16 8q3 4 0 8m3-11q6 7 0 14"/></svg>';
function top(){
 const home=mode==='home';
 topbar.innerHTML=a(home?'Family-and-Friends.html#book-6':'#home','‹ &nbsp;'+(home?'Book 6':'Unit 1'),'chip back')+
 '<div class="tools">'+btn('vi','Tiếng Việt','chip '+(saved.vi?'on':''),'aria-pressed="'+saved.vi+'"')+
 (isTeacher()?btn('exit','Exit class','chip navy'):btn('present','<span class="play"></span> Present','chip navy'))+'</div>';
}
function fan(){
 return titles.map((t,i)=>'<a class="swatch" href="'+chapter(i)+'" style="'+tint(i)+';--rot:'+((i-3.5)*3.4)+'deg;--dip:'+Math.round((i-3.5)**2*0.23)+'em" aria-label="Lesson '+(i+1)+' '+t+(saved.done[i]?', complete':'')+'"><b>'+marked(i)+'</b><strong>'+t+'</strong>'+vi(translations[i])+'</a>').join('');
}
function retryLink(){
 const n=Object.keys(saved.missed).length;
 return n?btn('retry','Try missed questions ('+n+')'+vi('Ôn lại các câu chưa đúng'),'chip retry'):'';
}
function landing(){
 let i=saved.last;
 if(saved.done[i]){i=titles.findIndex((t,k)=>!saved.done[k]);if(i<0)i=0}
 const all=count()===8,started=Object.keys(saved.cursor).length>0;
 app.innerHTML='<div class="poster"><div class="stamp">Book 6 &nbsp;·&nbsp; Unit 1</div><h1 aria-label="Art project!">'+[...'Art project!'].map((c,i)=>'<span aria-hidden="true" style="--n:'+([-6,4,-4,0,-4,5,-2,3,-4,3,-5,8][i])+'deg;color:'+['#ed4051','#ed7121','#159777','','#2a69db','#7850dc','#eb4386','#ef6529','#069b87','#376de2','#8651d7','#ee4160'][i]+'">'+(c===' '?'&nbsp;':c)+'</span>').join('')+'</h1><p>'+(all?'You collected all 8 colors!':count()?count()+' of 8 colors collected':'Finish each lesson to collect a color.')+vi(all?'Em đã thu thập đủ 8 màu!':'Hoàn thành mỗi bài để nhận một màu.')+'</p><nav class="fan" aria-label="Choose a lesson">'+fan()+'</nav>'+
 a(chapter(i),(all?'Review again':started?'Continue lesson '+(i+1):'Start lesson 1')+' <span>→</span>','primary')+
 '<div class="extras">'+a('#practice/0/1','41 questions'+vi('Luyện tập'),'link')+'<b>•</b>'+a('#games','4 games'+vi('Trò chơi'),'link')+'</div>'+retryLink()+'</div>';
}
function nav(){
 return '<nav class="strip" aria-label="Lessons">'+titles.map((t,i)=>'<a href="'+chapter(i,isTeacher()?'class':'lesson')+'" aria-label="Lesson '+(i+1)+' '+t+'" title="'+(i+1)+'. '+t+'" style="'+tint(i)+'" '+(i===idx?'aria-current="step"':'')+'>'+(!isTeacher()&&saved.done[i]&&i!==idx?'✓':i+1)+'</a>').join('')+'</nav>';
}
function audioButton(id,label='Listen'){
 return btn('play:'+id,listenIcon+label+(saved.heard[id]?' ✓':''),'chip listen','aria-label="'+label+' in English"');
}
function stop(){
 if(player){player.pause();player=null}
 document.querySelectorAll('.playing').forEach(b=>b.classList.remove('playing'));
}
function play(b,id){
 const pause=b.classList.contains('playing');stop();if(pause)return;
 const sound=new Audio('data:audio/mpeg;base64,'+tracks[id]);player=sound;
 b.classList.add('playing');
 sound.onended=()=>{if(sound!==player)return;stop();if(isTeacher())return;saved.heard[id]=1;save();if(!b.textContent.includes('✓'))b.append(' ✓')};
 sound.play().catch(()=>{if(sound===player){stop();b.textContent='Try again'}});
}
function quiz(s){
 const over=correct||tries.length>=2;
 return (mode==='practice'&&s.en.includes('our plan')?'<p class="example">'+lessons[3][0].en+vi(lessons[3][0].vi)+'</p>':'')+'<p class="prompt">'+s.en+vi(s.vi)+'</p><div class="choices">'+selection.map((c,i)=>{
 const wrong=tries.includes(c),good=over&&c===s.ans;
 return btn('answer:'+i,'<b>'+(good?'✓':wrong?'×':'ABC'[i])+'</b><span>'+c+'</span>','choice '+(good?'yes':wrong?'no':''),over||wrong?'disabled':'')
 }).join('')+'</div><div role="status" class="feedback '+(correct?'good':'')+'">'+(over?(correct?'Well done! ':'Answer: '+s.ans+' — ')+s.why+vi(s.hint):tries.length?'Try again. '+vi(s.hint,true):'')+'</div>';
}
function content(s){
 switch(s.kind){
 case 'story':return '<h2>'+s.title+'</h2><p class="story">'+s.en+vi(s.vi)+'</p>';
 case 'word':return '<h2 class="word">'+s.title+'</h2>'+vi(s.meaning,true)+'<p class="example">'+s.en+vi(s.vi)+'</p>';
 case 'prefix':return '<p class="prompt">'+s.en+vi(s.vi)+'</p>'+s.rows.map(([u,v,x,y])=>'<div class="opposite"><span>'+u+vi(x)+'</span> → <span><em>'+v.slice(0,2)+'</em>'+v.slice(2)+vi(y)+'</span></div>').join('');
 case 'rule':return '<h2>'+s.title+'</h2><p>'+s.en+vi(s.vi)+'</p><h3>General structure'+vi('Cấu trúc chung')+'</h3><div class="parts">'+s.formula.split('|').map((w,i)=>'<span class="part p'+i+'">'+w+'</span>').join('')+'</div>'+s.steps.map(([x,y,v],i)=>'<div class="change"><b>'+(i+1)+'</b> '+x+' → <strong>'+y+'</strong>'+vi(v,true)+'</div>').join('');
 case 'build':return '<h3>'+s.title+'</h3><div class="parts build">'+s.parts.map(([w],i)=>'<span class="part p'+i+'">'+w+'</span>').join('')+'</div>'+vi(s.vi,true);
 case 'listen':return '<h2>'+s.title+'</h2><p>Listen for the colors and places.'+vi('Lắng nghe màu sắc và vị trí các vật trong tranh.')+'</p>'+audioButton(s.id,'Play passage')+'<details><summary>Read along</summary><p class="story">'+s.en+vi(s.vi)+'</p></details>';
 case 'task':return '<h2>'+s.title+'</h2><p>'+s.en+vi(s.vi)+'</p>'+(s.write&&!isTeacher()?'<textarea id="draft" rows="3" maxlength="1000" aria-label="My story" placeholder="Write here…">'+esc(saved.draft)+'</textarea>':'')+(reveal?'<p class="example">'+s.model+vi(s.meaning)+'</p>'+audioButton(s.id+'m','Listen to example'):btn('reveal','Show an example'));
 case 'quiz':return quiz(s);
 }
}
function filters(){return '<label class="select">Practice <select aria-label="Choose a lesson" id="filter">'+['All lessons',...titles,...(filter===9||Object.keys(saved.missed).length?['Missed questions']:[])].map((v,i)=>'<option value="'+i+'" '+(filter===i?'selected':'')+'>'+(i&&i!==9?i+'. ':'')+v+'</option>').join('')+'</select></label>'}
function draw(){renderPage();fit()}
function renderPage(){
 stop();top();
 document.body.className=mode+(isTeacher()&&hiddenBar?' hiddenBar':'');
 if(mode==='home')return landing();
 if(mode==='games'||mode==='match'||mode==='order')return games();
 const practice=mode==='practice',end=pos===list.length;
 slide=list[pos];
 if(practice&&slide)idx=slide.lesson;
 const s=slide;
 if(s&&s.kind==='quiz'&&!selection)selection=shuffle(s.options);
 const canNext=!s||s.kind!=='quiz'||correct||tries.length>=2||isTeacher();
 const ribbon=practice?filters():nav();
 const head=practice?'Question '+Math.min(pos+1,list.length)+' of '+list.length:'Lesson '+(idx+1)+' &nbsp;·&nbsp; '+titles[idx];
 const listenId=s?.kind==='quiz'&&s.en.includes('guide')?lessons[5].find(z=>z.kind==='listen').id:null;
 const speaker=s&&s.kind!=='listen'?audioButton(s.id):'';
 const label=pos===list.length-1?(isTeacher()&&idx<7?'Next lesson':'Finish'):'Next';
 const control='<div class="controls">'+btn('prev','‹ Back','chip',!pos&&!isTeacher()||(!pos&&!idx)?'disabled':'')+'<div class="progress">'+(isTeacher()?'<input type="range" aria-label="Slide" min="1" max="'+list.length+'" value="'+(pos+1)+'" id="seek">':'<progress value="'+(pos+1)+'" max="'+list.length+'"></progress>')+'<span>'+(pos+1)+' / '+list.length+'</span></div>'+btn('next',label+' ›','chip navy',canNext?'':'disabled')+'</div>';
 app.innerHTML='<div class="workspace" style="'+tint(idx)+'">'+ribbon+
 '<section class="canvas"><div class="cap"><h1>'+head+(!practice?vi(translations[idx]):'')+'</h1>'+speaker+'</div>'+
 '<div class="inside '+(s?.kind||'')+'-page">'+(end?endPage():content(s))+(listenId?audioButton(listenId,'Replay passage'):'')+'</div>'+
 (end?'':control)+'</section>'+(isTeacher()?'<div class="under">'+btn('bar',hiddenBar?'Show controls':'Hide controls (H)','link')+btn('fullscreen','Full screen','link')+'</div>':'')+'</div>';
}
function endPage(){
 if(mode==='practice')return '<h2>Practice complete!</h2><p>'+list.length+' questions reviewed.'+vi('Em đã ôn xong các câu hỏi.')+'</p>'+retryLink()+btn('again','Play again','primary')+a('#home','Unit 1','link');
 if(isTeacher())return '<h2>Great work, class!</h2>'+a('#home','Back to Unit 1','primary');
 const all=count()===8,miss=titles.findIndex((t,i)=>!saved.done[i]);
 return '<div class="collection">'+colors.map((c,i)=>'<b style="background:'+(saved.done[i]?c:'#edf0f7')+'">'+(saved.done[i]?'✓':i+1)+'</b>').join('')+'</div><h2>'+(all?'All 8 colors collected!':'Color '+(idx+1)+' collected!')+'</h2><p>'+count()+' of 8 lessons complete.'+vi('Em đã hoàn thành '+count+' trong 8 bài.')+'</p>'+
 (all?a('#games','Play a game','primary'):a(chapter(!saved.done[idx+1]&&idx<7?idx+1:miss),'Next lesson ›','primary'))+retryLink()+a('#home','All lessons','link');
}
function resetSlide(){correct=false;tries=[];selection=null;reveal=false}
function gotoPos(n){
 const url='#'+mode+'/'+(mode==='practice'?filter:idx+1)+'/'+(n+1);
 history.replaceState(null,'',url);route();
}
function fit(){
 const body=$('.inside'), box=$('.canvas');
 if(!box||!body)return;
 body.style.zoom='';box.style.minHeight='';
 if(innerWidth<900||innerHeight<580||!['lesson','class','practice'].includes(mode))return;
 const avail=innerHeight-box.getBoundingClientRect().top-(isTeacher()?74:24);
 box.style.minHeight=avail+'px';
 for(let z=1;box.getBoundingClientRect().height>avail+2&&z>(isTeacher()?.58:.79);){
  z-=.025;body.style.zoom=z;
 }
}
document.addEventListener('toggle',fit,true);
window.addEventListener('resize',fit);
document.fonts.ready.then(fit);
function route(){
 const [path,p,t]=location.hash.slice(1).split('/');
 mode=['lesson','class','practice','match','order','games'].includes(path)?path:'home';
 filter=mode==='practice'&&+p>=0&&+p<=9&&Number.isInteger(+p)?+p:0;
 idx=lessons[+p-1]?+p-1:0;
 if(filter===9&&!saved.retryList.length){saved.retryList=Object.keys(saved.missed)}
 list=mode==='practice'?bank.filter(s=>filter===9?saved.retryList.includes(s.id):!filter||s.lesson+1===filter):lessons[idx];
 if(!list.length){filter=0;list=bank}
 pos=Number.isInteger(+t)&&+t>0&&+t<=list.length?+t-1:0;
 if(mode==='lesson'){saved.last=idx;saved.cursor[idx]=pos;save()}
 if(mode==='match'||mode==='order'){gameRound=0;newRound()}
 resetSlide();draw();window.scrollTo(0,0);
}
function advance(){
 if(!slide||pos>=list.length)return;
 if(slide.kind==='quiz'&&!isTeacher()&&!correct&&tries.length<2)return;
 if(pos+1<list.length)return gotoPos(pos+1);
 if(isTeacher()&&idx<7){location.hash=chapter(idx+1,'class');return}
 if(mode==='lesson'){
 const missing=list.findIndex(s=>s.kind==='quiz'&&!saved.passed[s.id]);
 if(missing>=0)return gotoPos(missing);
 saved.done[idx]=1;saved.cursor[idx]=0;save();
 }
 pos++;draw();window.scrollTo(0,0);
}
function back(){
 if(pos>0)return gotoPos(pos-1);
 if(isTeacher()&&idx>0)location.hash='#class/'+idx+'/'+lessons[idx-1].length;
}
function newRound(){
 feedback='';bad=false;pick=null;solved={};match=[];ordered=[];
 if(mode==='match'){
 let deck=[art.slice(0,4),art.slice(4),island.slice(0,4),island.slice(4),pairs.slice(0,3),pairs.slice(3)][gameRound];
 left=shuffle(deck.map((v,i)=>[i,v[0]]));right=shuffle(deck.map((v,i)=>[i,v[1]]));
 }else{
 const parts=sentences[gameRound][0].split('|');left=shuffle(parts);if(left.join('|')===parts.join('|'))left.reverse();
 }
}
function games(){
 const home=mode==='games',pair=mode==='match',win=pair?Object.keys(solved).length===left.length:correct;
 if(home){
 app.innerHTML='<div class="workspace" style="'+tint(6)+'"><section class="canvas"><div class="inside"><h2>Games</h2>'+a('#match','Match the pairs'+vi('Ghép cặp từ'),'primary')+a('#order','Sentence builder'+vi('Xếp câu'),'primary')+'</div></section></div>';return
 }
 const col=(set,side)=>'<div>'+set.map(([k,w])=>btn(side+':'+k,(solved[k]?'✓ ':'')+w,'chip '+(solved[k]?'yes':pick===k&&side==='pick'?'on':''),solved[k]?'disabled':'')).join('')+'</div>';
 app.innerHTML='<div class="workspace" style="'+tint(pair?4:6)+'"><section class="canvas"><div class="cap">'+a('#games','‹ Games')+'<b>Round '+(gameRound+1)+' / 6</b></div><div class="inside">'+
 (pair?'<h2>'+(gameRound<4?'Match the meanings':'Match the opposites')+'</h2><p>Choose left, then right.'+vi('Chọn một từ bên trái rồi chọn từ phù hợp bên phải.')+'</p><div class="pairs">'+col(left,'pick')+col(right,'pair')+'</div>':
 '<h2>Build a sentence</h2>'+vi(sentences[gameRound][1],true)+'<div class="tray">'+(ordered.map(i=>left[i]).join(' ')||'…')+'</div><div class="tokens">'+left.map((w,i)=>btn('piece:'+i,w,'chip',ordered.includes(i)?'disabled':'')).join('')+'</div>'+(!win?btn('undo','Undo','link',ordered.length?'':'disabled'):'')
 )+'<div role="status" class="feedback '+(bad?'':'good')+'">'+feedback+'</div>'+(win?(gameRound<5?btn('round','Next round ›','primary'):a('#games','All rounds complete!','primary')):'')+'</div></section></div>';
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;
 const [act,k]=b.dataset.act.split(':');
 switch(act){
 case 'play':return play(b,k);
 case 'vi':return changeLanguage();
 case 'present':hiddenBar=false;location.hash=mode==='lesson'&&slide?'#class/'+(idx+1)+'/'+(pos+1):'#class/1/1';return;
 case 'exit':if(document.fullscreenElement)document.exitFullscreen();location.hash='#home';return;
 case 'fullscreen':if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{});return;
 case 'bar':hiddenBar=!hiddenBar;break;
 case 'prev':return back();
 case 'next':return advance();
 case 'again':return gotoPos(0);
 case 'reveal':reveal=true;break;
 case 'retry':{
 saved.retryList=Object.keys(saved.missed);save();
 history.replaceState(null,'','#practice/9/1');route();return;
 }
 case 'answer':
 if(!isTeacher()&&!tries.length){
 if(selection[k]===slide.ans)delete saved.missed[slide.id];else saved.missed[slide.id]=1;
 save();
 }
 if(selection[k]===slide.ans)correct=true;else tries.push(selection[k]);
 if(mode==='lesson'&&(correct||tries.length>=2)){saved.passed[slide.id]=1;saved.responses[slide.id]={options:selection,good:correct,guesses:[...tries]};save()}
 break;
 case 'pick':pick=+k;feedback='';break;
 case 'pair':bad=pick!==+k;if(!bad){solved[pick]=true;pick=null}
 feedback=bad?(pick===null?'Choose the left side first.':'Try a different match.'):'Good match!';break;
 case 'piece':ordered.push(+k);feedback='';
 if(ordered.length===left.length){correct=ordered.map(i=>left[i]).join('|')===sentences[gameRound][0];bad=!correct;feedback=correct?'Great sentence!':'Try again. Tap Undo to change a word.'}break;
 case 'undo':ordered.pop();feedback='';break;
 case 'round':gameRound++;correct=false;newRound();break;
 }
 draw();
 if(act==='answer'){$(correct||tries.length>=2?'.controls button:last-child':'.choice:not(:disabled)')?.focus({preventScroll:true})}
});
document.addEventListener('input',e=>{
 if(e.target.id==='draft'){saved.draft=e.target.value;save()}
 if(e.target.id==='seek')$('#seek + span').textContent=e.target.value+' / '+list.length;
});
document.addEventListener('change',e=>{
 if(e.target.id==='filter'){
 if(e.target.value==='9'){saved.retryList=Object.keys(saved.missed);save()}
 location.hash='#practice/'+e.target.value+'/1';
 }
 if(e.target.id==='seek')gotoPos(+e.target.value-1);
});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('textarea,input,select'))return;
 if(!['lesson','practice','class'].includes(mode))return;
 if(e.key==='ArrowRight'){e.preventDefault();advance()}
 if(e.key==='ArrowLeft'){e.preventDefault();back()}
 if(isTeacher()&&e.key.toLowerCase()==='h'){hiddenBar=!hiddenBar;draw()}
 if(e.key==='Escape'&&isTeacher()&&!document.fullscreenElement)location.hash='#home';
});
let startTouch;
app.addEventListener('touchstart',e=>{startTouch=e.target.closest('input,textarea,button,a')?null:e.touches[0]},{passive:true});
app.addEventListener('touchend',e=>{
 if(!startTouch||!['class','lesson','practice'].includes(mode))return;
 const dx=e.changedTouches[0].clientX-startTouch.clientX,dy=e.changedTouches[0].clientY-startTouch.clientY;
 if(Math.abs(dx)>80&&Math.abs(dy)<50)dx<0?advance():back();
 startTouch=null;
},{passive:true});
window.addEventListener('hashchange',route);
route();
