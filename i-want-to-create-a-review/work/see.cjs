const { chromium } = require('playwright-core');
const path = require('node:path');
const {pathToFileURL}=require('node:url');
(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
const page=await browser.newPage();
page.on('pageerror',e=>console.log('ERROR',e));
await page.goto(pathToFileURL(path.resolve(__dirname,'D:/cali-review/Family-and-Friends.html')).href);
await page.evaluate(()=>document.fonts.ready);
for(const [width,height] of [[1440,900],[1280,720],[390,844],[320,640],[768,1024],[1024,768]]){
  await page.setViewportSize({width,height});
  await page.screenshot({path:path.join(__dirname,width+'.png'),fullPage:true});
  console.log(width,await page.evaluate(()=>[document.body.scrollWidth,document.body.scrollHeight,document.querySelector('.book').getBoundingClientRect().width]));
}
await page.locator('.book-2').click();
await page.waitForSelector('.units');
await page.screenshot({path:path.join(__dirname,'units.png'),fullPage:true});
await page.setViewportSize({width:360,height:740});
await page.screenshot({path:path.join(__dirname,'mini.png'),fullPage:true});
await page.locator('.unit').first().click();
await page.waitForSelector('.preview');
await page.screenshot({path:path.join(__dirname,'preview.png'),fullPage:true});
await page.locator('#help').click();
await page.screenshot({path:path.join(__dirname,'help.png'),fullPage:true});
}finally{await browser.close()}
})();
