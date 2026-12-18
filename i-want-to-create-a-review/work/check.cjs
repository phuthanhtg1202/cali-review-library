const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
const page=await browser.newPage({reducedMotion:'reduce',offline:true});
page.setDefaultTimeout(3000);
const errors=[];
page.on('pageerror',err=>errors.push(err.message));
const root=pathToFileURL(path.resolve(__dirname,'D:/cali-review/Family-and-Friends.html')).href;
await page.goto(root);
const result=await page.evaluate(async()=>{
  await document.fonts.ready;
  async function follow(link){
    const dest=link.hash;
    await new Promise(resolve=>{
      window.addEventListener('hashchange',resolve,{once:true});
      link.click();
    });
    if(location.hash!==dest)throw new Error('Expected '+dest);
  }
  const ids=['starter','book-1','book-2','book-3','book-4','book-5','book-6'],tested=new Set();
  for(const [index,id] of ids.entries()){
    const name=index?'Book '+index:'Starter';
    await follow(document.querySelector('.'+id));
    if(document.querySelector('.tag').textContent!==name||document.querySelectorAll('.unit').length!==15)throw Error('Book mismatch '+id);
    for(let j=1;j<=15;j++){
      await follow(document.querySelectorAll('.unit')[j-1]);
      if(document.querySelector('.preview .tag').textContent!==name||document.querySelector('h1').textContent!=='Unit '+j)throw Error('Review mismatch '+id+' '+j);
      tested.add(location.hash);
      await follow(document.querySelector('.preview a'));
      if(location.hash!=='#'+id)throw Error('Back to units');
    }
    await follow(document.querySelector('.back'));
    if(document.querySelectorAll('.book').length!==7)throw Error('Home');
  }
  return tested.size;
});
assert.equal(result,105);
console.log('Distinct review destinations, paired back links and book navigation passed:',result);
await page.locator('#sound').click();
assert.equal(await page.locator('#sound').getAttribute('aria-pressed'),'true');
await page.locator('#sound').click();
await page.locator('#help').click();
assert.equal(await page.locator('dialog').isVisible(),true);
await page.keyboard.press('Escape');
assert.equal(await page.locator('dialog').isVisible(),false);
await page.keyboard.press('Tab');
await page.keyboard.press('Enter');
await page.waitForSelector('.stage');
assert.equal(await page.locator('.tag').innerText(),'Starter');
await page.goBack();
await page.waitForSelector('.shelf');
console.log('Sound toggle, help, Escape, keyboard selection and browser Back passed');
for(const width of [320,360,375,390,430,500,610,611,720,768,800,801,820,960,1024,1280,1440,1920]){
 await page.setViewportSize({width,height:width<800?844:900});
 for(const hash of ['home','book-6','book-6/unit-15']){
    await page.goto(root+'#'+hash);
    await page.waitForSelector(hash==='home'?'.shelf':hash==='book-6'?'.units':'.preview');
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
    assert(overflow<=0,'Overflow '+width+'px '+hash+' +'+overflow);
 }
}
console.log('No horizontal overflow across 18 screen widths on all 3 views');
assert.deepEqual(errors,[]);
console.log('No script errors');
}finally{await browser.close()}
})();
