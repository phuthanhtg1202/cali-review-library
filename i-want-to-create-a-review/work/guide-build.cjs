const fs=require('fs'),{chromium}=require('playwright-core'),{pathToFileURL}=require('url'),path=require('path'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(n,'utf8').replace(/^\uFEFF/,'').trim(),rows=n=>read(n+'.txt').split(/\r?\n/).map(l=>l.split('|')),titles=rows('unit-titles'),after=rows('after'),images=require('./complete.json');
const list=[],out='D:/cali-review/Lesson-Guide',csv=[['Book','Unit','Title','Lesson','Focus','Student Book page','Lesson content','Workbook writing','After unit','After unit page','Source','Teacher Book page']];
const ending=['Review unit language and sing','Review the club story and grammar with','Revise descriptive language and sing','Review past habits and actions with','Check recycling words and future forms with','Revisit wildlife words and plans with','Review emergency vocabulary and reported speech with','Check food terms and conditionals with','Review sports and possibility with','Revisit discoveries and question tags with','Review objects and passive forms with','Check news language and passive questions with','Revisit the mural, island story, future forms and dialogue with','Review sports and both conditionals with','Check festival descriptions and verb tenses with','Review transport words and continuous forms with','Recall inventions and passive forms with','Check technology terms and passive forms with','Review explorers and relative clauses with','Revisit the clues and past perfect with','Check survival words and the third conditional with','Review languages and reported statements with','Review space and reported questions with','Review travel adjectives, wishes and question tags with'];
for(let b=1;b<=6;b++){
 const lines=rows('guide'+b);assert.equal(lines.length,b<=4?15:12);
 for(let i=0;i<lines.length;i++){
 const u=i+1,title=titles[b-1][i],p=8+i*(b<=4?8:10),cells=lines[i],ext=after[b-1][i],thumb=images.find(x=>x.b===b&&x.u===u).thumb;
 const types=b<=4?['Words & story','Grammar',b<3?'Song & words':'Grammar & song',b===4?'Phonics & spelling':'Phonics','Reading','Listen, speak & write']:['Story','Words & word study','Grammar 1','Grammar 2','Reading','Listen & speak','Writing','Review & song'];
 assert.equal(cells.length,b<=4?7:8);
 let wb=b<=4?cells.pop():'';
 if(b>4)cells[7]=ending[(b-5)*12+i]+' “'+cells[7]+'”.';
 const lessons=cells.map((text,j)=>{
 assert(text&&types[j]&&ext);
 csv.push([b,u,title,j+1,types[j],p+j,text,j===5?wb:'',j===cells.length-1?ext:'',j===cells.length-1?p+cells.length:'',b===3?'Teacher’s Book 3':'Student Book '+b,b===3?p+j+24:'']);
 return {n:j+1,type:types[j],page:p+j,text,wb:j===5?wb:''}});
 list.push({b,u,title,p,ext,thumb,lessons,id:'b'+b+'-u'+u});
 }}
assert.equal(csv.length,553);
fs.writeFileSync(out+'.csv','\uFEFF'+csv.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n'));
let fonts='';
for(const n of ['fredoka','nunito']){
 const dir='node_modules/@fontsource-variable/'+n+'/';
 const f=fs.readFileSync(dir+'files/'+n+'-latin-wght-normal.woff2').toString('base64');
 fonts+='@font-face{font-family:'+n+';font-weight:200 '+(n==='fredoka'?700:1000)+';src:url(data:font/woff2;base64,'+f+') format("woff2")}\n/*'+read(dir+'LICENSE')+'*/\n'
}
fs.writeFileSync(out+'.html',read('guide.html').replace('/*fonts*/',()=>fonts).replace('/*data*/',()=>JSON.stringify(list)));
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
const page=await b.newPage({offline:true,viewport:{width:1360,height:910}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
const url=pathToFileURL(path.resolve(out+'.html')).href;await page.goto(url);
await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:'guide-pc.png'});
await page.selectOption('#book','6');await page.selectOption('#unit','1');
assert.equal(await page.locator('#results .row').count(),8);
await page.fill('#search','mural');assert.equal(await page.locator('#results article').count(),1);await page.click('#reset');
await page.fill('#search','past perfect');console.log('search',await page.locator('#summary').innerText());await page.click('#reset');
await page.setViewportSize({width:360,height:800});await page.goto(url+'#b4-u3');await page.waitForTimeout(150);
await page.screenshot({path:'guide-mob.png'});console.log('mobile width',await page.evaluate(()=>document.documentElement.scrollWidth));
await page.goto(url);await page.reload();await page.evaluate(()=>document.fonts.ready);
await page.emulateMedia({media:'print'});
console.log('print',await page.evaluate(()=>{const all=[...document.querySelectorAll('.paper')];return {pages:all.length,issues:[...document.querySelectorAll('.paper, .paper article')].filter(n=>n.scrollHeight>n.clientHeight+2||n.scrollWidth>n.clientWidth+2).map(x=>x.id).slice(0,10),lessons:document.querySelectorAll('#print .row').length}}));
await page.pdf({path:out+'.pdf',printBackground:true,format:'A4',preferCSSPageSize:true,outline:true});
console.log(errors)
}finally{await b.close()}})()
