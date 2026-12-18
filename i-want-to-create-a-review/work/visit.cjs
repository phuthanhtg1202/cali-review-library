const {chromium}=require('playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});try{
const p=await b.newPage({viewport:{width:1350,height:900},ignoreHTTPSErrors:true});
p.on('pageerror',e=>console.log('error',e.message));
await p.goto('https://pea-review-library.phuthanhtg1202.workers.dev/reviews/eu4-unit1-picnic-trail/#lesson-1',{waitUntil:'domcontentloaded',timeout:30000});
await p.waitForTimeout(1500);
console.log((await p.locator('body').innerText()).slice(0,4200),await p.locator('nav a').evaluateAll(as=>as.map(a=>a.hash)));
for (const [i,y] of [0,780,1620,2450,3330].entries()){
if(i)await p.evaluate(y=>scrollTo({top:document.querySelector('main').offsetTop+y,behavior:'instant'}),y);
await p.waitForTimeout(200);await p.screenshot({path:'pic'+i+'.png',timeout:5000});
}
}finally{await b.close()}})()
