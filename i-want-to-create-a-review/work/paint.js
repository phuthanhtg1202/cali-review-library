
// Keep the ink burst out of layout. Use the same answer positions as the current round.
document.addEventListener('click',event=>{
 const el=event.target.closest('.choice:not(:disabled)');if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const hit=el.querySelector('b').getBoundingClientRect(),label=el.querySelector('span').textContent;
 const key=el.getAttribute('data-act')||el.getAttribute('data-do');
 requestAnimationFrame(()=>{
 const target=[...document.querySelectorAll('.choice.yes')].find(n=>(n.getAttribute('data-act')||n.getAttribute('data-do'))===key&&n.querySelector('span').textContent===label);
 if(!target)return;
 const div=document.createElement('div');div.setAttribute('aria-hidden','true');div.className='spray';
 document.body.append(div);
 for(let i=0;i<16;i++){
 const item=document.createElement('i'),angle=i*2.4,r=(.75+Math.random())*Math.min(63,innerWidth*.09);
 item.style.cssText='top:'+ (hit.y+hit.height/2)+'px;left:'+(hit.x+hit.width/2)+'px;background:'+colors[i%8];
 div.append(item);
 const offset='translate('+Math.round(Math.cos(angle)*r)+'px,'+Math.round(Math.sin(angle)*r)+'px) rotate('+angle+'rad)';
 item.animate([{transform:'scale(.3)',opacity:.95},{transform:offset+' scale(1.1)',opacity:1,offset:.55},{transform:offset+' translateY(10px) scale(.25)',opacity:0}],{duration:510+i*12,fill:'forwards',easing:'ease-out'});
 }
 setTimeout(()=>div.remove(),750);
 })
},true);
document.fonts.ready.then(()=>{if(isTeacher())fitDeck();else fit()});

