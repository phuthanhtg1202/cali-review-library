const fs=require('fs'),dir='D:/cali-review/public/reviews/ff6-unit2-adventure-games/'
global.window={};require(dir+'assets/js/unit.js')
const U=window.PEA_UNIT,items=U.lessons.map(l=>l.words).flat()
let css=''
for(const [n,ws] of [['barlow-condensed',['900-italic',800]],['be-vietnam-pro',[500,700,800]]]){
 const src='sport-src/node_modules/@fontsource/'+n+'/',dest=dir+'assets/fonts/'
 fs.mkdirSync(dest,{recursive:true})
 fs.copyFileSync(src+'LICENSE',dest+n+'-LICENSE.txt')
 for(let w of ws)css+=fs.readFileSync(src+w+'.css','utf8').replace(/, url\(.*?\.woff\) format\('woff'\)/g,'').replace(/\.\/files\/([\w-]+\.woff2)/g,(_,file)=>{fs.copyFileSync(src+'files/'+file,dest+file);return file})
}
fs.writeFileSync(dir+'assets/fonts/fonts.css',css)
let game={unit:'Family and Friends 6 · Sports adventures!',lessons:U.lessons.map(l=>{
let qs=U.questions.filter(q=>q.lesson===l.id),match=l.words.map(({vi,word,image})=>({clue:vi,answer:word,image})),fill=l.words.map(w=>({prompt:'Which word means “'+w.vi+'”?  ___',answer:w.word,image:w.image,options:[w.word,...l.words.filter(o=>o!==w).map(o=>o.word).slice(0,3)]})),trail=qs.filter(q=>q.mode==='mc'||q.mode==='tf').map(q=>({...q,options:q.options||['True','False']}))
for(let q of trail)if(q.prompt.includes('___'))fill.unshift(q)
return {id:'l'+l.id,label:'Lesson '+l.id,match,fill,trail}
})}
fs.writeFileSync(dir+'review-games-data.js','window.PEA_REVIEW_GAMES='+JSON.stringify(game)+';')
let audio={}
for(let l of U.lessons){
 if(l.audio)audio['listen'+l.id]=l.audio[0]
 if(l.reading)audio.read=l.reading.map(x=>x[0]).join(' ')
}
fs.writeFileSync('sport-audio.json',JSON.stringify(audio))
