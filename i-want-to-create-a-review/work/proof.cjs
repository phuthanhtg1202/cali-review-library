const fs=require('fs'),sharp=require('./tools/node_modules/sharp');
const path='C:/Users/Admin/.codex/generated_images/01a281e8-6a76-7bb0-86a0-41abed05d6ea/';
(async()=>{for(const f of fs.readdirSync(path)){
 const pic=sharp(path+f);
 const {width,height}=await pic.metadata();console.log(f,width,height);
 await pic.resize(720).png().toFile(f.slice(5,9)+'.png')
}})()
