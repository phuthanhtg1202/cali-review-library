const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),path=require('path');
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
 const p=await b.newPage({offline:true});p.on('pageerror',e=>console.log('ERROR',e.message));
 const url=pathToFileURL(path.resolve('D:/cali-review/Book-6-Unit-1.html')).href;
 await p.goto(url);await p.waitForSelector('.poster',{timeout:3000});await p.locator('.poster .primary').click();
 await p.waitForSelector('.studioPage',{timeout:3000});
 for(const [id,w,h,hash,y] of [['one',1366,960,'lesson-1'],['mob',390,844,'lesson-1'],['gallery',1280,900,'lesson-2'],['future',1300,900,'lesson-3',350],['activity',1280,850,'lesson-1',860],['game',1100,800,'games'],['intro',1300,820,'home']]){
 await p.setViewportSize({width:w,height:h});await p.goto(url+'#'+hash);await p.waitForTimeout(100);await p.evaluate(y=>scrollTo(0,y||0),y);await p.screenshot({path:id+'.png'});
 }
}finally{await b.close()}})()
