const fs=require('fs'),sharp=require('./tools/node_modules/sharp');
const root='C:/Users/Admin/.codex/generated_images/01a281e8-6a76-7bb0-86a0-41abed05d6ea/';
const src=root+fs.readdirSync(root).find(n=>n.startsWith('exec-7d0d'));
let seed=917;const rand=()=>((seed=48271*seed%2147483647)/2147483647);
(async()=>{
let out='';
function asset(name,buffer,type='webp'){out+='--'+name+':url(data:image/'+type+';base64,'+buffer.toString('base64')+');\n'}
for(const [i,name] of ['brush','wave','paints','jar'].entries()){
const buf=await sharp(src).extract({left:(i%2)*627,top:i>1?627:0,width:627,height:627}).webp({quality:90}).toBuffer();asset(name,buf)
}
const svg=(w,h,s)=>Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'">'+s+'</svg>');
let s='';
for(let i=0;i<450;i++){
 const y=rand()*134+13,L=rand()*36+Math.sin(y/6)*7+5,R=782-rand()*48+Math.cos(y/5)*5;
 s+='<path stroke="#000" fill="none" stroke-width="'+(1+rand()*7)+'" opacity="'+(.5+rand()*.5)+'" d="M'+L+' '+(y+5)+' Q200 '+(y-9)+' 450 '+y+' T'+R+' '+(y-6)+'"/>';
}
asset('swipe',await sharp(svg(790,160,s)).png({palette:true}).toBuffer(),'png');
let d='<path d="M41 21Q61 12 78 24Q87 28 98 23Q98 29 92 31Q87 34 92 42Q113 68 89 86Q81 90 85 100Q75 93 70 99Q50 106 35 97Q28 92 18 106Q14 108 19 97Q23 86 16 78Q3 65 18 40Q23 33 10 25Q13 21 25 28Q33 32 41 21Z"/>';
for(let i=0;i<14;i++){let a=rand()*6.28,t=47+rand()*9;d+='<circle cx="'+(60+Math.sin(a)*t)+'" cy="'+(60+Math.cos(a)*t)+'" r="'+(1+rand()*4)+'"/>'}
asset('dab',await sharp(svg(120,120,d)).png().toBuffer(),'png');
let paper=Buffer.alloc(172*172);
for(let i=0;i<paper.length;i++)paper[i]=Math.floor(249+5*(rand()-.7)+4*(rand()-.5)+2*Math.cos(i*.5));
asset('grain',await sharp(paper,{raw:{width:172,height:172,channels:1}}).webp({lossless:true}).toBuffer());
let flecks='';
for(let k=0;k<110;k++){
const a=rand()*Math.PI*2,dist=rand()**.7*355,x=380+dist*Math.cos(a),y=380+dist*Math.sin(a);
flecks+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(rand()**3*10+2)+'" ry="'+(rand()**3*15+2)+'" fill="'+['#f82969','#fa5718','#1d55ef','#00b399','#ffbf08','#762be5'][k%6]+'" transform="rotate('+(rand()*360)+' '+x+' '+y+')"/>'}
asset('flecks',await sharp(svg(760,760,flecks)).png().toBuffer(),'png');
fs.writeFileSync('paint-vars.css',':root{'+out+'}');
})()
