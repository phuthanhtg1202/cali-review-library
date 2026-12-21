/* 1 Library story, act out suggestions, quick dialogue, mystery.
2 Sports in close-up, prefixes, pairing, spin. 3 Forecast, table, order and teams.
4 Picture reveal, imagined question, full build and guess. 5 Profile, listen, dates and recall.
6 Interview, split board, partner talk and missing. 7 Brochure notes, spelling, match and peek.
8 Sports chant, comparison, quick review and teams. Finish with the final flags.
Every stage opens on a full-screen picture with an exciting title and today's race plan (four picture quarters),
ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive).
The finish line: the race log (every stage on one slide), one review slide per stage, spin, mixed questions,
then the finish-line check ticks every stage. The unit's own slides keep the picture first and the words in .pv-text. */
window.PeaPresent.start({
 chapter:'Stage',chapterVi:'Chặng',calm:true,big:'Finish line',bigVi:'Về đích',
 immersive:true, /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
 tints:['red','sky','sun','blue','sea','sky','sun','red'],bigTint:'blue',
 asks:{1:['What do they say?','Các bạn nói gì?'],2:['Which sport is it?','Đây là môn nào?'],3:['What can happen?','Điều gì có thể xảy ra?'],4:['What can you imagine?','Em tưởng tượng điều gì?'],5:['Which word fits?','Từ nào phù hợp?'],6:['Say it in English.','Nói bằng tiếng Anh.'],7:['What is the idea?','Đây là ý gì?'],8:['Name the action or sport.','Nêu tên hoạt động hoặc môn thể thao.']},
 teams:[['Summit','Đội Đỉnh Núi'],['Ocean','Đội Đại Dương']],
 /* each stage opens on one full-screen picture with an exciting title */
 covers:{
  1:{image:'assets/img/friends.webp',title:'Who will draw the sports?',titleVi:'Ai sẽ vẽ các môn thể thao?',at:'50% 45%'},
  2:{image:'assets/img/bat.webp',title:'Can you name the sport?',titleVi:'Em đoán được đó là môn gì không?',at:'50% 40%'},
  3:{image:'assets/img/wing.webp',title:'If the weather is good, we’ll fly!',titleVi:'Nếu trời đẹp, chúng mình sẽ bay!',at:'45% 40%'},
  4:{image:'assets/img/ski.webp',title:'If I lived in the mountains, I’d ski!',titleVi:'Nếu sống trên núi, mình sẽ trượt tuyết!',at:'50% 45%'},
  5:{image:'assets/img/dive.webp',title:'How deep can he dive?',titleVi:'Anh ấy lặn sâu được bao nhiêu?',at:'40% 50%'},
  6:{image:'assets/img/dolphin.webp',title:'Would you like to swim with dolphins?',titleVi:'Em có muốn bơi cùng cá heo không?',at:'50% 50%'},
  7:{image:'assets/img/cave.webp',title:'Who wants to explore a cave?',titleVi:'Ai muốn khám phá hang động nào?',at:'40% 45%'},
  8:{image:'assets/img/climb.webp',title:'Climb higher! Can you reach the top?',titleVi:'Leo cao nữa! Em lên tới đỉnh được không?',at:'45% 35%'},
  big:{image:'assets/img/summit.webp',title:'Race to the top!',titleVi:'Đua lên đỉnh nào!',at:'50% 40%'}},
 intro:{title:['Today’s race plan','Hôm nay mình học gì'],names:{forecast:['Will or would?','Will hay would?'],interview:['Listen to Jon','Nghe Jon kể'],chant:['Sports chant','Bài vè thể thao']}}, /* profile is the lesson's reading, which has its own quarter */
 /* the can-do lines that the finish-line review ticks, one stage at a time */
 goals:{
  1:[['I can say library words: section, look through, be free.','Em nói được các từ ở thư viện: section, look through, be free.'],
   ['I can suggest an idea with How about + -ing?','Em gợi ý được bằng How about + -ing?']],
  2:[['I can name eight sports from their equipment.','Em gọi tên được tám môn thể thao qua dụng cụ.'],
   ['I can make opposites with dis- and in-: dislike, incorrect.','Em tạo được từ trái nghĩa với dis- và in-: dislike, incorrect.']],
  3:[['I can say what will happen: If it rains, I’ll stay home.','Em nói được điều sẽ xảy ra: If it rains, I’ll stay home.'],
   ['I can ask Will you …? and answer Yes, I will. or No, I won’t.','Em hỏi được Will you …? và trả lời Yes, I will. hoặc No, I won’t.']],
  4:[['I can imagine: If I had a camera, I’d take a picture.','Em nói được điều tưởng tượng: If I had a camera, I’d take a picture.'],
   ['I can ask Would you …? and answer Yes, I would. or No, I wouldn’t.','Em hỏi được Would you …? và trả lời Yes, I would. hoặc No, I wouldn’t.']],
  5:[['I can read about William Trubridge, the free-diver.','Em đọc được bài về vận động viên lặn tự do William Trubridge.'],
   ['I can say what he did in 2007 and in 2010.','Em nói được anh ấy đã làm gì vào năm 2007 và năm 2010.']],
  6:[['I can listen to Jon and say where he is from.','Em nghe Jon kể và nói được bạn ấy đến từ đâu.'],
   ['I can ask Would you like to try …? and give a reason.','Em hỏi được Would you like to try …? và nêu được lý do.']],
  7:[['I can turn a concept map into a brochure.','Em viết được tờ giới thiệu từ sơ đồ ý tưởng.'],
   ['I can say what a sport involves: Caving involves exploring caves.','Em nói được một môn thể thao gồm những gì: Caving involves exploring caves.']],
  8:[['I can say the sports chant.','Em đọc được bài vè thể thao.'],
   ['I can choose will or would in an if sentence.','Em chọn đúng will hay would trong câu có if.']]},
 review:{title:['Race log: what we learned','Nhật ký cuộc đua: chúng mình đã học gì'],prompt:['Name them!','Gọi tên nào!'],
  cando:['Finish-line check: I can …','Kiểm tra về đích: em làm được …'],done:['Eight flags won!','Giành đủ tám lá cờ rồi!'],doneImage:'assets/img/tandem.webp'},
 flow:{1:['cover','intro','story','words:act','structure','grammar:quick','recall','mystery','lesson-review'],
 2:['cover','intro','words-a:zoom','find-a','words-b:zoom','structure','grammar:table','match','spin','lesson-review'],
 3:['cover','intro','words','structure','grammar','order','teams','lesson-review'],
 4:['cover','intro','words:reveal','structure','grammar','chat','guess','lesson-review'],
 5:['cover','intro','profile','words:listen','structure','grammar:table','recall','missing','lesson-review'],
 6:['cover','intro','interview','words-a:listen','find-a','words-b:reveal','structure','grammar:quick','chat','mystery','lesson-review'],
 7:['cover','intro','board','words:spell','match','structure','grammar:table','peek','lesson-review'],
 8:['cover','intro','chant','words:act','forecast','structure','grammar:quick','order','teams','lesson-review'],
 big:['cover','review-map','review','spin','checks','cando','end']},
 layouts:{1:{story:'flip',word:'stack'},2:{word:'flip'},3:{gram:'flip'},4:{word:'stack',quiz:'flip'},5:{word:'flip'},6:{gram:'stack'},7:{word:'stack'},8:{word:'flip'}},
 kinds:{
 forecast(P,ch){P.add(ch,'grammar','Will or would?',3,({f})=>`<article class="pv-slide pv-special">${P.pic('assets/img/ski.webp')}<div class="pv-text"><h2>Will or would?</h2><p>If it snows, I ${f>0?'will':'___'} ski.</p><p>If I lived here, I ${f>1?'would':'___'} ski.</p>${P.vi('Câu nào là tưởng tượng?')}</div></article>`,f=>['Will or would?','If it snows, I will ski.','If I lived here, I would ski.'][f])},
 profile(P,ch){ch.L.reading.forEach(([en,v],i)=>P.add(ch,'story','William Trubridge',2,({f})=>`<article class="pv-slide pv-special">${P.pic(ch.words[i].image)}<div class="pv-text"><h2>William Trubridge</h2><p>${en}</p>${f?P.vi(v):''}</div></article>`,()=>en))},
 interview(P,ch){sound(P,ch,'Jon Parks','Where is Jon from?','Jon đến từ đâu?')},
 chant(P,ch){sound(P,ch,'Sports chant','Which sports do you hear?','Em nghe thấy những môn nào?')}
 },end:'Eight stages complete!',endVi:'Cả lớp đã về đích!'
})
function sound(P,ch,t,q,v){
 const [en,vi]=ch.L.audio
 P.add(ch,'story',t,2,({f})=>`<article class="pv-slide pv-special">${P.pic(ch.stop)}<div class="pv-text"><h2>${t}</h2><p>${f?en:q}</p>${P.vi(f?vi:v)}<audio controls src="assets/audio/listen${ch.id}.mp3"></audio></div></article>`,f=>f?en:q)
}
