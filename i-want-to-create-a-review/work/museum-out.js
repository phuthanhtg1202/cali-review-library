function collectionView(){
 const works=[['The club’s first ideas','Ý tưởng của câu lạc bộ',19,'0-2'],['A river between hills','Dòng sông giữa hai ngọn đồi',3,'1-3'],['The mural plan','Kế hoạch vẽ tranh tường',27,'2-3'],['Meeting at the gallery','Gặp nhau tại phòng tranh',30,'3-4'],['A boat to the island','Chuyến thuyền ra đảo',21,'4-0'],['A red boat on the lake','Thuyền đỏ trên hồ',8,'5-10'],['A storm at sea','Cơn bão trên biển',25,'6-0'],['Our finished mural','Bức tranh tường đã hoàn thành',35,'0-0']];
 const worksHtml=works.map(([en,v,n,sound],i)=>'<article class="framed" style="'+tint(i)+'"><a href="#lesson-'+(i+1)+'">'+artImage(n,'')+'<span class="pin">'+(saved.done[i]?'✓ ':'')+(i+1)+' · '+titles[i]+'</span><h2>'+en+vi(v)+'</h2></a>'+aud(sound,i===7?'Original plan':'Listen')+'</article>').join('');
 app.innerHTML='<section class="collectionView"><h1>Our art gallery'+vi('Phòng tranh của lớp')+'</h1><div class="palette">'+colors.map((c,i)=>'<a href="#lesson-'+(i+1)+'" style="'+tint(i)+'" class="'+(saved.done[i]?'won':'')+'" aria-label="Lesson '+(i+1)+'">'+(saved.done[i]?'✓':i+1)+'</a>').join('')+'</div><p>'+count()+' / 8 colors collected. Choose a painting to visit its lesson.'+vi('Chọn một bức tranh để mở bài. Mỗi bài hoàn thành sẽ thêm một màu vào bảng màu.')+'</p><div class="exhibit">'+worksHtml+'</div>'+a('#lesson-8','Big review ›','primary')+'</section>';
}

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
 const home=mode==='home',guide=mode==='lesson',inStudio=mode==='studio';
 topbar.innerHTML=a(home?'Family-and-Friends.html#book-6':guide?'#lesson-'+(idx+1):'#home','‹ &nbsp;'+(home?'Book 6':guide?'Lesson '+(idx+1):'Unit 1'),'chip back')+
 (inStudio?a('#practice/'+(idx+1)+'/1','Practice','link')+a('#games','Games','link'):'')+'<div class="tools">'+btn('vi','Tiếng Việt','chip '+(saved.vi?'on':''),'aria-pressed="'+saved.vi+'"')+
 (isTeacher()?btn('exit','Exit class','chip navy'):btn('present','<span class="play"></span> Present','chip navy'))+'</div>';
}
function fan(){
 return titles.map((t,i)=>'<a class="swatch" href="'+'#lesson-'+(i+1)+'" style="'+tint(i)+';--rot:'+((i-3.5)*3.4)+'deg;--dip:'+Math.round((i-3.5)**2*0.23)+'em" aria-label="Lesson '+(i+1)+' '+t+(saved.done[i]?', complete':'')+'"><b>'+marked(i)+'</b><strong>'+t+'</strong>'+vi(translations[i])+'</a>').join('');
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
 a('#lesson-'+(i+1),(all?'Review again':started?'Continue lesson '+(i+1):'Start lesson 1')+' <span>→</span>','primary')+
 '<div class="extras">'+a('#practice/0/1','41 questions'+vi('Luyện tập'),'link')+'<b>•</b>'+a('#gallery','Gallery'+vi('Phòng tranh'),'link')+a('#games','4 games'+vi('Trò chơi'),'link')+'</div>'+retryLink()+'</div>';
}
function nav(){
 return '<nav class="strip" aria-label="Lessons">'+titles.map((t,i)=>'<a href="'+chapter(i,isTeacher()?'class':'lesson')+'" aria-label="Lesson '+(i+1)+' '+t+'" title="'+(i+1)+'. '+t+'" style="'+tint(i)+'" '+(i===idx?'aria-current="step"':'')+'>'+(!isTeacher()&&saved.done[i]&&i!==idx?'✓':i+1)+'</a>').join('')+'</nav>';
}
function audioButton(id,label='Listen'){
 return btn('play:'+id,listenIcon+label+(saved.heard[id]?' ✓':''),'chip listen','aria-label="'+label+' in English"');
}
function stop(){hush();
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
function draw(){renderPage();if(!isTeacher()){artDetails();fit()}}
function renderPage(){
 stop();top();
 document.body.className=mode+(isTeacher()&&hiddenBar?' hiddenBar':'');
 if(mode==='gallery')return collectionView();if(isTeacher())return deck();if(mode==='home')return landing();if(mode==='studio')return studio();if(mode==='games')return gameMenu();if(mode==='duel'||mode==='spell')return drill();
 if(mode==='games'||mode==='match'||mode==='order')return games();
 const practice=mode==='practice',end=pos===list.length;
 slide=list[pos];
 if(practice&&slide)idx=slide.lesson;
 const s=slide;
 if(s&&s.kind==='quiz'&&!selection)selection=shuffle(s.options);
 const canNext=mode==='lesson'||!s||s.kind!=='quiz'||correct||tries.length>=2||isTeacher();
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
 const missed=list.findIndex(s=>s.kind==='quiz'&&!saved.passed[s.id]);if(missed>=0)return '<h2>End of the slides</h2><p>Try the questions to collect your color.'+vi('Làm các câu hỏi để nhận màu của em.')+'</p>'+a('#lesson/'+(idx+1)+'/'+(missed+1),'Review questions','chip')+(idx<7?a('#lesson/'+(idx+2)+'/1','Next lesson ›','chip navy'):a('#home','All lessons','chip navy'));const all=count()===8,miss=titles.findIndex((t,i)=>!saved.done[i]);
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
 deckMenu=false;coverChoices=false;deckAnswer=-1;deckReveal=false;deckText=false;
 let [path,p,t]=location.hash.slice(1).split('/');if(/^lesson-[1-8]$/.test(path)){p=path.slice(-1);path='studio'}
 mode=['lesson','class','practice','match','order','games','duel','spell','studio','gallery'].includes(path)?path:'home';
 filter=mode==='practice'&&+p>=0&&+p<=9&&Number.isInteger(+p)?+p:0;
 idx=lessons[+p-1]?+p-1:0;
 if(filter===9&&!saved.retryList.length){saved.retryList=Object.keys(saved.missed)}
 list=mode==='practice'?bank.filter(s=>filter===9?saved.retryList.includes(s.id):!filter||s.lesson+1===filter):lessons[idx];
 if(!list.length){filter=0;list=bank}
 pos=Number.isInteger(+t)&&+t>0&&+t<=list.length?+t-1:0;
 if(mode==='lesson'){saved.last=idx;saved.cursor[idx]=pos;save()}
 if(mode==='match'||mode==='order'){gameRound=0;newRound()}
 if(mode==='studio')loadStudio();if(mode==='spell')resetSpell();if(mode==='duel')resetTeam();resetSlide();draw();window.scrollTo(0,0);
}
function advance(){
 if(!slide||pos>=list.length)return;
 if(slide.kind==='quiz'&&mode==='practice'&&!correct&&tries.length<2)return;
 if(pos+1<list.length)return gotoPos(pos+1);
 if(isTeacher()&&idx<7){location.hash=chapter(idx+1,'class');return}
 if(mode==='lesson'){
 const missing=list.findIndex(s=>s.kind==='quiz'&&!saved.passed[s.id]);
 if(missing>=0){pos=list.length;draw();window.scrollTo(0,0);return}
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
 case 'present':fullscreenOn();hiddenBar=false;location.hash=mode==='studio'?'#class/'+(idx+1)+'/1':mode==='lesson'&&slide?'#class/'+(idx+1)+'/'+(pos+1):'#class/1/1';return;
 case 'exit':if(document.fullscreenElement)document.exitFullscreen();location.hash='#lesson-'+(idx+1);return;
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
 if(e.target.id==='seek')$('#seek + span').textContent=e.target.value+' / '+allSlides.length;
});
document.addEventListener('change',e=>{
 if(e.target.id==='filter'){
 if(e.target.value==='9'){saved.retryList=Object.keys(saved.missed);save()}
 location.hash='#practice/'+e.target.value+'/1';
 }
 
});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('textarea,input,select'))return;
 if(!['lesson','practice'].includes(mode))return;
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
 if(Math.abs(dx)>60&&Math.abs(dy)<55&&!deckMenu){if(isTeacher())deckGo(dx<0?1:-1);else dx<0?advance():back()}
 startTouch=null;
},{passive:true});
const studios=[
 ['Club story','Which idea will you choose for the club wall?','Em sẽ chọn ý tưởng nào cho bức tường của câu lạc bộ?'],
 ['Art words','Learn eight art words and make six opposites.','Học tám từ về mỹ thuật và tạo sáu từ trái nghĩa.'],
 ['Future plans','Did you plan it earlier or decide just now?','Em đã dự định từ trước hay vừa mới quyết định?'],
 ['Our calendar','Make a plan with a friend and agree on a time.','Lên kế hoạch với bạn và hẹn giờ gặp nhau.'],
 ['Island Adventure','How will Max and Ryan get home?','Max và Ryan sẽ về nhà bằng cách nào?'],
 ['Listen & talk','Listen to a gallery guide. Then describe your own painting.','Nghe hướng dẫn viên rồi miêu tả tranh của em.'],
 ['Story writing','Give each speaker a voice and a new line.','Viết lời thoại của mỗi nhân vật trên một dòng riêng.'],
 ['Big review','Revisit the seven lessons and take the final quiz.','Ôn lại bảy bài rồi làm bài kiểm tra cuối.']
];
const ideaNames=['Libby','Ed','Kate'];
const voices=[
 ['Let’s paint animals from different countries!','Mình vẽ động vật ở nhiều nước nhé!'],
 ['How about portraits of famous people?','Hay là vẽ chân dung người nổi tiếng?'],
 ['Why don’t we paint flags or maps?','Sao chúng mình không vẽ cờ hoặc bản đồ nhỉ?']
];
const sentenceOptions=[
 [['My plan','Offer help'],['paint a mural','carry the boxes','clean the brushes']],
 [['We','She','They'],['meet Linh','take the bus','visit the gallery'],['at nine','at noon','at four']]
];
function sentence(n,x,y,z){
 const act=sentenceOptions[n][1][y];
 if(!n)return [[x?'I’ll':'I’m going to',act+'.'],(x?'Mình sẽ giúp ':'Mình dự định ')+['vẽ tranh tường.','mang các hộp.','rửa cọ.'][y]];
 return [[['We’re','She’s','They’re'][x],['meeting Linh','taking the bus','visiting the gallery'][y],sentenceOptions[1][2][z]+' tomorrow.'],['Chúng mình','Bạn ấy','Họ'][x]+' sẽ '+['gặp Linh','đi xe buýt','đến phòng tranh'][y]+' lúc '+['9 giờ','12 giờ trưa','4 giờ'][z]+' ngày mai.'];
}
const traps=[
 ['I’ll to help you.','I’ll help you.','Use the base verb after will.','Sau will dùng động từ nguyên mẫu không có to.'],
 ['She meeting Linh tomorrow.','She’s meeting Linh tomorrow.','Use am, is or are before the -ing form.','Thêm am, is hoặc are trước động từ có đuôi -ing.'],
 ['“Are you OK”? asked Dad.','“Are you OK?” asked Dad.','The question mark belongs inside the quotation marks.','Đặt dấu hỏi trong ngoặc kép.']
];
const sequence=['The cousins row to the island.','They explore the caves.','They find the boat is missing.','Ryan’s brother spots the smoke.'];
const recap=[
 ['A mural covers a wall.','Tranh tường được vẽ trên tường.'],
 ['A portrait shows a person. A landscape shows a place.','Tranh chân dung vẽ người. Tranh phong cảnh vẽ cảnh vật.'],
 ['A plan: I’m going to paint. An offer: I’ll help!','Dự định: Mình định vẽ. Đề nghị: Mình sẽ giúp!'],
 ['We’re meeting Linh at 9:30 tomorrow.','Ngày mai chúng mình gặp Linh lúc 9 giờ 30.'],
 ['The boat floats away. Smoke helps the boys get home.','Thuyền trôi đi. Khói giúp hai bạn được đón về.'],
 ['What can you see in the foreground?','Em nhìn thấy gì ở tiền cảnh?'],
 ['“Are we safe?” asked Harry nervously.','“Chúng ta an toàn chứ?” Harry lo lắng hỏi.']
];
const spellWords=[...art,...island,...pairs.map(([p,n,v,w])=>[n,w,'Opposite of '+p])];

const sets=(kind)=>lessons[idx].filter(s=>s.kind===kind);
const make=(key,text,cls='chip',attrs='')=>'<button type="button" class="'+cls+'" data-do="'+key+'" '+attrs+'>'+text+'</button>';
const heading=(en,v,extra='')=>'<div class="heading"><h2>'+en+vi(v)+'</h2>'+extra+'</div>';
const block=(en,v,body,extra='')=>'<section class="sheet">'+heading(en,v,extra)+body+'</section>';
const aud=(id,text='Listen')=>make('audio:'+id,listenIcon+'<span>'+text+'</span>','chip hear','aria-label="'+text+'"');
saved.responses??={};
let answering=saved.responses,mix=[0,0,0],speaker=0,seq=[],seqPool=[],flips=[],team,spell,activePlay;
function loadStudio(){
 answering=saved.responses;mix=[0,0,0];speaker=0;seq=[];seqPool=shuffle([0,1,2,3]);flips=[];
 if(seqPool.join('')==='0123')seqPool.reverse();
 saved.last=idx;saved.cursor[idx]??=0;save();
}
function amountHeard(){const all=sets('word');return all.filter(s=>saved.heard[s.id]||saved.heard['word'+s.id]).length+' / '+all.length+' heard'}
function hush(){
 if(activePlay){activePlay.classList.remove('playing');activePlay=null}
 document.querySelectorAll('.reading').forEach(x=>x.classList.remove('reading'));
}
function playlist(b,ids){
 const pause=activePlay===b;stop();if(pause)return;
 activePlay=b;b.classList.add('playing');
 const run=()=>{
 const key=ids.shift();if(!key){stop();return}
 const audio=new Audio('data:audio/mpeg;base64,'+tracks[key]);player=audio;
 const panel=document.getElementById('card-'+key.replace(/^word/,''));
 if(panel){panel.classList.add('reading');if(panel.getBoundingClientRect().top>innerHeight-90||panel.getBoundingClientRect().bottom<96)panel.scrollIntoView({block:'center'})}
 audio.onended=()=>{
 if(player!==audio)return;
 saved.heard[key]=1;save();
 if(panel){panel.classList.remove('reading');panel.classList.add('heard')}
 if($('#heard'))$('#heard').textContent=amountHeard();
 run();
 };
 audio.play().catch(()=>{if(audio===player)stop()});
 };run();
}
function reading(){
 const scenes=sets('story');
 if(!scenes.length)return '';
 return block(idx===3?'Saturday plans':'Read & listen',idx===3?'Lịch thứ Bảy':'Đọc và nghe',
 '<div class="scenes '+(scenes.length===4?'four':'')+'">'+scenes.map((s,j)=>
 '<article class="scene '+(saved.heard[s.id]?'heard':'')+'" id="card-'+s.id+'"><div class="sceneTop"><b>'+(j+1)+'</b><h3>'+s.title+'</h3></div><p>'+s.en.replace(/\b(mural|portraits|flags|library|row|smoke|floating|nervously|quotation marks|9:30|10:00)\b/g,'<mark>$1</mark>')+vi(s.vi)+'</p>'+aud(s.id)+'</article>').join('')+'</div>',
 scenes.length>1?make('read','<span class="play"></span> Play all','chip navy'):'');
}
function wordWall(){
 const words=sets('word');
 if(!words.length)return '';
 return block(idx===1?'The art gallery':'Island words',idx===1?'Phòng trưng bày':'Từ vựng trên đảo',
 '<p>Tap a word to hear it. Tap the sentence to hear an example.'+vi('Chạm vào từ để nghe cách đọc. Chạm vào câu để nghe ví dụ.')+'</p><div class="wall">'+
 words.map((s,j)=>'<article id="card-'+s.id+'" class="sample '+(saved.heard[s.id]||saved.heard['word'+s.id]?'heard':'')+'" style="'+tint(j)+'">'+
 make('audio:word'+s.id,'<strong>'+s.title+'</strong>'+listenIcon+vi(s.meaning,true),'wordTop')+
 make('audio:'+s.id,s.en+vi(s.vi),'wordLine')+'</article>').join('')+'</div>',
 '<div class="wallTools"><b id="heard">'+amountHeard()+'</b>'+make('read','Play all')+'</div>');
}
function negatives(){
 return '<div class="flipGrid">'+pairs.map(([p,n,v,w],j)=>make('flip:'+j,'<strong>'+(flips[j]?'<em>'+n.slice(0,2)+'</em>'+p:p)+'</strong>'+vi(flips[j]?w:v,true),'flip '+(flips[j]?'turned':''),'aria-pressed="'+!!flips[j]+'"')).join('')+'</div>';
}
function rules(){
 if(!sets('rule').length)return '';
 return block('Grammar studio','Góc ngữ pháp',sets('rule').map((r,i)=>{
 const j=list.indexOf(r),full=list[j+3];
 return '<article class="ruleSheet"><div><div class="sceneTop"><b>'+(i+1)+'</b><h3>'+r.title+'</h3></div><p>'+r.en+vi(r.vi)+'</p><h4>General structure'+vi('Cấu trúc chung')+'</h4><div class="parts">'+r.formula.split('|').map((t,k)=>'<span class="part p'+k+'">'+t+'</span>').join('')+'</div><div class="demo"><strong>'+full.en+vi(full.vi)+'</strong>'+aud(full.id)+'</div></div><div class="steps">'+r.steps.map(([x,y,why],k)=>'<div><b>'+(k+1)+'</b> '+x+' → <strong>'+y+'</strong>'+vi(why,true)+'</div>').join('')+a('#lesson/'+(idx+1)+'/'+(j+1),'Step by step ›','chip navy')+'</div></article>';
 }).join(''));
}
function warning(i){
 const [wrong,right,en,v]=traps[i];
 return '<div class="tip"><h3>Watch out!'+vi('Chú ý')+'</h3><div><p>✗ <s>'+wrong+'</s></p><p>✓ '+right+'</p></div><span>'+en+vi(v)+'</span></div>';
}
function mixPanel(){
 const n=idx-2,groups=sentenceOptions[n],result=sentence(n,...mix);
 return '<div class="knobs">'+groups.map((g,i)=>'<div>'+g.map((w,j)=>make('mix:'+i+':'+j,w,'chip '+(mix[i]===j?'on':''),'aria-pressed="'+(mix[i]===j)+'"')).join('')+'</div>').join('')+'</div><div class="quote"><div aria-live="polite">'+result[0].map((w,i)=>'<span class="part p'+i+'">'+w+'</span>').join(' ')+vi(result[1])+'</div>'+aud('mix'+n+mix.join(''))+'</div>';
}
function ideas(){
 return '<div class="knobs"><div>'+ideaNames.map((name,i)=>make('speaker:'+i,name,'chip '+(i===speaker?'on':''),'aria-pressed="'+(i===speaker)+'"')).join('')+'</div></div><div class="quote"><p aria-live="polite">“'+voices[speaker][0]+'”'+vi(voices[speaker][1])+'</p>'+aud('idea'+speaker)+'</div>';
}
function arrange(){
 const success=seq.join('')==='0123';
 return '<div class="sorter"><div>'+seqPool.filter(i=>!seq.includes(i)).map(i=>make('sort:'+i,sequence[i])).join('')+'</div><ol>'+seq.map(i=>'<li>'+sequence[i]+'</li>').join('')+'</ol></div><div class="foot"><b role="status">'+(success?'Exactly right!':seq.length===4?'Check the order and try again.':seq.length+' / 4')+'</b>'+make('unsort','Undo','chip',!seq.length?'disabled':'')+make('clearOrder','Start over')+'</div>';
}
function activity(){
 switch(idx){
 case 0:return block('Whose idea?','Ý tưởng của ai?','<p>Pick a friend. Listen to their idea and say it back.'+vi('Chọn một bạn, nghe ý tưởng rồi nói lại.')+'</p><div id="lab">'+ideas()+'</div>');
 case 1:return block('Flip the meaning','Tìm từ trái nghĩa','<p>Say the opposite with <strong>un-</strong> or <strong>im-</strong>. Tap to check.'+vi('Nói từ trái nghĩa với un- hoặc im-. Chạm để kiểm tra.')+'</p><div id="lab">'+negatives()+'</div>',make('readPrefixes','Listen to pairs'));
 case 2:case 3:return warning(idx-2)+block(idx===2?'Plan or offer?':'Make a date',idx===2?'Dự định hay đề nghị?':'Lên lịch hẹn','<p>Choose one from each row. Listen and repeat.'+vi('Chọn một mục ở mỗi hàng. Nghe và nhắc lại.')+'</p><div id="lab">'+mixPanel()+'</div>');
 case 4:return block('What happened first?','Điều gì xảy ra trước?','<p>Tap the events in story order.'+vi('Chọn các sự việc theo thứ tự trong truyện.')+'</p><div id="lab">'+arrange()+'</div>');
 case 5:return block('The gallery guide','Hướng dẫn viên phòng tranh','<div class="passage">'+content(sets('listen')[0]).replace('<h2>The gallery guide</h2>','')+'</div>');
 case 6:return warning(2);
 case 7:return block('Before the quiz','Trước khi làm bài','<div class="recap">'+recap.map(([line,v],j)=>'<a style="'+tint(j)+'" href="#lesson-'+(j+1)+'"><b>'+(j+1)+'</b><span><strong>'+titles[j]+'</strong>'+line+vi(v)+'</span></a>').join('')+'</div>');
 }
}
function promptTask(){
 const s=sets('task')[0];if(!s)return '';
 return block(s.title,s.write?'Luyện viết':'Luyện nói','<p>'+s.en+vi(s.vi)+'</p>'+(s.write?'<textarea id="draft" rows="4" placeholder="Write your dialogue…" aria-label="My dialogue">'+esc(saved.draft)+'</textarea><small>Saved on this device'+vi('Lưu trên thiết bị này')+'</small>':'')+'<details><summary>Show an example</summary><div class="quote"><p>'+s.model+vi(s.meaning)+'</p>'+aud(s.id+'m')+'</div></details>',aud(s.id));
}
function checkMarkup(s,j){
 const r=answering[s.id]??={options:shuffle(s.options),guesses:[]};
 const over=r.good||r.guesses.length>=2;
 return '<div class="qhead"><span>'+(j+1)+'</span><p>'+s.en+vi(s.vi)+'</p>'+aud(s.id)+'</div><div class="choices">'+r.options.map((w,k)=>{
 const hit=over&&w===s.ans,wrong=r.guesses.includes(w);
 return make('check:'+j+':'+k,'<b>'+(hit?'✓':wrong?'×':'ABC'[k])+'</b><span>'+w+'</span>','choice '+(hit?'yes':wrong?'no':''),over||wrong?'disabled':'');
 }).join('')+'</div><div class="feedback '+(r.good?'good':'')+'" aria-live="polite">'+(over?(r.good?'Well done! ':s.ans+' — ')+s.why+vi(s.hint):r.guesses.length?'Try again.'+vi(s.hint,true):'')+'</div>';
}
function tickCount(){return sets('quiz').filter(s=>answering[s.id]?.good||answering[s.id]?.guesses.length>=2).length+' / '+sets('quiz').length+' reviewed'}
function footer(){
 const next=idx===7?titles.findIndex((t,i)=>!saved.done[i]):idx+1;
 return '<div><strong>'+(saved.done[idx]?'✓ Color collected!':'Finish the check to earn a color.')+'</strong>'+vi(saved.done[idx]?'Em đã nhận được màu này!':'Hoàn thành phần luyện tập để nhận màu.')+'</div>'+retryLink()+(next<0?a('#games','Play a game','chip navy'):a('#lesson-'+(next+1),'Next · '+titles[next]+' ›','chip navy'));
}
function checks(){
 return '<section class="sheet" id="check">'+heading(idx===7?'Final quiz':'Quick check','Luyện tập','<span id="ticks">'+tickCount()+'</span>')+
 sets('quiz').map((s,j)=>'<article class="quick" id="q'+j+'">'+checkMarkup(s,j)+'</article>').join('')+
 '<div class="foot">'+make('redo','Practice again')+a('#practice/'+(idx+1)+'/1','One at a time ›','link')+'</div></section><div class="finish" id="result">'+footer()+'</div>';
}
function studio(){
 const [title,en,v]=studios[idx];
 const map=titles.map((t,i)=>'<a style="'+tint(i)+'" href="#lesson-'+(i+1)+'" '+(i===idx?'aria-current="page"':'')+'><b>'+marked(i)+'</b><span>'+t+'</span></a>').join('');
 app.innerHTML='<div class="studioPage" style="'+tint(idx)+'"><nav class="paintMap" aria-label="Lessons">'+map+'</nav>'+
 '<section class="lead"><div class="numberTag">'+(idx+1)+'</div><div class="leadText"><h1>'+title+vi(translations[idx])+'</h1><p>'+en+vi(v)+'</p></div><div class="leadButtons">'+make('jump',idx===7?'Final quiz ↓':'Quick check ↓','chip navy')+a('#lesson/'+(idx+1)+'/'+((saved.cursor[idx]||0)+1),(saved.cursor[idx]&&!saved.done[idx]?'Resume slides ›':'Step by step ›'),'chip')+'</div></section>'+
 reading()+wordWall()+rules()+activity()+promptTask()+checks()+'</div>';
}
function respond(j,k){
 const s=sets('quiz')[j],r=answering[s.id],w=r.options[k];
 if(!r.guesses.length){if(w===s.ans)delete saved.missed[s.id];else saved.missed[s.id]=1}
 if(w===s.ans)r.good=true;else r.guesses.push(w);
 if(r.good||r.guesses.length>=2)saved.passed[s.id]=1;
 if(sets('quiz').every(x=>saved.passed[x.id])){
 saved.done[idx]=1;saved.cursor[idx]=0;$('.paintMap [aria-current] b').textContent='✓';
 }
 save();$('#q'+j).innerHTML=checkMarkup(s,j);$('#ticks').textContent=tickCount();$('#result').innerHTML=footer();
 const feedback=$('#q'+j+' .feedback');feedback.tabIndex=-1;feedback.focus({preventScroll:true});
 if(feedback.getBoundingClientRect().bottom>innerHeight)feedback.scrollIntoView({block:'nearest'});
}
function scrollToCheck(){
 const target=sets('quiz').findIndex(s=>!answering[s.id]?.good&&!(answering[s.id]?.guesses.length>=2));
 $(target<=0?'#check':'#q'+target).scrollIntoView({block:'start'});
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');if(!b)return;
 const [action,x,y]=b.dataset.do.split(':');
 const renderLab=html=>{stop();$('#lab').innerHTML=html;$('#lab [data-do="'+b.dataset.do+'"]')?.focus({preventScroll:true})};
 switch(action){
 case 'jump':return scrollToCheck();
 case 'audio':return playlist(b,[x]);
 case 'read':return playlist(b,sets('word').concat(sets('story')).map(s=>s.id));
 case 'readPrefixes':return playlist(b,sets('prefix').map(s=>s.id));
 case 'mix':mix[x]=+y;return renderLab(mixPanel());
 case 'speaker':speaker=+x;return renderLab(ideas());
 case 'flip':flips[x]=!flips[x];return renderLab(negatives());
 case 'sort':seq.push(+x);return renderLab(arrange());
 case 'unsort':seq.pop();return renderLab(arrange());
 case 'clearOrder':seq=[];return renderLab(arrange());
 case 'check':return respond(+x,+y);
 case 'redo':sets('quiz').forEach((s,j)=>{delete answering[s.id];$('#q'+j).innerHTML=checkMarkup(s,j)});save();$('#ticks').textContent=tickCount();$('#check').scrollIntoView();return;
 default:gameAction(action,x,y);
 }
});
function gameMenu(){
 const data=[
 ['match','Match the pairs','Ghép cặp','Find meanings and opposites.','Ghép nghĩa và từ trái nghĩa.'],
 ['order','Sentence builder','Xếp câu','Put the words in order.','Sắp xếp từ thành câu.'],
 ['spell','Spell it!','Đánh vần','Type the word that fits each clue.','Gõ từ phù hợp với gợi ý.'],
 ['duel','Color cup','Cúp sắc màu','Take turns in 2 to 4 teams.','Chia thành 2 đến 4 đội và lần lượt trả lời.']];
 app.innerHTML='<div class="workspace"><section class="canvas"><div class="inside"><h2>Studio games'+vi('Trò chơi')+'</h2><div class="gamesGrid">'+data.map(([hash,en,v,line,trans],i)=>'<a href="#'+hash+'" style="'+tint([0,2,4,6][i])+'">'+en+vi(v)+'<span>'+line+'</span>'+vi(trans)+'</a>').join('')+'</div>'+a('#practice/0/1','All 41 questions ›','link')+'</div></section></div>';
}
function resetTeam(){team={size:2,scope:0,points:[0,0,0,0],round:0,deck:[],selected:-1}}
function resetSpell(){spell={deck:shuffle(spellWords).slice(0,8),i:0,attempt:0,ok:false,score:0,text:''}}
function drill(){
 const host=(name,body)=>{app.innerHTML='<div class="workspace" style="'+tint(mode==='spell'?4:6)+'"><section class="canvas"><div class="cap">'+a('#games','‹ Games')+'<h1>'+name+'</h1></div><div class="inside">'+body+'</div></section></div>'};
 if(mode==='spell'){
 const {deck,i,attempt,ok,score}=spell;
 if(i===deck.length)return host('Spell it!','<h2>'+score+' / 8</h2><p>Words spelled correctly'+vi('Số từ viết đúng')+'</p>'+make('newSpell','Play again','primary'));
 const [word,v,line]=deck[i],over=ok||attempt>=2;
 host('Spell it!','<b>Word '+(i+1)+' of 8</b><h2 lang="vi">'+v+'</h2><p>'+line.replace(new RegExp('\\b'+word+'\\b','i'),'___')+'</p><form class="spellForm"><input id="spelling" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="40" required aria-label="Your answer" placeholder="Type here…" value="'+esc(spell.text).replaceAll('"','&quot;')+'" '+(over?'disabled':'')+'>'+(over?'':'<button class="chip navy">Check</button>')+'</form><p class="feedback '+(ok?'good':'')+'" role="status">'+(over?(ok?'Correct! ':'Answer: ')+word:attempt?'Try again. It starts with “'+word[0]+'”.'+vi('Thử lại nhé. Chữ đầu là '+word[0]+'.'):'')+'</p>'+(over?make('nextSpell',i===7?'Results':'Next ›','chip navy'):''));
 return;
 }
 const {deck,points,round,size,selected,scope}=team,names=['Red','Blue','Green','Purple'],active=round%size;
 if(!deck.length)return host('Color cup','<h2>How many teams?</h2>'+vi('Có bao nhiêu đội?')+'<div class="tokens">'+[2,3,4].map(n=>make('size:'+n,n+' teams','chip '+(size===n?'on':''))).join('')+'</div><label class="select">Quiz <select id="scope">'+['All lessons',...titles].map((t,j)=>'<option value="'+j+'" '+(scope===j?'selected':'')+'>'+t+'</option>').join('')+'</select></label><p>Three turns each. One point for each correct answer.'+vi('Mỗi đội có ba lượt. Mỗi câu đúng được một điểm.')+'</p>'+make('startTeam','Start','primary'));
 const scores='<div class="scores">'+names.slice(0,size).map((t,i)=>'<div style="'+tint([0,5,4,6][i])+'" class="'+(i===active&&round<deck.length?'turn':'')+'">'+t+'<b>'+points[i]+'</b></div>').join('')+'</div>';
 if(round>=deck.length){
 const wins=names.slice(0,size).filter((n,i)=>points[i]===Math.max(...points));
 return host('Color cup',scores+'<h2>'+(wins.length===1?wins[0]+' wins!':'Tie! '+wins.join(' & '))+'</h2>'+make('newTeam','Play again','primary'));
 }
 const s=deck[round];
 host('Color cup',scores+'<strong>'+names[active]+'’s turn · '+(round+1)+' / '+deck.length+'</strong>'+(s.en.includes('our plan')?'<p>'+lessons[3][0].en+vi(lessons[3][0].vi)+'</p>':'')+(s.en.includes('guide')?aud(lessons[5].find(z=>z.kind==='listen').id,'Play passage'):'')+'<p>'+s.en+vi(s.vi)+'</p><div class="choices">'+s.options.map((w,j)=>make('teamAnswer:'+j,'<b>'+'ABC'[j]+'</b><span>'+w+'</span>','choice '+(selected<0?'':w===s.ans?'yes':selected===j?'no':''),selected<0?'':'disabled')).join('')+'</div>'+(selected<0?'':'<div role="status">'+(s.options[selected]===s.ans?'One point! ':'')+s.why+vi(s.hint)+'</div>'+make('nextTeam',round===deck.length-1?'Results':'Next team ›','chip navy')));
}
document.addEventListener('submit',e=>{
 if(!e.target.matches('.spellForm'))return;
 e.preventDefault();
 if(spell.ok||spell.attempt>=2)return;
 spell.text=$('#spelling').value.trim();if(!spell.text)return;
 spell.ok=spell.text.toLowerCase().replace(/\s+/g,' ')===spell.deck[spell.i][0];
 if(spell.ok)spell.score++;spell.attempt++;draw();if(!spell.ok&&spell.attempt<2)$('#spelling').select();
});
document.addEventListener('change',e=>{if(e.target.id==='scope')team.scope=+e.target.value});
function gameAction(key,x){
 switch(key){
 case 'newSpell':resetSpell();break;
 case 'nextSpell':spell.i++;spell.ok=false;spell.attempt=0;spell.text='';break;
 case 'newTeam':resetTeam();break;
 case 'size':team.size=+x;break;
 case 'startTeam':{
 const pool=bank.filter(s=>!team.scope||s.lesson+1===team.scope);
 let drawPile=[];
 for(let turn=0;turn<team.size*3;turn++){
 if(!drawPile.length){drawPile=shuffle(pool);if(drawPile.at(-1)?.id===team.deck.at(-1)?.id)drawPile.reverse()}
 const q=drawPile.pop();team.deck.push({...q,options:shuffle(q.options)});
 }break;
 }
 case 'teamAnswer':{
 if(team.selected>=0)return;
 team.selected=+x;const s=team.deck[team.round];
 if(s.options[x]===s.ans)team.points[team.round%team.size]++;
 break;
 }
 case 'nextTeam':team.round++;team.selected=-1;break;
 default:return;
 }
 draw();
}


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
 if($('.recap'))$('.recap').insertAdjacentHTML('afterend','<div class="foot">'+a('#gallery','Our art gallery'+vi('Phòng tranh của lớp'),'chip navy')+'</div>');if($('.passage'))$('.passage').insertAdjacentHTML('afterbegin',artImage(8,'passArt','A landscape painting'));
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


window.addEventListener('hashchange',route);
route();
