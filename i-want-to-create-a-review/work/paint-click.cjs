const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),path=require('path'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
const p=await b.newPage({offline:true,viewport:{width:1280,height:720}});p.on('pageerror',e=>console.error(e));
const url=pathToFileURL(path.resolve('D:/cali-review/Book-6-Unit-1.html')).href;
await p.goto(url+'#class/1/6');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(120);
await p.screenshot({path:'rev-new.png'});await p.keyboard.press('h');await p.locator('.choice').filter({hasText:'library'}).click();await p.waitForSelector('.spray');await p.waitForTimeout(185);await p.screenshot({path:'rev-burst.png'});await p.keyboard.press('v');await p.waitForTimeout(580);await p.screenshot({path:'rev-vi.png'});
await p.goto(url+'#practice/0/1');await p.locator('.choice').filter({hasText:'mural'}).click();await p.waitForSelector('.yes');await p.waitForTimeout(800);await p.screenshot({path:'rev-feedback.png'})
}finally{await b.close()}})()
