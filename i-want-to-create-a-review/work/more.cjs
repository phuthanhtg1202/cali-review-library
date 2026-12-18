const {chromium}=require('playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});try{
const p=await b.newPage({viewport:{width:1350,height:900},ignoreHTTPSErrors:true});
p.on('pageerror',e=>console.log('error',e.message));
await p.goto('https://pea-review-library.phuthanhtg1202.workers.dev/reviews/eu4-unit1-picnic-trail/#lesson-1',{waitUntil:'domcontentloaded',timeout:30000});
await p.waitForTimeout(1500);
console.log((await p.locator('body').innerText()).slice(4200,6300),await p.locator('nav button').evaluateAll(ns=>ns.map(n=>n.innerText)));
for(const [i,name] of ['Summit','Questions','Games'].entries()){
await p.locator('nav button').filter({hasText:name}).first().click({timeout:2000});await p.waitForTimeout(500);
console.log(name,(await p.locator('main').innerText()).slice(0,1200));}
}finally{await b.close()}})()
