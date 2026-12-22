(()=>{
const K=window.PeaKit,U=K.data,{esc,nice,store}=K,$=s=>document.querySelector(s),VIEWS=[...K.lessons.map(l=>'lesson-'+l.id),'review','bank','games'],vi=t=>t?' <span lang="vi">'+esc(t)+'</span>':''
let current=VIEWS[0],pick=[0,0],filter='all',pos=0,practice=0,race=0
const qs=K.questions(),mix=qs.filter(q=>q.lesson==='mix'),go=(v,t)=>`<button data-go="${v}">${t}</button>`,listen=(en,v='')=>`<button class="listen" data-say="${esc(en)}">${esc(en)}${vi(v)}</button>`
function renderLanding(){return `<img class="landing-pic" src="${U.hero.image}" alt="${U.hero.alt}"><div class="landing-text"><div class="edition"><i class="check"></i> Family and Friends 6 <strong>Unit 2</strong></div><h1>Sports<br>adventures!</h1><p>${U.hero.line}${vi(U.hero.lineVi)}</p><button class="go" data-go="lesson-1">Start the race <i>➜</i></button></div>`}
function question(q){
 const p=K.prepare(q)
 return `<div class="q" data-q="${q.id}">${q.image?`<img src="${q.image}" alt="Question picture">`:''}<div>${K.passage(q.lesson,'')}${q.passage?`<blockquote>${esc(q.passage)}</blockquote>`:''}<h4>${esc(q.prompt)}</h4>${p.choices?'<div class="answers">'+p.choices.map(c=>`<button data-answer="${esc(c)}">${esc(c)}</button>`).join('')+'</div>':p.tiles?`<div class="built"></div><div class="tiles">${p.tiles.map((t,i)=>`<button data-tile="${i}">${esc(t)}</button>`).join('')}</div><button class="primary" data-submit>Check${vi('Kiểm tra')}</button>`:`<input data-type type="text" autocomplete="off" aria-label="Your answer" placeholder="Type here"><button data-submit class="primary">Check${vi('Kiểm tra')}</button>`}<div class="feedback" aria-live="polite"></div></div></div>`
}
function contest(type,list,i){
 return `<div class="contest" data-kind="${type}"><div class="counter">${type==='race'?'⚑':'Question'} ${i+1} / ${list.length}<progress value="${i+1}" max="${list.length}"></progress>${type!=='race'?`<button aria-label="Previous" data-offset="-1" ${i?'':'disabled'}>←</button><button aria-label="Next" data-offset="1" ${i+1===list.length?'disabled':''}>→</button>`:''}</div>${question(list[i])}</div>`
}
const list=()=>filter==='all'?qs:qs.filter(q=>q.lesson===filter)
const exercises=()=>qs.filter(q=>q.lesson===current.slice(7))
const flagCount=()=>store.ticked('flags').size
function finish(){
const flags=store.ticked('flags')
return `<div id="finish"><h3>Finish line · ${flags.size}/8 ${vi('Đích đến')}</h3><div class="flags">${U.collect.items.map((w,i)=>`<figure class="${flags.has(String(i))?'won':''}"><img src="${w.image}" alt="${w.word}"><figcaption>${i+1}</figcaption></figure>`).join('')}</div>${flags.size===8?`<h3>All eight flags! ${vi('Em đã giành đủ 8 lá cờ!')}</h3><button data-reset>Race again ${vi('Chơi lại')}</button>`:contest('race',mix,mix.findIndex((q,i)=>!flags.has(String(i))))}</div>`}
function renderBank(){return `<section data-pea="bank"><h2>Question bank${vi('Ngân hàng câu hỏi')}</h2><select id="filter" aria-label="Lesson">${['all',...K.lessons.map(x=>x.id),'mix'].map(i=>`<option value="${i}" ${filter===i?'selected':''}>${i==='all'?'All lessons · 72':i==='mix'?'Mixed · 8':'Lesson '+i+' · '+K.lesson(i).title}</option>`).join('')}</select><div id="quiz">${contest('bank',list(),pos)}</div></section>`}
function builder(L){
 const B=L.builder,r=K.row(B,pick)
 return `<section id="builder"><h3>Build a question${vi('Ghép câu hỏi rồi chọn câu trả lời')}</h3>${B.pickers.map((p,i)=>`<div class="tiles">${p.options.map((o,j)=>`<button data-pick="${i}" data-option="${j}" aria-pressed="${pick[i]===j}">${o.label}</button>`).join('')}</div>`).join('')}<div class="play"><img src="${r.image}" alt=""><div>${[r.q,r.a].map((s,i)=>`<button class="model" data-say="${esc(K.sentence(s))}">${line(s)}${vi(i?r.aVi:r.qVi)}</button>`).join('')}</div></div><small>${B.legend.map(([k,w])=>`<span class="blk b-${k}">${w}</span>`).join(' ')}</small></section>`}
function storyBlock(st){return `<section data-pea="story"><h3>${st.title}${vi(st.titleVi)}</h3><div class="strip">${st.panels.map((p,i)=>`<figure><img src="${p.image}" alt="${esc(p.alt)}"><figcaption>${p.lines.map(([who,en,v])=>`<b>${who}</b>${listen(en,v)}`).join('')}</figcaption></figure>`).join('')}</div></section>`}
function vocab(words){
return `<section data-pea="vocab"><h3>Listen & say${vi('Chạm vào tranh để nghe và đọc theo')}</h3><div class="words">${words.map(w=>`<article><button class="word" data-word="${esc(w.word)}" data-say="${esc(w.word)}"><img src="${w.image}" alt=""><strong>${esc(w.word)}</strong>${vi(w.vi)}<i>${store.ticked('heard').has(w.word)?'✓':'▶'}</i></button><details><summary>Example${vi('Ví dụ')}</summary>${listen(w.model,w.modelVi)}</details></article>`).join('')}</div></section>`}
function special(L){
 if(L.reading)return `<h3>William Trubridge${vi('Bài đọc tóm tắt')}</h3><audio controls preload="none" src="assets/audio/read.mp3"></audio><div class="reading">${L.reading.map(([en,v],i)=>`<article><img src="${L.words[i].image}" alt="">${listen(en,v)}</article>`).join('')}</div>`
 if(L.audio){const jon=L.id==='6',fields=jon?['Country|Australia|Italy|Canada','Gym visits a week|four|two|five','Next competition|Caribbean|New Zealand|U.K.']:['On the grass|soccer|skiing|climbing','In the snow|skiing|baseball|caving','Near a rink|ice skate|jump|run']
 return `<h3>${jon?'Jon Parks':'Sports chant'}${vi(jon?'Nghe và điền hồ sơ':'Nghe và chọn môn thể thao')}</h3><p>Listen and choose. ${vi('Bài nghe tự soạn theo sách, giọng đọc tổng hợp.')}</p><audio controls preload="none" src="assets/audio/listen${L.id}.mp3"></audio><div class="fields">${fields.map(t=>{let [label,ans,...rest]=t.split('|');return `<label>${label}<select data-correct="${ans}"><option value="">…</option>${K.shuffle([ans,...rest]).map(x=>'<option>'+x+'</option>').join('')}</select><output aria-live="polite"></output></label>`}).join('')}</div><details><summary>Read along ${vi('Xem lời đọc')}</summary><p>${L.audio[0]}${vi(L.audio[1])}</p></details>`}
 if(L.id==='7')return `<h3>Plan your brochure${vi('Chọn một nhánh để viết thành câu')}</h3><div class="plan"><img src="${L.stop}" alt="Caving">${['What is caving?|Caving involves exploring caves.','How to start|You can join a club.','Equipment|A helmet with a light is useful.','Safety|Megan says to go with a group.'].map((x,i)=>{let [t,m]=x.split('|');return `<details><summary>${t}</summary><textarea aria-label="${t}" data-note="${i}" placeholder="Write a sentence…">${esc(store.get('note'+i,''))}</textarea>${listen(m)}</details>`}).join('')}</div><button data-preview>Read my brochure${vi('Xem tờ giới thiệu của em')}</button><div id="brochure"></div>`
 return ''
}
function renderLesson(L){
 let qsL=qs.filter(q=>q.lesson===L.id)
 return `<section data-pea="lesson"><div class="mast"><div class="bib">0${L.id}</div><div><small>Lesson ${L.id} · p. ${Number(L.id)+17}</small><h2>${L.title}${vi(L.titleVi)}</h2></div><i class="check"></i></div><p>${L.sub}${vi(L.subVi)}</p>
 ${L.story?storyBlock(L.story):''}${['5','8'].includes(L.id)?special(L):''}${vocab(L.words)}${['6','7'].includes(L.id)?special(L):''}
 <section data-pea="grammar"><h3>${L.grammar.kind==='talk'?'Useful language':'Step by step'}${vi(L.grammar.kind==='talk'?'Mẫu câu':'Từng bước một')}</h3><div class="steps">${L.grammar.steps.map((s,i)=>`<article><img src="${s.image}" alt=""><div><h4>${i+1}. ${s.title}${vi(s.titleVi)}</h4><strong>General structure${vi('Cấu trúc chung')}</strong>${formula(s.formula)}${arrows(s.arrows)}<p>${s.en}${vi(s.vi)}</p>${listen(...s.examples[0])}<button class="primary" data-slides="${L.id}" data-step="${i+1}">Step by step ▶${vi('Xem từng bước')}</button></div></article>`).join('')}</div></section>
 ${L.builder?builder(L):''}<aside><s>${L.oops.wrong}</s> <b>✓ ${L.oops.right}</b>${vi(L.oops.tipVi)}</aside>
 <section data-pea="practice"><h3>Your turn${vi('Đến lượt em')}</h3><div id="quiz">${contest('practice',qsL,practice)}</div></section>
 <div class="next">${go(+L.id<8?'lesson-'+(+L.id+1):'review',+L.id<8?'Lesson '+(+L.id+1)+' ➜':'Finish line ➜')}</div></section>`
}
function render(view){
 if(view==='landing')return renderLanding()
 if(view==='bank')return renderBank()
 if(view==='games')return `<section data-pea="games"><h2>Games${vi('Trò chơi')}</h2><div id="gamesHost"></div></section>`
 if(view==='review')return `<section data-pea="review"><h2>Big review${vi('Ôn tập cả bài')}</h2>${finish()}<details><summary>Word cards${vi('Thẻ từ')}</summary>${vocab(K.words())}</details><details><summary>Patterns${vi('Ôn mẫu câu')}</summary>${U.final.summary.map(s=>listen(s.reply,s.replyVi)).join('')}</details><details><summary>Story${vi('Đọc lại truyện')}</summary>${storyBlock(U.lessons[0].story)}</details></section>`
 return renderLesson(K.lesson(view.slice(7)))
}
function show(view,{scroll=true}={}){
 K.quiet();current=VIEWS.includes(view)?view:VIEWS[0];pick=[0,0];practice=0
 $('#page').innerHTML=render(current)
 $('#nav').innerHTML=VIEWS.map((v,i)=>`<button data-go="${v}" ${v===current?'aria-current="page"':''} title="${i<8?K.lessons[i].title:v}">${i<8?i+1:['Review','Questions','Games'][i-8]}</button>`).join('')
 if(current==='games')K.games.mount($('#gamesHost'),{colors:{deep:'#082044',accent:'#ffca31',cool:'#123dc4',display:'Barlow Condensed',read:'Be Vietnam Pro'}})
 if(scroll){$('#page').focus({preventScroll:true});$('#nav').scrollIntoView()}
}

  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n">${k + 1}</span> <span class="a-from">${esc(nice(a))}</span> <span aria-label="becomes">→</span> <b>${esc(nice(b))}</b> <span lang="vi">${esc(why || "")}</span></li>`).join("")}</ol>` : "");
  /* the general structure as chips: " + " splits slots, " → " joins question → answer. Fixed words are solid
     chips coloured by role; slot words (action, place, the + job) are hollow, so the child sees what to fill in. */
  const SLOT = /^(thing|action|place|place word|job|name|number|feeling|price|time|noun|verb|adjective|person|animal|food|toy|room|colou?r|weather|day|sport|clothes|word)s?$/i; /* add this unit's slot words */
  const ROLE = [[/^(what|where|who|whose|how|how many|how much|which|when|why)\b/i, "ask"], [/^(is|are|am|was|were|can|can’t|do|does|don’t|doesn’t|has|have)$/i, "be"], [/^(i|you|he|she|it|we|they|i’m|it’s|they’re|he’s|she’s)$/i, "who"]];
  const formula = (src) => (src ? `<p class="formula">${String(src).split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-label="answer">→</span>'
    : part.split(/\s+\+\s+/).map((c) => {
      const t = nice(c.trim()), bare = t.replace(/[?.!,]+$/, ""), alts = bare.split(/\s*\/\s*/); /* "can / can’t" is one be chip */
      const r = (ROLE.find(([re]) => alts.every((x) => re.test(x))) || [0, ""])[1];
      return `<span class="chip${SLOT.test(bare) ? " slot" : ""}${r ? ` r-${r}` : ""}">${esc(t)}</span>`; }).join('<span class="plus">+</span>'))).join("")}</p>` : "");

  const line = (src, sl = {}) => `<p class="sl-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? esc(b.mark)
    : `<span class="blk b-${b.parts[0].role}${b.old ? " old" : ""}${b.hot ? " hot" : ""}">${b.parts.map((p) => esc(nice(p.text))).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []);
    return `<div class="sl"><button type="button" data-deck="close" aria-label="Close">×</button>
      ${pics.map((p) => `<img src="${p}" alt="">`).join("")}
      ${sl.top ? `<p>${esc(nice(sl.top))}</p>` : ""}
      ${sl.pair ? `<p class="sl-line">${esc(nice(sl.pair[0]))} = ${esc(nice(sl.pair[1]))}</p>` : ""}
      ${sl.bad ? `<p><s>${esc(nice(sl.bad))}</s></p>` : ""}
      ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
      ${sl.hot ? `<p><b>${esc(nice(sl.piece))}</b> = ${vi(sl.means)}</p>` : ""}
      ${sl.ask ? `${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi)}` : `<button type="button" data-deck="reveal">Show the answer${vi("Xem đáp án")}</button>`}` : ""}
      ${!sl.hot ? vi(sl.vi) : ""}
      <p class="sl-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back</button><button type="button" data-deck="say">Listen</button><span>${v.at + 1} / ${v.total}</span><button type="button" data-deck="next">${v.last ? "Done" : "Next"}</button></p></div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide });


function update(delta){
 let bank=current==='bank',items=bank?list():exercises(),i=(bank?pos:practice)+delta
 if(i<0||i>=items.length)i=0
 if(bank)pos=i;else practice=i
 $('#quiz').innerHTML=contest(bank?'bank':'practice',items,i)
}
function judge(el){
 let box=el.closest('[data-q]'),q=qs.find(x=>x.id===box.dataset.q),fb=box.querySelector('.feedback'),race=box.closest('[data-kind]').dataset.kind==='race'
 if(box.dataset.done)return
 let given=el.dataset.answer??box.querySelector('input')?.value??Array.from(box.querySelectorAll('.built button')).map(x=>x.textContent).join(' ')
 if(!given.trim()){fb.textContent='Try an answer first. · Em hãy trả lời trước nhé.';return}
 let ok=K.judge(q,given),tries=Number(box.dataset.tries||0)+1
 box.dataset.tries=tries
 if(el.hasAttribute('data-answer')){el.dataset.state=ok?'right':'wrong';el.disabled=true}
 if(!ok&&tries<2){fb.innerHTML='✗ '+esc(q.hint)+vi('Thử lại nhé!');return}
 box.dataset.done='1'
 box.querySelectorAll('input,button').forEach(t=>{t.disabled=true;if(K.judge(q,t.dataset.answer))t.dataset.state='right'})
 K.say(K.spoken(q))
 if(ok){store.tick('done',q.id);if(race)store.tick('flags',mix.indexOf(q))}
 let last=current==='bank'?pos===list().length-1:practice===7
 fb.innerHTML=(ok?'✓ '+(race?'Flag won! ⚑ '+flagCount()+'/8':'Well done!'):'✗ '+esc(q.answer))+' '+(race?`<button class="primary" data-flag>${ok?'Continue ➜':'Try again'}</button>`:`<button class="primary" data-offset="${last?-7:1}">${last?'Again ↻':'Next ➜'}</button>`)
}
document.addEventListener('click',e=>{
 let el=e.target.closest('button');if(!el)return
 let d=el.dataset
 if(d.go){show(d.go);if(typeof history!=='undefined')history.replaceState(null,'','#'+d.go)}
 if(d.slides)deck.open(d.slides,{step:d.step,from:el})
 if(d.word){store.tick('heard',d.word);el.querySelector('i').textContent='✓'}
 if(d.pick!=null){pick[+d.pick]=+d.option;$('#builder').outerHTML=builder(K.lesson(current.slice(7)))}
 if(d.offset)update(d.offset==='-7'&&current==='bank'?-pos:+d.offset)
 if(d.tile!=null){const box=el.closest('.q');box.querySelector(el.parentNode.classList.contains('built')?'.tiles':'.built').appendChild(el)}
 if(d.submit!=null||d.answer!=null)judge(el)
 if(d.reset!=null)store.set('flags',[])
 if(d.flag!=null||d.reset!=null)$('#finish').outerHTML=finish()
 if(d.preview!=null){let paras=[...document.querySelectorAll('[data-note]')].map(e=>e.value.trim()).filter(Boolean);$('#brochure').innerHTML=paras.length?'<h3>Caving</h3>'+paras.map(x=>listen(x)).join(''):'Write a sentence first. · Hãy viết một câu trước nhé.'}
})
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches?.('[data-type]'))judge(e.target.closest('.q').querySelector('[data-submit]'))})
document.addEventListener('change',e=>{const t=e.target;if(t.id==='filter'){filter=t.value;pos=0;update(0)}if(t.dataset.correct)t.nextElementSibling.textContent=!t.value?'':t.value===t.dataset.correct?'✓ Correct':'✗ Try again'})
document.addEventListener('input',e=>{if(e.target.dataset.note!=null)store.set('note'+e.target.dataset.note,e.target.value)})
const setVi=on=>{document.body.classList.toggle('no-vi',!on);$('#viToggle').setAttribute('aria-pressed',String(on));store.set('vi',on)}
$('#viToggle').addEventListener('click',()=>setVi(!store.get('vi',true)))
setVi(store.get('vi',true))
K.wireSpeech(document)
$('#landing').innerHTML=renderLanding()
let first=typeof location==='undefined'?'':(location.hash||'').slice(1)
show(first,{scroll:VIEWS.includes(first)})
window.PeaPage={views:()=>['landing',...VIEWS],render,question,show,deck}
})()
