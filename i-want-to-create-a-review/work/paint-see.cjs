const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),path=require('path');
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
const p=await b.newPage({offline:true,viewport:{width:1366,height:820}});p.on('pageerror',e=>console.error(e));
const url=pathToFileURL(path.resolve('D:/cali-review/Book-6-Unit-1.html')).href;
await p.goto(url);await p.evaluate(()=>document.fonts.ready);
const see=async(hash,f,go)=>{await p.goto(url+'#'+hash);await p.waitForTimeout(120);if(go)await p.locator(go).first().evaluate(el=>el.scrollIntoView({block:'center'}));
if(hash==='home')await p.waitForTimeout(540);
if(hash.startsWith('class'))console.log(hash,await p.evaluate(()=>{const c=document.querySelector('.boardCopy');return [c.style.zoom,c.scrollWidth,c.offsetWidth,c.innerText.slice(0,35),c.parentElement.offsetWidth]}));
await p.screenshot({path:'rev-'+f+'.png'})};
await see('home','home');await see('lesson-1','lesson');await see('lesson-1','quiz','#q1');await see('practice/0/1','prac');await see('gallery','gal');await p.setViewportSize({width:1280,height:720});
await see('class/1/1','class');await see('class/1/6','quizslide');await see('class/3/1','rule');await see('class/2/4','word');
await p.setViewportSize({width:375,height:820});await see('home','mobile');await see('lesson-1','mob1');await see('class/1/6','mobq')
}finally{await b.close()}})()
