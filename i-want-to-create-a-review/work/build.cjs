const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname,name),'utf8');
const fonts = ['fredoka','nunito'];
let html = read('hub.html');
for(const name of fonts){
  const dir = path.join(__dirname,'node_modules/@fontsource-variable',name);
  const font = region=>fs.readFileSync(path.join(dir,'files',name+'-'+region+'-wght-normal.woff2')).toString('base64');
  html = html.replaceAll('%'+name+'%',font('latin'));
  if(name==='nunito') html = html.replace('%vietnamese%',font('vietnamese'));
  html=html.replace('%'+name+'-license%',fs.readFileSync(path.join(dir,'LICENSE'),'utf8'));
}
fs.writeFileSync(path.resolve(__dirname,'D:/cali-review/Family-and-Friends.html'),html);
