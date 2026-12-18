const fs=require('fs'),html=fs.readFileSync('library.html','utf8');
const items=[...html.matchAll(/<a class="theme-card" href="([^"]+)" style="--theme-accent:([^"]+)">([\s\S]*?)<\/a>/g)].map(([,path,color,body],i)=>{
const v=k=>body.match(new RegExp('<p class="review-'+k+'">([^<]+)</p>'))?.[1].replaceAll('&amp;', '&').replaceAll('&#x27;',"'");
return {id:Math.floor(i/8)+'-'+(i%8+1),url:'https://pea-review-library.phuthanhtg1202.workers.dev'+path,color,title:v('title'),desc:v('description')}});
fs.writeFileSync('library.json',JSON.stringify(items));for(const x of items)console.log(x.id,x.title,'|',x.desc)
