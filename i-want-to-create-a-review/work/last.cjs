const {chromium}=require('playwright-core'),path=require('path'),{pathToFileURL}=require('url'),assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true});try{
 const p=await b.newPage({offline:true,viewport:{width:360,height:770}});p.setDefaultTimeout(5000);
 await p.goto(pathToFileURL(path.resolve('D:/cali-review/Family-and-Friends.html')).href+'#book-6');
 await p.locator('.ready').click();await p.locator('.poster .primary').click();
 await p.locator('[data-do=jump]').click();await p.locator('#q0 .choice').filter({hasText:'A mural'}).click();
 await p.reload();await p.waitForSelector('#q0 .yes');await p.locator('[data-do=jump]').click();
 await p.locator('[data-act=vi]').click();assert(await p.locator('#q1').isInViewport?.()??await p.locator('#q1').isVisible());
 await p.locator('[data-do=redo]').click();assert.equal(await p.locator('#ticks').innerText(),'0 / 4 reviewed');
 await p.locator('.back').click();await p.waitForSelector('.poster');await p.screenshot({path:'homeVI.png',fullPage:true});
 console.log('Home, progress, check, language and restart ok')
}finally{await b.close()}})()
