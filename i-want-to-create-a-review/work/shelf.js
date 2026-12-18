const byID=new Map(allUnits.map(x=>[x.id,x]));
const mapLink='<a class="teacher" href="Theme-Map.html" lang="vi">Bản đồ chủ đề</a>';
let sample,game;
const mix=arr=>{const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function unitLink(b,i){
 const r=byID.get(b.mark+'-'+i);
 const label='<b>Unit '+i+'</b>';
 const topic='<strong>'+r.title+'</strong>';
 if(!r.name)return '<div class="tile empty" aria-disabled="true">'+label+topic+'</div>';
 return '<a class="tile '+(r.art?'ready':'')+'" href="'+(r.art?'Book-6-Unit-1.html':'#'+b.id+'/unit-'+i)+'" style="--hue:'+r.color+'"><div><img alt="" src="'+r.pic+'">'+label+(r.art?'<span>Full review</span>':'')+'</div>'+topic+'<small>'+(r.art?'Art studio':r.name)+'</small></a>';
}
function render(initial=false){
 const [slug,part]=location.hash.slice(1).split('/');
 const book=books.find(x=>x.id===slug);
 sample=book&&byID.get(book.mark+'-'+(/^unit-([1-9]\d*)$/.exec(part)||[])[1]);
 if(sample?.art){location.replace('Book-6-Unit-1.html');return}
 let title='Review time!';
 if(!book){
  main.innerHTML='<div class="intro">'+heading(title)+'<p>Choose your book</p></div><nav class="shelf" aria-label="Books">'+books.map(cover).join('')+'</nav><footer>'+mapLink+'</footer>';
 }else if(!sample?.name){
  title=book.name;
  main.innerHTML='<div class="listing" style="'+theme(book)+'"><div class="listHeader"><a class="pill" href="#home">'+arrow+' All books</a><h1 tabindex="-1">'+book.name+'</h1>'+mapLink+'</div><p>Choose a unit</p><nav class="tiles" aria-label="Units">'+Array.from({length:book.units},(_,i)=>unitLink(book,i+1)).join('')+'</nav></div>';
 }else{
  title=sample.title;
  main.innerHTML='<section class="sampler" style="--hue:'+sample.color+'"><div class="return"><a href="#'+book.id+'" class="pill">'+arrow+' '+book.name+'</a><span>Unit '+sample.u+' · Mini review</span></div><div class="trial"><div class="artPanel"><img src="'+sample.pic+'" alt="'+(sample.id==='1-5'?'A puppy and a red ball below a yellow bench.':sample.name)+'"><div><h1 tabindex="-1">'+sample.name+'</h1><p>'+sample.title+'</p></div></div><div id="exercise"></div></div></section>';
  restart();
 }
 document.title=title+' | Family & Friends';
 if(!initial)main.querySelector('h1').focus({preventScroll:true});
 window.scrollTo(0,0);
}
function restart(){
 const words=sample.line.split(' ');
 let loose=mix(words);
 if(loose.join(' ')===sample.line)loose.reverse();
 game={step:1,choices:mix(sample.answers),wrong:[],picked:[],loose};
 update();
}
function button(action,txt,off=false,style=''){
 return '<button class="opt '+style+'" data-play="'+action+'" '+(off?'disabled':'')+'>'+txt+'</button>';
}
function update(){
 const r=sample,g=game,done=g.step===3;
 let html='<div class="miniSteps"><span class="dot filled">1</span><span class="line"></span><span class="dot '+(g.step>1?'filled':'')+'">2</span></div>';
 if(g.step===1){
  const open=g.correct||g.wrong.length>=2;
  html+='<h2>'+r.mission+'</h2><p class="challenge">'+r.ask+'</p><div class="answers">'+g.choices.map((t,j)=>{
   const good=open&&t===r.answers[0],bad=g.wrong.includes(j);
   return button('choose-'+j,(good?'✓ ':bad?'× ':'')+t,open||bad,good?'success':bad?'bad':'')
  }).join('')+'</div><div role="status" class="hint">'+(g.correct?'Well done!':open?'Answer · '+r.answers[0]:g.wrong.length?'Try again!':'')+'</div>';
  if(open)html+=button('next','Next ›',false,'primary');
 }else if(!done){
  const full=g.picked.length===g.loose.length;
  html+='<h2>Build a sentence</h2><p lang="vi">'+r.meaning+'</p><div class="sentence" aria-live="polite">'+(g.picked.map(i=>g.loose[i]).join(' ')||'…')+'</div><div class="wordBank">'+g.loose.map((word,i)=>button('word-'+i,word,g.picked.includes(i))).join('')+'</div><p class="hint" role="status">'+(g.example?r.line:full?'Try again!':g.picked.length?'':'Tap the words in order.')+'</p><div class="wordBank">'+button('undo','Undo',!g.picked.length)+button('clear','Clear',!g.picked.length)+button('hint','Show answer')+'</div>';
 }else{
  const next=allUnits.find(x=>x.name&&x.b===r.b&&x.u>r.u);
  html+='<h2>'+(r.win||'Great job!')+'</h2><div class="sentence solved">'+r.line+'</div><p lang="vi">'+r.meaning+'</p>'+(r.speak?'<aside class="oral"><h3>Your turn</h3><p>'+r.speak+'</p><details><summary lang="vi">Gợi ý tiếng Việt</summary><p lang="vi">'+r.vi+'</p></details></aside>':'')+'<div class="wordBank">'+button('again','Play again')+'<a class="opt primary" href="#book-'+r.b+(next?'/unit-'+next.u:'')+'">'+(next?'Unit '+next.u+' ›':'All units')+'</a></div>';
 }
 document.getElementById('exercise').innerHTML=html;
}
main.addEventListener('click',e=>{
 const el=e.target.closest('[data-play]');if(!el||!sample)return;
 const [key,i]=el.dataset.play.split('-'),g=game;
 if(key==='again')return restart();
 if(key==='choose'){if(g.choices[i]===sample.answers[0])g.correct=true;else g.wrong.push(+i)}
 if(key==='next')g.step=2;
 if(key==='word')g.picked.push(+i);
 if(key==='undo')g.picked.pop();
 if(key==='clear')g.picked=[];
 if(key==='hint')g.example=true;
 if(g.picked.map(k=>g.loose[k]).join(' ')===sample.line)g.step=3;
 update();
 if(key==='next'||key==='again'||g.step===3){const ex=document.querySelector('#exercise');if(ex.getBoundingClientRect().top<0)ex.scrollIntoView({block:'start'})}
 if(e.detail===0)document.querySelector('#exercise button:not(:disabled)')?.focus({preventScroll:true});
});
