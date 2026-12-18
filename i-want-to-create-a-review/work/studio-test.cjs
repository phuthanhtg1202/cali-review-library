const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),assert=require('node:assert/strict');
const [lessons,bank,spellWords]=eval(fs.readFileSync('lesson.js','utf8')+'\n'+fs.readFileSync('studio-data.js','utf8')+';[lessons,bank,spellWords]');
(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true});try{
 const p=await b.newPage({offline:true,viewport:{width:1366,height:768}});
 const errors=[];p.on('pageerror',err=>{console.log(err.message);errors.push(err.message)});p.setDefaultTimeout(5000);
 const root=pathToFileURL(path.resolve('D:/cali-review/Book-6-Unit-1.html')).href;
 const see=async(hash)=>{await p.goto(root+'#'+hash);await p.waitForFunction(h=>document.body.classList.contains(h.startsWith('lesson-')?'studio':h),hash)};
 await p.goto(root);await p.locator('.poster .primary').click();await p.waitForSelector('.studioPage');
 const counter=await p.evaluate(async lessons=>{
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const test=(pred,n)=>{if(!pred)throw Error(n+location.hash)};
 const follow=async a=>{if(a.hash===location.hash)return;await new Promise(resolve=>{addEventListener('hashchange',resolve,{once:true});a.click()})};
 let checked=0;
 for(let i=0;i<8;i++){
 if(i)await follow(all('.paintMap a')[i]);
 const qs=lessons[i].filter(s=>s.kind==='quiz');
 test(qs.length===all('.quick').length,'question count');
 if(i===0){$('[data-do="speaker:2"]').click();test($('.quote').textContent.includes('flags'),'character change')}
 if(i===1){all('.flip').forEach((n,j)=>all('.flip')[j].click());test(all('.turned').length===6,'flip')}
 if(i===2||i===3){for(const g of [0,1,...(i===3?[2]:[])])$('[data-do="mix:'+g+':1"]').click();test($('.quote').textContent.includes(i===3?'noon':'carry'),'mix')}
 if(i===4){for(let j=0;j<4;j++)$('[data-do="sort:'+j+'"]').click();test($('.sorter+.foot').innerText.includes('Exactly'),'sequence')}
 if(i===6){$('#draft').value='“Hi,” said Tom.';$('#draft').dispatchEvent(new Event('input',{bubbles:true}))}
 qs.forEach((s,j)=>{
 const pick=()=>all('#q'+j+' .choice:not(:disabled)');
 if(!j){pick().find(n=>n.lastChild.textContent!==s.ans).click();test($('#q'+j+' .feedback [lang]'),'hint')}
 pick().find(n=>n.lastChild.textContent===s.ans).click();test($('#q'+j+' .yes'),'answer');checked++;
 });
 test($('#result').textContent.includes('collected'),'finish');test($('.paintMap [aria-current] b').textContent==='✓','map');
 }
 return checked
 },lessons);
 console.log('Interactive activities and correct answers',counter);
 await see('lesson-2');await p.locator('.wordTop').first().click();await p.waitForFunction(()=>document.querySelector('#heard').innerText.startsWith('1'));await p.reload();await p.waitForSelector('.heard');
 await see('lesson-7');assert.equal(await p.locator('#draft').inputValue(),'“Hi,” said Tom.');
 await p.locator('[data-act="present"]').click();await p.waitForSelector('.class');assert.match(p.url(),/class\/7\/1/);
 await p.locator('[data-act=exit]').click();await p.waitForSelector('.studio');
 await see('spell');await p.waitForSelector('#spelling');
 for(let i=0;i<8;i++){
 const v=await p.locator('.inside h2').textContent();
 const word=spellWords.find(s=>s[1]===v)[0];
 await p.fill('#spelling',word);await p.press('#spelling','Enter');await p.locator('[data-do=nextSpell]').click();
 }
 assert.equal(await p.locator('.inside h2').textContent(),'8 / 8');
 await see('duel');await p.locator('[data-do="size:4"]').click();await p.selectOption('#scope','3');await p.locator('[data-do=startTeam]').click();
 await p.evaluate(bank=>{for(let j=0;j<12;j++){
 const q=bank.find(s=>s.en===document.querySelector('.inside p:last-of-type').textContent);
 if(!q||q.lesson!==2)throw Error('wrong scope');
 [...document.querySelectorAll('.choice')].find(n=>n.lastChild.textContent===q.ans).click();document.querySelector('[data-do=nextTeam]').click()
 }},bank);
 assert.deepEqual(await p.locator('.scores b').allTextContents(),['3','3','3','3']);
 console.log('Audio, draft, Present, spelling and teams passed');
 await p.locator('[data-act="vi"]').click();
 for(const width of [320,360,390,480,601,768,820,1045,1150,1440]){
 await p.setViewportSize({width,height:800});
 const defects=await p.evaluate(async()=>{
 const problems=[];
 for(const h of ['home','games','duel','spell',...Array.from({length:8},(_,i)=>'lesson-'+(i+1))]){
 if(location.hash!=='#'+h)await new Promise(resolve=>{addEventListener('hashchange',resolve,{once:true});location.hash=h});
 if(document.documentElement.scrollWidth>innerWidth+1)problems.push([h,document.documentElement.scrollWidth]);
 for(const el of document.querySelectorAll('.paintMap a,.sample,.choice,.sheet,.chip,.lead,.flip,.quote,.scene')){
 if(el.scrollWidth>el.clientWidth+3)problems.push([h,el.className,el.scrollWidth-el.clientWidth])
 }
 }return problems;
 });if(defects.length)console.log('Layout issues',width,defects.length,defects.slice(0,5));
 }
 assert.deepEqual(errors,[]);console.log('Done');
}finally{await b.close()}
})();
