/* 1 Library story, act out suggestions, quick dialogue, mystery.
2 Sports in close-up, prefixes, pairing, spin. 3 Forecast, table, order and teams.
4 Picture reveal, imagined question, full build and guess. 5 Profile, listen, dates and recall.
6 Interview, split board, partner talk and missing. 7 Brochure notes, spelling, match and peek.
8 Sports chant, comparison, quick review and teams. Finish with the final flags. */
window.PeaPresent.start({
 chapter:'Stage',chapterVi:'Chặng',calm:true,big:'Finish line',bigVi:'Về đích',
 tints:['red','sky','sun','blue','sea','sky','sun','red'],bigTint:'blue',
 asks:{1:['What do they say?','Các bạn nói gì?'],2:['Which sport is it?','Đây là môn nào?'],3:['What can happen?','Điều gì có thể xảy ra?'],4:['What can you imagine?','Em tưởng tượng điều gì?'],5:['Which word fits?','Từ nào phù hợp?'],6:['Say it in English.','Nói bằng tiếng Anh.'],7:['What is the idea?','Đây là ý gì?'],8:['Name the action or sport.','Nêu tên hoạt động hoặc môn thể thao.']},
 teams:[['Summit','Đội Đỉnh Núi'],['Ocean','Đội Đại Dương']],
 flow:{1:['cover','story','words:act','structure','grammar:quick','recall','mystery'],
 2:['cover','words-a:zoom','find-a','words-b:zoom','structure','grammar:table','match','spin'],
 3:['cover','words','structure','grammar','order','teams'],
 4:['cover','words:reveal','structure','grammar','chat','guess'],
 5:['cover','profile','words:listen','structure','grammar:table','recall','missing'],
 6:['cover','interview','words-a:listen','find-a','words-b:reveal','structure','grammar:quick','chat','mystery'],
 7:['cover','board','words:spell','match','structure','grammar:table','peek'],
 8:['cover','chant','words:act','forecast','structure','grammar:quick','order','teams'],
 big:['cover','recap','spin','checks','end']},
 layouts:{1:{story:'flip',word:'stack'},2:{word:'flip'},3:{gram:'flip'},4:{word:'stack',quiz:'flip'},5:{word:'flip'},6:{gram:'stack'},7:{word:'stack'},8:{word:'flip'}},
 kinds:{
 forecast(P,ch){P.add(ch,'grammar','Will or would?',3,({f})=>`<article class="pv-slide pv-special"><div><h2>Will or would?</h2><p>If it snows, I ${f>0?'will':'___'} ski.</p><p>If I lived here, I ${f>1?'would':'___'} ski.</p>${P.vi('Câu nào là tưởng tượng?')}</div><img src="assets/img/ski.webp" alt="Skiing"></article>`,f=>['Will or would?','If it snows, I will ski.','If I lived here, I would ski.'][f])},
 profile(P,ch){ch.L.reading.forEach(([en,v],i)=>P.add(ch,'story','William Trubridge',2,({f})=>`<article class="pv-slide pv-special"><div><h2>William Trubridge</h2><p>${en}</p>${f?P.vi(v):''}</div><img src="${ch.words[i].image}" alt=""></article>`,()=>en))},
 interview(P,ch){sound(P,ch,'Jon Parks','Where is Jon from?','Jon đến từ đâu?')},
 chant(P,ch){sound(P,ch,'Sports chant','Which sports do you hear?','Em nghe thấy những môn nào?')}
 },end:'Eight stages complete!',endVi:'Cả lớp đã về đích!'
})
function sound(P,ch,t,q,v){
 const [en,vi]=ch.L.audio
 P.add(ch,'story',t,2,({f})=>`<article class="pv-slide pv-special"><div><h2>${t}</h2><p>${f?en:q}</p>${P.vi(f?vi:v)}<audio controls src="assets/audio/listen${ch.id}.mp3"></audio></div><img src="${ch.stop}" alt=""></article>`,f=>f?en:q)
}
