const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),path=require('path'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
const p=await b.newPage({offline:true,viewport:{width:1280,height:720}});const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4000);
const url=pathToFileURL(path.resolve('D:/cali-review/Book-6-Unit-1.html')).href;
await p.goto(url);await p.waitForSelector('.poster');await p.evaluate(()=>document.fonts.ready);
await p.click('[data-act=present]');await p.waitForSelector('.deckTools');
assert(await p.evaluate(()=>!!document.fullscreenElement));
await p.click('[data-do="deck:hide"]');assert(!await p.locator('.deckTools').isVisible());
await p.keyboard.press('ArrowRight');assert.equal(await p.locator('#seek').inputValue(),'2');
assert(!await p.locator('.deckTools').isVisible());
await p.locator('.slidePicture').click();assert(await p.locator('.deckTools').isVisible());
await p.keyboard.press('q');assert.equal(await p.locator('.boardCopy .choice').count(),0);await p.click('[data-do="deck:answer"]');assert.equal(await p.locator('.yes').count(),1);
await p.click('[data-do="deck:index"]');assert.equal(await p.locator('.pickSlide').count(),99);
await p.locator('.pickSlide').last().click();assert.equal(await p.locator('#seek').inputValue(),'99');
await p.keyboard.press('ArrowRight');assert.equal(await p.locator('#seek').inputValue(),'1');
await p.selectOption('#jumpLesson','1');await p.click('[data-do="deck:sound"]');await p.waitForSelector('.playing');
await p.keyboard.press('a');assert.match(await p.locator('.boardCopy h2').textContent(),/What is/);
await p.keyboard.press('v');
console.log('Full screen, navigation, answer reveal, all slides picker, single tap, shortcut keys, audio OK');
for(const [w,h] of [[1280,720],[390,844],[820,1180],[844,390],[320,640],[1024,768]]){
 await p.setViewportSize({width:w,height:h});
 const results=await p.evaluate(()=>{
 const hit=(k)=>document.body.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}));
 const defects=[],missing=[];let min=1;
 const $=s=>document.querySelector(s);
 for(let i=0;i<99;i++){
 const seek=$('#seek');seek.value=i+1;seek.dispatchEvent(new Event('change',{bubbles:true}));
 if(!$('.slidePicture').src.startsWith('data:image/webp'))missing.push(i+1);
 if($('.deckQuestion')||$('.task-page')||$('.listen-page'))hit('a');
 for(let v=0;v<2;v++){
 if($(".boardCopy .choices")&&getComputedStyle($(".boardCopy .choices")).gridTemplateColumns.split(" ").length>1)throw Error("bad answer grid");const r=$('.boardCopy').getBoundingClientRect();const cap=$('.slideFrame').getBoundingClientRect();const img=$('.slidePicture').getBoundingClientRect();
 min=Math.min(min,Number($('.boardCopy').style.zoom));
 if(r.bottom>cap.bottom+1||r.top<0||r.right>innerWidth+1||r.left<0||img.top< -1||img.bottom>cap.bottom+1||r.left<img.right-4&&r.top<img.bottom-4||document.documentElement.scrollWidth>innerWidth+1)defects.push([i+1,v,Math.round(r.bottom-cap.bottom),Math.round(img.bottom-cap.bottom),Math.round(img.right-r.left),Math.round(img.bottom-r.top)]);
 hit('h');
 }
 }
 return {issues:defects.length,first:defects.slice(0,3),min,missing:missing.length};
 });console.log(w,results);
}
await p.setViewportSize({width:1280,height:720});
await p.keyboard.press('Home');await p.keyboard.press('h');await p.screenshot({path:'clear.png'});
await p.keyboard.press('h');await p.click('[data-act=exit]');await p.waitForSelector('.studioPage');
assert(!await p.evaluate(()=>!!document.fullscreenElement));assert.deepEqual(errors,[]);console.log('Exit and script validation OK');
}finally{await b.close()}})()



