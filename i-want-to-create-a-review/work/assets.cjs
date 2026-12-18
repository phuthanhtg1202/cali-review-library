const fs=require('fs'),sharp=require('./tools/node_modules/sharp');
const path='C:/Users/Admin/.codex/generated_images/01a281e8-6a76-7bb0-86a0-41abed05d6ea/';
const src=key=>path+fs.readdirSync(path).find(f=>f.startsWith('exec-'+key));
(async()=>{
fs.mkdirSync('prints',{recursive:true});
await sharp(src('ce28')).webp({quality:91}).toFile('prints/mural.webp');
const atlases=['083d','4d69','0a1e','5ece'];
for(let i=0;i<36;i++){
 const index=Math.floor(i/9),x=i%3,y=Math.floor(i%9/3);
 const cuts=index===2?[0,400,830,1254]:[0,418,836,1254];
 await sharp(src(atlases[index])).extract({left:x*418+5,top:cuts[y]+6,width:408,height:cuts[y+1]-cuts[y]-12}).webp({quality:90}).toFile('prints/'+i+'.webp')
}
})()
