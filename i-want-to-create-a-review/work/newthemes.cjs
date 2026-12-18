const fs=require('fs'),sharp=require('./tools/node_modules/sharp'),assert=require('assert');
const rows=n=>fs.readFileSync(n+'.txt','utf8').trim().split(/\r?\n/);
const data=require('./assigned.json'),topics=rows('topics').map(s=>s.split('|')[0]),media=rows('media'),originals=rows('originals').map(s=>s.split('|'));
const root='C:/Users/Admin/.codex/generated_images/01a281e8-6a76-7bb0-86a0-41abed05d6ea/';
const enc=b=>'data:image/webp;base64,'+b.toString('base64');
async function crop(key,i,n){
 const file=root+fs.readdirSync(root).find(n=>n.startsWith('exec-'+key));
 const step=1254/n,offset=n===1?0:5,width=Math.floor(step)-2*offset;
 return sharp(file).extract({left:Math.round(i%n*step)+offset,top:Math.round(Math.floor(i/n)*step)+offset,width,height:width}).resize(Math.min(width,480)).webp({quality:91}).toBuffer()
}
(async()=>{
 for(const x of data){
 if(x.art){x.medium='Tranh tường bản đồ thế giới';continue}
 let buffer;
 if(x.name){
 const i=topics.indexOf(x.id);
 assert(i>=0);
 buffer=await crop(['2023','3db0','b63d','2bf9'][Math.floor(i/16)],i%16,4);
 x.medium=media[i];
 }else{
 const i=originals.findIndex(r=>r[0]===x.id);
 const [id,name,color,medium,note,mission,ask,a,line,meaning,win,speak,vi]=originals[i];
 assert(vi&&a.split('~').length===3);
 Object.assign(x,{name,medium,color,note,mission,ask,answers:a.split('~'),line,meaning,win,speak,vi,art:false,ref:'',source:'',url:'',type:'C'});
 buffer=i===18?await crop('5256',0,1):await crop(i<9?'4fe2':'34b1',i%9,3);
 }
 x.pic=enc(buffer);x.thumb=enc(await sharp(buffer).resize(180).webp({quality:83}).toBuffer());
 }
 for(const k of ['medium','name','pic','id'])assert.equal(new Set(data.map(x=>x[k]).filter(Boolean)).size,84,k);
 console.log('84 unique styles, pictures and themes. New themes:',data.filter(x=>x.type==='C').length);
 fs.writeFileSync('complete.json',JSON.stringify(data));
})()

