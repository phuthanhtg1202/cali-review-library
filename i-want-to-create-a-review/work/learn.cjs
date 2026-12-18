const {chromium}=require('playwright-core');const pages=require('./library.json');(async()=>{const b=await chromium.launch({channel:'chrome'});try{
const page=await b.newPage({ignoreHTTPSErrors:true});
await page.route('**/*',route=>['font','media','image'].includes(route.request().resourceType())?route.abort():route.continue());
for(const id of ['2-5','6-1','6-2','6-3','6-4','6-5','6-7','4-6']){
 try{await page.goto(pages.find(s=>s.id===id).url,{waitUntil:'domcontentloaded',timeout:8000});await page.waitForTimeout(250);console.log(id,(await page.locator('body').innerText()).replace(/\s+/g,' ').slice(0,650))}catch{console.log(id,'did not load')}
 }
}finally{await b.close()}})();
