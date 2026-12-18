const {chromium}=require('playwright-core'),path=require('path'),{pathToFileURL}=require('url'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 const p=await browser.newPage({offline:true,viewport:{width:390,height:844}});
 p.setDefaultTimeout(3000);p.on('pageerror',e=>console.log(e.message));
 const root=pathToFileURL(path.resolve('D:/cali-review/Family-and-Friends.html')).href;
 await p.goto(root+'#book-6/unit-1');await p.waitForSelector('.poster');
 await p.locator('a[href="#practice/0/1"]').click();
 await p.locator('.choice').filter({hasText:'A boat'}).click();await p.locator('.choice').filter({hasText:'A mural'}).click();
 await p.locator('.back').click();await p.waitForSelector('.retry');
 await p.locator('.retry').click();
 assert.equal(await p.locator('.cap h1').innerText(),'Question 1 of 1');
 await p.locator('.choice').filter({hasText:'A mural'}).click();
 await p.locator('[data-act=next]').click();
 assert.equal(await p.locator('.retry').count(),0);
 await p.locator('.back').click();await p.waitForSelector('.poster');await p.locator('.back').click();await p.waitForSelector('.ready');
 await p.screenshot({path:'linked.png'});
 console.log('Hub deep link, retry queue, successful removal, and back link passed');
 }finally{await browser.close()}
})();
