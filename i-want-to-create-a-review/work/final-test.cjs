const {chromium}=require('playwright-core'),path=require('path'),{pathToFileURL}=require('url'),assert=require('node:assert/strict');
const file=f=>pathToFileURL(path.resolve('D:/cali-review/'+f+'.html')).href;
(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true});try{
const p=await b.newPage({offline:true,viewport:{width:1366,height:860}});p.setDefaultTimeout(4500);
let errors=[];p.on('pageerror',e=>{console.log('ERR',e.message);errors.push(e.message)});
const home=file('Family-and-Friends');
await p.goto(home);await p.waitForSelector('.book-1');await p.evaluate(()=>document.fonts.ready);
assert.equal(await p.locator('.book').count(),6);
const shot=async n=>p.screenshot({path:n+'-check.png'});
await shot('home');
await p.click('.book-1');await p.waitForSelector('.tiles');await shot('list');
await p.locator('.tile').first().click();await p.waitForSelector('#exercise');await shot('sample');
await p.locator('.return a').click();await p.click('.teacher');await p.waitForSelector('tbody');await shot('themes');
assert.equal(await p.locator('tbody tr').count(),84);
await p.selectOption('#type','C');assert.equal(await p.locator('tbody tr').count(),19);
await shot('original');await p.selectOption('#book','6');assert.equal(await p.locator('tbody tr').count(),2);
await p.click('#reset');await p.fill('#find','dinosaur museum');assert.equal(await p.locator('tbody tr').count(),1);
await p.click('.name');await p.waitForSelector('#exercise');assert.match(p.url(),/book-4\/unit-3/);
console.log('Six books, filters, teacher deep links passed');
for(const w of [320,390,768,1280]){
 await p.setViewportSize({width:w,height:800});
 const stats=await p.evaluate(async width=>{
 let count=0,empty=0,questions=0;const defects=[];
 const q=s=>document.querySelector(s);
 const go=async h=>{if(location.hash!==h)await new Promise(resolve=>{addEventListener('hashchange',resolve,{once:true});location.hash=h})};
 const check=()=>{if(document.documentElement.scrollWidth>innerWidth+1)defects.push([location.hash,document.documentElement.scrollWidth])};
 await go('#home');check();
 for(let n=1;n<=6;n++){
 await go('#book-'+n);check();
 const units=[...document.querySelectorAll('.tile')];count+=units.length;empty+=units.filter(u=>!u.href).length;
 await Promise.all([...document.images].map(el=>el.decode()));
 for(const unit of units){
 if(!unit.href||unit.classList.contains('ready'))continue;
 await go(unit.hash);check();
 const ans=[...document.querySelectorAll('.answers .opt')].find(btn=>btn.innerText===sample.answers[0]);ans.click();
 q('[data-play=next]').click();check();
 const line=sample.line.split(' ');
 for(const word of line){[...document.querySelectorAll('.wordBank button:not(:disabled)')].find(el=>el.textContent===word).click()}
 if(!q('.solved'))throw Error('unsolved '+unit.hash);
 if(sample.speak&&!q('aside.oral'))throw Error('no prompt');check();questions++;
 }
 }
 return {width,count,empty,questions,defects:defects.slice(0,5)}
 },w);
 console.log(stats);assert.equal(stats.questions,83);assert.equal(stats.empty,0);assert.deepEqual(stats.defects,[])
}
await p.goto(home+'#book-6');await p.locator('.ready').click();await p.locator('.extras a[href="#gallery"]').click();
await p.waitForSelector('.exhibit');assert.equal(await p.locator('.framed').count(),8);await shot('gal');
await p.locator('.framed .hear').first().click();await p.waitForSelector('.playing');await p.locator('.framed a').last().click();await p.waitForSelector('.recap');await p.click('.foot [href="#gallery"]');await p.waitForSelector('.exhibit');console.log('Gallery link/audio passed');
await p.setViewportSize({width:375,height:812});await p.goto(home+'#book-6');await p.waitForSelector('.tiles');await shot('phone');await p.click('.teacher');await p.waitForSelector('tbody');await shot('phone-map');
console.log('Mobile teacher width',await p.evaluate(()=>document.documentElement.scrollWidth));assert.deepEqual(errors,[]);
}finally{await b.close()}
})();
