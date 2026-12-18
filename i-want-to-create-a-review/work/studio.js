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

