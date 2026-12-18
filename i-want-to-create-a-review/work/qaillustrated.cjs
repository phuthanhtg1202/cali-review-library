const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),assert=require('node:assert/strict');
const [lessons,bank,sentences]=eval(fs.readFileSync('lesson.js','utf8')+';[lessons,bank,sentences]');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 const p=await browser.newPage({offline:true,viewport:{width:1280,height:720}});
 const errors=[];p.on('pageerror',err=>errors.push(err.message));p.setDefaultTimeout(4500);
 await p.goto(pathToFileURL(path.resolve('D:/cali-review/Family-and-Friends.html')).href+'#book-6');
 await p.locator('.ready').click();await p.waitForSelector('.poster');
 const unit=p.url();
 await p.locator('.poster .primary').click();await p.locator('.leadButtons a').click();
 await p.locator('.listen').click();
 await p.waitForFunction(()=>document.querySelector('.playing'));
 await p.locator('.listen').click();
 const data=await p.evaluate(async lessons=>{
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const stats={checked:0,qs:0};
 const test=(v,n)=>{if(!v)throw Error(n+location.hash)};
 const next=async a=>{if(a.hash===location.hash)return;await new Promise(resolve=>{addEventListener('hashchange',resolve,{once:true});a.click()})};
 for(let i=0;i<8;i++){
 if(i)await next(all('.strip a')[i]);
 for(const s of lessons[i]){
 test($('.inside.'+s.kind+'-page'),s.kind);
 test($('[data-act="play:'+s.id+'"]'),'audio');
 if(s.kind==='quiz'){
 stats.qs++;test(!$('[data-act=next]').disabled,'move unlocked');
 const bad=()=>all('.choice:not(:disabled)').find(n=>n.lastChild.textContent!==s.ans);
 if(stats.qs%2===1){bad().click();test($('.feedback [lang=vi]'),'hint');}
 if(stats.qs%4===1&&bad()){bad().click()}else{all('.choice').find(n=>n.lastChild.textContent===s.ans).click()}
 test($('.yes').lastChild.textContent===s.ans,'answer');
 }
 if(s.kind==='task'){$('[data-act=reveal]').click();test($('.example'),'model')}
 if(s.kind==='listen')$('summary').click();
 test(!$('[data-act=next]').disabled,'advance');
 $('[data-act=next]').click();
 stats.checked++;
 }
 test($('.collection'),'color');
 }
 return stats;
 },lessons);
 console.log('Lessons',data);
 await p.reload();await p.goto(unit+'#home');await p.waitForSelector('.poster');
 assert.equal(await p.locator('.swatch b').allInnerTexts().then(x=>x.join('')),'✓✓✓✓✓✓✓✓');
 await p.locator('[data-act=vi]').click();await p.reload();await p.waitForSelector('.poster [lang=vi]');
 console.log('Progress and language persisted');
 await p.goto(unit+'#match');await p.waitForSelector('.pairs');
 await p.evaluate(()=>{for(let i=0;i<6;i++){
 const click=s=>document.querySelector('[data-act="'+s+'"]').click();
 const n=document.querySelectorAll('[data-act^="pick:"]').length;
 for(let j=0;j<n;j++){click('pick:'+j);click('pair:'+j)}
 if(i<5)click('round');
 }});
 assert.match(await p.locator('.primary').innerText(),/All rounds/);
 await p.goto(unit+'#order');await p.waitForSelector('.tray');
 await p.evaluate(sentences=>sentences.forEach(([s],i)=>{
  for(const word of s.split('|'))[...document.querySelectorAll('.tokens button')].find(b=>b.textContent===word).click();
  if(i<5)document.querySelector('[data-act=round]').click();
 }),sentences);
 assert.match(await p.locator('.primary').innerText(),/All rounds/);
 console.log('All 12 game rounds passed');
 await p.goto(unit+'#practice/0/1');await p.waitForSelector('select');
 await p.selectOption('select','6');await p.waitForSelector('h1');
 await p.waitForFunction(()=>document.querySelector('.cap h1').textContent==='Question 1 of 4');
 await p.locator('[data-act=present]').click();await p.waitForSelector('#seek');await p.keyboard.press('h');assert.equal(await p.isVisible('.controls'),false);await p.keyboard.press('h');await p.keyboard.press('ArrowRight');
 assert.match(p.url(),/class\/1\/2/);
 console.log('Practice filter and teacher keys passed');
 for(const [width,height,mode] of [[1280,720,'class'],[1366,768,'class'],[360,740,'lesson'],[390,844,'lesson'],[320,640,'lesson']]){
 await p.setViewportSize({width,height});
 const check=await p.evaluate(async({lessons,mode})=>{
 const defects=[];
 for(const hash of ['home','games','order','match',...lessons.flat().map(s=>mode+'/'+(s.lesson+1)+'/'+(+s.id.split('-')[1]+1))]){
 if(location.hash!=='#'+hash)await new Promise(resolve=>{addEventListener('hashchange',resolve,{once:true});location.hash=hash});
 const root=document.documentElement;
 if(root.scrollWidth>innerWidth+1||mode==='class'&&hash.startsWith('class')&&root.scrollHeight>innerHeight+2)defects.push([hash,root.scrollWidth,root.scrollHeight])
 }return defects;
 },{lessons,mode});
 console.log('Layout',width,check.length,check.slice(0,10))
 }
 const audio=await p.evaluate(async()=>{
 const clips=JSON.parse(document.scripts[0].textContent.split('const tracks=')[1].split(';')[0]);
 const ac=new AudioContext(),problems=[];
 let duration=0;
 for(const [id,enc] of Object.entries(clips)){
 const a=await ac.decodeAudioData(Uint8Array.from(atob(enc),c=>c.charCodeAt(0)).buffer);
 if(a.duration<.15||!a.getChannelData(0).some(i=>i>.01))problems.push(id);
 duration+=a.duration;
 }return {clips:Object.keys(clips).length,duration,problems}
 });
 console.log('Audio',audio);assert.deepEqual(errors,[]);console.log('No JS errors');
 }finally{await browser.close()}
})();

