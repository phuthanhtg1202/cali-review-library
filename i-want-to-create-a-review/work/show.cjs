const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
const page=await browser.newPage({offline:true});
page.on('pageerror',err=>console.log('ERROR',err.message));
const root=pathToFileURL(path.resolve('D:/cali-review/Book-6-Unit-1.html')).href;
await page.goto(root);
await page.evaluate(()=>document.fonts.ready);
for(const [id,w,h,hash] of [['art',1440,900,'home'],['laptop',1280,720,'home'],['mobile',390,844,'home'],['story',1366,768,'lesson/1/1'],['rule',1280,720,'lesson/3/1'],['example',390,844,'lesson/2/2'],['test',390,844,'lesson/8/10'],['class',1366,768,'class/4/2'],['match',390,844,'match'],['bank',360,760,'practice/3/1']]){
 await page.setViewportSize({width:w,height:h});
 await page.goto(root+'#'+hash);
 await page.waitForTimeout(80);
 await page.screenshot({path:id+'.png',fullPage:true});
 console.log(id,await page.evaluate(()=>[document.body.scrollWidth,document.body.scrollHeight]));
}
}finally{await browser.close()}
})();
