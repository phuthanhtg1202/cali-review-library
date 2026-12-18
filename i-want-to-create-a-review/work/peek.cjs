const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),path=require('path');
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
const p=await b.newPage({offline:true});p.on('pageerror',e=>console.log('ERROR',e.message));
const url=pathToFileURL(path.resolve('D:/cali-review/Book-6-Unit-1.html')).href;
await p.goto(url);await p.waitForSelector('.poster',{timeout:3500});await p.evaluate(()=>document.fonts.ready);
for(const [id,w,h,hash,y] of [['hero',1440,900,'home'],['mhero',390,844,'home'],['first',1366,910,'lesson-1'],['second',1280,910,'lesson-2',390],['deck',1280,720,'class/1/1'],['word',1366,768,'class/2/2'],['program',1280,720,'class/3/1'],['quiz',390,844,'class/8/4'],['guide',1280,720,'lesson/1/1']]){
await p.setViewportSize({width:w,height:h});await p.goto(url+'#'+hash);await p.waitForTimeout(150);await p.evaluate(y=>scrollTo(0,y||0),y);await p.screenshot({path:'v-'+id+'.png'});console.log(id,await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight]))
}
}finally{await b.close()}})()
