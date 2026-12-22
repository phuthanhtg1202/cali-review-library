(()=>{
const img=x=>'assets/img/'+x+'.webp', lessons=[], questions=[]
function lesson(title,titleVi,sub,subVi,stop,rows){
 const id=String(lessons.length+1)
 lessons.push({id,title,titleVi,sub,subVi,stop:img(stop),words:rows.split('\n').map(r=>{let [art,word,vi,model,modelVi]=r.split('|');return {word,vi,image:img(art),model,modelVi}}),grammar:{kind:['1','5','6','7'].includes(id)?'talk':'pattern',steps:[],slides:[]}})
}
lesson('In the library','Trong thư viện','Who can draw the sports?','Ai có thể vẽ các môn thể thao?','friends',`shelf|section|khu sách|Ed finds the right section.|Ed tìm được đúng khu sách.
book|look through|xem lướt qua|Let’s look through these books.|Cùng xem lướt qua những cuốn sách này nhé.
friends|How about …?|Hay là… nhé?|How about drawing sports?|Hay là vẽ các môn thể thao nhé?
kate|be free|rảnh|Kate is free this evening.|Tối nay Kate rảnh.`)
lesson('Name the sport','Đoán tên môn thể thao','Look for the equipment.','Quan sát dụng cụ để đoán tên môn.','bike',`skate|ice skating|trượt băng|Libby goes ice skating with Tom.|Libby đi trượt băng với Tom.
ski|skiing|trượt tuyết|We go skiing in the mountains.|Chúng mình đi trượt tuyết trên núi.
bat|baseball|bóng chày|I play baseball with a bat.|Mình chơi bóng chày bằng gậy.
hockey|ice hockey|khúc côn cầu trên băng|We play ice hockey on a rink.|Chúng mình chơi khúc côn cầu ở sân băng.
bike|mountain biking|đạp xe địa hình|They go mountain biking on hills.|Họ đạp xe địa hình trên đồi.
cave|caving|khám phá hang động|We go caving with a group.|Chúng mình đi khám phá hang động theo nhóm.
wing|paragliding|bay dù lượn|Leo wants to try paragliding.|Leo muốn thử bay dù lượn.
climb|rock climbing|leo vách đá|She uses a rope for rock climbing.|Bạn ấy dùng dây khi leo vách đá.`)
lesson('First conditional','Câu điều kiện loại 1','What will you do if the weather is good?','Em sẽ làm gì nếu trời đẹp?','tandem',`tandem|good weather|thời tiết đẹp|If the weather is good, we’ll go paragliding.|Nếu trời đẹp, chúng mình sẽ bay dù lượn.
rain|rain|mưa|If it rains, I’ll stay home.|Nếu trời mưa, mình sẽ ở nhà.
football|score|ghi bàn|If we score, we’ll win.|Nếu ghi bàn, chúng mình sẽ thắng.
climb|instructor|người hướng dẫn|I’ll go if we find an instructor.|Mình sẽ đi nếu tìm được người hướng dẫn.`)
lesson('Second conditional','Câu điều kiện loại 2','Imagine a different life.','Thử tưởng tượng một tình huống khác.','hoop',`hoop|jump higher|nhảy cao hơn|I’d jump higher if I had longer legs.|Nếu chân dài hơn, mình sẽ nhảy cao hơn.
camera|take a picture|chụp ảnh|If I had a camera, I’d take a picture.|Nếu có máy ảnh, mình sẽ chụp ảnh.
chalet|live in the mountains|sống trên núi|If I lived in the mountains, I’d ski.|Nếu sống trên núi, mình sẽ trượt tuyết.
bike|buy a bike|mua xe đạp|If I had the money, I’d buy a bike.|Nếu có tiền, mình sẽ mua xe đạp.`)
lesson('A free-diver’s life','Cuộc đời vận động viên lặn tự do','Read William Trubridge’s sports profile.','Đọc bài giới thiệu về William Trubridge.','dive',`ship|boat|thuyền|His family traveled by boat.|Gia đình anh đi bằng thuyền.
dive|free-diving|lặn tự do|Free-diving is a sport.|Lặn tự do là một môn thể thao.
sea|ocean|đại dương|William cares about the ocean.|William quan tâm đến đại dương.
dolphin|dolphin|cá heo|He wants to protect dolphins.|Anh muốn bảo vệ cá heo.`)
lesson('Ocean interview','Phỏng vấn về biển','Listen to Jon and ask a friend.','Nghe Jon kể rồi phỏng vấn một bạn.','snorkel',`pearl|pearl|ngọc trai|There’s a pearl inside the shell.|Có một viên ngọc trai trong vỏ sò.
bird|freedom|sự tự do|I love the feeling of freedom.|Mình yêu cảm giác tự do.
dive|diving|lặn|William was good at diving.|William từng rất giỏi lặn.
ship|environment|môi trường|Let’s protect the environment.|Cùng bảo vệ môi trường nhé.
gear|equipment|trang thiết bị|A diver needs special equipment.|Thợ lặn cần thiết bị chuyên dụng.
hoop|talented|có tài|She’s a talented player.|Bạn ấy là một cầu thủ tài năng.
snorkel|snorkeling|lặn với ống thở|I’d love to try snorkeling.|Mình rất muốn thử lặn với ống thở.
dolphin|wildlife|động vật hoang dã|Dolphins are part of ocean wildlife.|Cá heo là động vật hoang dã ở biển.`)
lesson('Make a brochure','Viết tờ giới thiệu','Turn a concept map into a brochure.','Từ sơ đồ ý tưởng, viết tờ giới thiệu.','cave',`map|concept map|sơ đồ ý tưởng|A concept map organizes ideas.|Sơ đồ giúp sắp xếp ý tưởng.
cave|explore caves|khám phá hang động|A group can explore caves together.|Cả nhóm có thể cùng khám phá hang động.
kit|helmet|mũ bảo hộ|The helmet has a light.|Mũ bảo hộ có đèn.
friends|group|nhóm|Megan writes about going with a group.|Megan viết về việc đi theo nhóm.`)
lesson('Crazy about sports','Mê thể thao','Spot the mistakes and finish the challenge.','Tìm lỗi sai và hoàn thành thử thách.','football',`football|soccer|bóng đá|We play soccer after school.|Chúng mình chơi bóng đá sau giờ học.
hoop|jump|nhảy|Can you jump high?|Em có thể nhảy cao không?
skate|ice skate|trượt băng|I’d love to ice skate.|Mình rất muốn trượt băng.
climb|climbing|leo núi|Climbing is exciting.|Leo núi thật thú vị.`)
/* zoom: [x %, y %, scale] on each sport of lesson 2, where the presentation's close-up aims (the equipment the class can guess the sport from) */
const zoom={skate:[45,72,2],ski:[65,80,2.2],bat:[70,28,2.2],hockey:[80,82,2.4],bike:[28,62,2.4],cave:[40,40,2.2],wing:[55,80,2.2],climb:[62,32,2.2]}
lessons[1].words.forEach(w=>{const k=w.image.slice(11,-5);if(zoom[k])w.zoom=zoom[k]})
const story=lessons[0].story={title:'Who will draw?',titleVi:'Ai sẽ vẽ?',right:['Ed','Kate'],panels:[
 ['shelf',['Libby','Where should we start?','Chúng ta nên bắt đầu từ đâu?'],['Ed','Let’s try this section.','Thử tìm ở khu này đi.']],
 ['book',['Tom','Look! A book about sports around the world.','Nhìn này! Sách về các môn thể thao trên thế giới.'],['Tom','How about drawing a sport for each country?','Hay mỗi nước mình vẽ một môn nhé?']],
 ['friends',['Ed','Baseball for the U.S.A.!','Bóng chày cho Mỹ nhé!'],['Kate','Ice hockey for Canada and soccer for Brazil!','Khúc côn cầu trên băng cho Canada và bóng đá cho Brazil!'],['Libby','Who’s free to draw tonight?','Tối nay ai rảnh để vẽ?']],
 ['kate',['Ed','I have homework. Tom and Libby have an ice skating lesson.','Mình có bài tập. Tom và Libby có buổi học trượt băng.'],['Kate','I’m free, but I’m terrible at drawing!','Mình rảnh, nhưng mình vẽ dở lắm!']]
].map(([art,...lines])=>({image:img(art),alt:lines[0][1],lines}))}
lessons[4].reading=[
['William was born in the U.K. His family bought a boat when he was eighteen months old. They reached New Zealand when he was five.','William sinh ở Anh. Khi anh 18 tháng tuổi, gia đình mua một chiếc thuyền. Họ đến New Zealand khi anh lên năm.'],
['He enjoyed snorkeling as a child. Later, he took up free-diving, a sport without breathing equipment. He trained in Italy.','Hồi nhỏ anh thích lặn với ống thở. Sau này anh tập lặn tự do, môn lặn không dùng thiết bị hỗ trợ thở. Anh tập luyện ở Ý.'],
['In 2007 he set his first world record at 81 meters. In 2010 he reached 100 meters in the Bahamas.','Năm 2007 anh lập kỷ lục thế giới đầu tiên ở độ sâu 81 mét. Năm 2010 anh đạt 100 mét ở Bahamas.'],
['The article says he teaches free-diving in the Bahamas. He wants to protect Hector’s dolphins and keep plastic out of the ocean.','Theo bài đọc, anh dạy lặn tự do ở Bahamas. Anh muốn bảo vệ cá heo Hector và giữ cho đại dương không có rác nhựa.']]
lessons[5].audio=['My name is Jon Parks. I’m from Australia. I’m a free-diver. I run every day and swim every day, too. I go to the gym four times a week. I eat fruit and vegetables. My next competition is in the Caribbean.','Mình là Jon Parks, người Úc. Mình là vận động viên lặn tự do. Ngày nào mình cũng chạy và bơi. Mỗi tuần mình đến phòng tập bốn lần. Mình ăn trái cây và rau. Cuộc thi tiếp theo ở vùng biển Caribe.']
lessons[7].audio=['Soccer on the grass, skiing in the snow. If the sun comes out, off we’ll go! If I lived beside a rink, I’d ice skate every day. Baseball or climbing, I love to play!','Đá bóng trên cỏ, trượt tuyết trên tuyết trắng. Nếu nắng lên, mình cùng đi nhé! Nếu nhà ở cạnh sân băng, mình sẽ trượt mỗi ngày. Bóng chày hay leo núi, môn nào mình cũng thích!']
function step(id,art,title,titleVi,formula,arrows,en,vi,parts,translation,bad,turn,turnVi,answer,aVi){
 let L=lessons[id-1],g=L.grammar,n=g.steps.length+1,image=img(art),build=parts.split('|').map(t=>{let [a,b]=t.split('~');return [a,b]}),line=build.map(x=>x[0]).join(' '),ex=line.replace(/\[\w+:(.*?)\]/g,'$1')
 g.steps.push({step:'Step '+n+' · '+title+' · '+titleVi,title,titleVi,formula,arrows,en,vi,image,examples:[[ex,translation]]})
 g.slides.push({step:n,image,top:title,build,vi:translation},{step:n,image,bad,line,vi},{step:n,image,ask:{q:'[ask:'+turn+']',a:'[key:'+answer+']'},vi:turnVi,aVi})
 if(!L.oops)L.oops={wrong:bad,right:ex,tip:en,tipVi:vi}
}

step(1,'friends','Suggest an idea','Gợi ý','How about + verb-ing + ?',[['draw','drawing','Thêm đuôi -ing.'],['drawing','How about drawing?','Đặt How about ở đầu.']],'Use the -ing form after How about.','Sau How about, dùng động từ đuôi -ing.','[ask:How about]~Hay là|[key:drawing]~vẽ|[plain:sports]?~các môn thể thao','Hay là vẽ các môn thể thao nhé?','How about draw sports?','How about ___? (ski)','Đi trượt tuyết nhé?','How about skiing?','Trượt tuyết nhé?')
step(2,'bat','Add dis-','Thêm dis-','dis- + word → opposite',[['honest','dishonest','Trung thực → không trung thực.'],['like','dislike','Thích → không thích.'],['obey','disobey','Vâng lời → không vâng lời.']],'Add dis- to these three words.','Thêm dis- vào đầu ba từ này để đảo nghĩa.','[who:I]~Mình|[key:dislike]~không thích|[plain:baseball].~bóng chày','Mình không thích bóng chày.','I inlike baseball.','Opposite of honest?','Trái nghĩa với trung thực?','dishonest','không trung thực')
step(2,'climb','Add in-','Thêm in-','in- + adjective → opposite',[['correct','incorrect','Đúng → sai.'],['experienced','inexperienced','Có kinh nghiệm → thiếu kinh nghiệm.'],['sensitive','insensitive','Nhạy cảm → vô tâm.']],'Learn each word with its prefix.','Ghi nhớ từ nào đi với tiền tố in-.','[who:He]~Bạn ấy|[be:is]~là|[plain:an inexperienced climber].~người leo núi ít kinh nghiệm','Bạn ấy chưa có nhiều kinh nghiệm leo núi.','He is a disexperienced climber.','Opposite of correct?','Trái nghĩa với đúng?','incorrect','sai')
step(3,'tandem','A real chance','Có thể xảy ra','If + subject + present simple → subject + will + verb',[['the weather','If the weather is good,','Sau if dùng hiện tại đơn.'],['go','will go','Kết quả trong tương lai dùng will.'],['we will','we’ll','Viết gọn will thành ’ll.']],'Use this for a possible future.','Dùng cho điều có thể xảy ra trong tương lai.','[ask:If]~Nếu|[who:the weather]~thời tiết|[key:is good,]~đẹp|[who:we]~chúng mình|[be:will]~sẽ|[plain:go paragliding].~bay dù lượn','Nếu trời đẹp, chúng mình sẽ bay dù lượn.','If it will rain, we’ll stay home.','If it rains, we ___ stay home.','Nếu trời mưa, chúng mình sẽ ở nhà.','will','sẽ')
step(3,'rain','A negative result','Kết quả phủ định','subject + won’t + verb + if + subject + present simple',[['will not','won’t','Viết gọn hai từ thành một.'],['If it rains, …','… if it rains.','Đưa vế if ra sau thì bỏ dấu phẩy.']],'The if part can come last.','Có thể đặt vế if sau vế kết quả.','[who:We]~Chúng mình|[be:won’t]~sẽ không|[key:go]~đi|[ask:if]~nếu|[plain:it rains].~trời mưa','Chúng mình sẽ không đi nếu trời mưa.','We won’t go if it will rain.','Will not in one word?','Viết gọn will not thế nào?','won’t','sẽ không')
step(3,'ski','Ask with will','Hỏi với will','Will + subject + verb + if + subject + present simple + ?',[['You will ski.','Will you ski?','Đưa will lên trước chủ ngữ.'],['Will you …?','Yes, I will.','Trả lời bằng will.'],['Will you …?','No, I won’t.','Phủ định bằng won’t.']],'Start the question with Will.','Đặt Will ở đầu câu hỏi.','[be:Will]~Liệu|[who:you]~bạn|[key:ski]~trượt tuyết|[ask:if]~nếu|[plain:it snows]?~tuyết rơi','Bạn sẽ trượt tuyết nếu có tuyết rơi chứ?','Will you ski if it snow?','Will you ski? (yes)','Em sẽ trượt tuyết chứ? (có)','Yes, I will.','Có, mình sẽ trượt.')
step(4,'camera','Imagine it','Tưởng tượng','If + subject + past simple → subject + would + verb',[['have','had','Giả sử một điều khác với hiện tại.'],['take','would take','Sau would dùng động từ nguyên mẫu.'],['I would','I’d','Viết gọn would thành ’d.']],'Imagine something unlikely or unreal.','Dùng khi tưởng tượng điều khó xảy ra hoặc trái thực tế.','[ask:If]~Nếu|[who:I]~mình|[key:had a camera,]~có máy ảnh|[who:I]~mình|[be:would]~sẽ|[plain:take a picture].~chụp ảnh','Nếu có máy ảnh, mình sẽ chụp ảnh.','If I have a camera, I’d take a picture.','If I ___ a camera … (have)','Giả sử mình có máy ảnh…','had','có, trong giả định')
step(4,'hoop','Imagine a change','Đổi giả định','subject + wouldn’t + verb + if + subject + past simple',[['would not','wouldn’t','Viết gọn để nói điều sẽ không xảy ra.'],['missed','wouldn’t miss','Sau wouldn’t dùng dạng nguyên mẫu.']],'Keep the base verb after wouldn’t.','Sau wouldn’t dùng động từ nguyên mẫu.','[who:I]~Mình|[be:wouldn’t]~sẽ không|[key:miss]~ném trượt|[ask:if]~nếu|[plain:I jumped higher].~mình nhảy cao hơn','Mình sẽ không ném trượt nếu nhảy cao hơn.','I wouldn’t missed if I jumped higher.','Would not in one word?','Viết gọn would not thế nào?','wouldn’t','sẽ không')
step(4,'chalet','Ask with would','Hỏi với would','Would + subject + verb + if + subject + past simple + ?',[['You would ski.','Would you ski?','Đặt would trước chủ ngữ.'],['Would you …?','Yes, I would.','Dùng lại would để đáp.'],['Would you …?','No, I wouldn’t.','Dùng wouldn’t để trả lời không.']],'Ask about an imaginary situation.','Dùng would để hỏi về tình huống giả định.','[be:Would]~Liệu|[who:you]~bạn|[key:ski]~trượt tuyết|[ask:if]~nếu|[plain:you lived here]?~bạn sống ở đây','Nếu sống ở đây, bạn có trượt tuyết không?','Would you ski if you live here?','Would you ski? (no)','Em có trượt tuyết không? (không)','No, I wouldn’t.','Không, mình sẽ không trượt.')
step(5,'dive','Read a record','Đọc mốc kỷ lục','In + year + person + past verb + depth',[['2007','In 2007,','Đặt năm sau In.'],['dive','dived','Dùng quá khứ cho sự kiện đã qua.']],'Match each year to its depth.','Ghép từng năm với độ sâu tương ứng.','[ask:In 2007,]~Năm 2007|[who:William]~William|[be:dived]~đã lặn|[key:81 meters].~81 mét','Năm 2007 William lặn sâu 81 mét.','In 2007, William dived 100 meters.','How deep in 2010?','Năm 2010 anh lặn sâu bao nhiêu?','100 meters','100 mét')
step(6,'snorkel','Try a sport','Thử một môn','Would + you + like to try + sport + ?',[['try','like to try','Dùng to trước try.'],['You would','Would you …?','Đảo would lên để hỏi.']],'Ask what a friend would like to try.','Hỏi bạn muốn thử môn nào.','[be:Would]~Liệu|[who:you]~bạn|[key:like to try]~muốn thử|[plain:snorkeling]?~lặn với ống thở','Bạn có muốn thử lặn với ống thở không?','Would you like try snorkeling?','Would you like to try it? (yes)','Bạn muốn thử không? (có)','Yes, I would.','Có, mình muốn.')
step(6,'wing','Give a reason','Nêu lý do','Because + I think + it would be + adjective',[['Why?','Because …','Dùng Because khi giải thích.'],['exciting','it would be exciting','Tưởng tượng cảm giác khi thử.']],'Tell your friend why.','Nói cho bạn biết vì sao em muốn thử.','[ask:Because]~Vì|[who:I think]~mình nghĩ|[be:it would be]~môn đó sẽ|[key:exciting].~thú vị','Vì mình nghĩ môn đó sẽ thú vị.','Because I think it would exciting.','Why? (scary)','Vì sao? (đáng sợ)','Because I think it would be scary.','Vì mình nghĩ môn đó sẽ đáng sợ.')
step(7,'cave','Expand an idea','Phát triển ý','sport + involves + verb-ing + noun',[['explore','exploring','Sau involves dùng dạng -ing.'],['exploring','exploring caves','Nêu rõ mình khám phá gì.']],'Turn a map note into a sentence.','Viết một ý trong sơ đồ thành câu hoàn chỉnh.','[who:Caving]~Môn thám hiểm hang động|[be:involves]~bao gồm|[key:exploring caves].~khám phá các hang động','Đây là môn thể thao khám phá các hang động.','Caving involves explore caves.','It involves ___ caves. (explore)','Hoạt động này gồm khám phá các hang động.','exploring','khám phá')
step(8,'ski','Two futures','Hai tình huống','If + present → will + verb',[['If it snows,','I’ll ski.','Tuyết có thể rơi.'],['If I lived here,','I’d ski.','Tưởng tượng mình sống ở đây.']],'Choose will for a real chance and would for a dream.','Dùng will cho khả năng thực, would cho điều tưởng tượng.','[ask:If]~Nếu|[key:it snows,]~tuyết rơi|[who:I]~mình|[be:will]~sẽ|[plain:ski].~trượt tuyết','Nếu tuyết rơi, mình sẽ trượt tuyết.','If it snowed, I will ski.','If I lived here, I ___ ski.','Giả sử sống ở đây, mình sẽ trượt tuyết.','would','sẽ, trong giả định')
for(let n of [3,4]){
 const real=n===3,modal=real?'will':'would',neg=real?'won’t':'wouldn’t'
 let opts=real?[['wing','go paragliding','the weather is good','bay dù lượn','trời đẹp'],['ski','ski','it snows','trượt tuyết','tuyết rơi'],['bat','play baseball','it is sunny','chơi bóng chày','trời nắng']]:[['camera','take a picture','you had a camera','chụp ảnh','có máy ảnh'],['ski','ski','you lived here','trượt tuyết','sống ở đây'],['bike','buy a bike','you had the money','mua xe đạp','có tiền']]
 lessons[n-1].builder={how:'Pick a sport or action, then answer.',pickers:[{label:'Choose',labelVi:'Chọn',options:opts.map(([a,label])=>({label,image:img(a)}))},{label:'Answer',labelVi:'Trả lời',options:[{label:'Yes'},{label:'No'}]}],rows:opts.flatMap(([a,act,cond,v,c],i)=>['Yes','No'].map((x,j)=>({pick:[i,j],image:img(a),q:'[be:'+(real?'Will':'Would')+'] [who:you] [key:'+act+'] [ask:if] [plain:'+cond+']?',qVi:'Nếu '+c+', bạn có '+v+' không?',a:'[plain:'+x+',] [who:I] [be:'+(j?neg:modal)+'].',aVi:j?'Không, mình sẽ không '+v+'.':'Có, mình sẽ '+v+'.'}))),legend:[['be',modal],['who','person'],['key','action'],['ask','if'],['plain','condition']]}
}

function bank(l,src){
const lesson=String(l)
src.split('\n').forEach((r,i)=>{
 const [prompt,pool,hint,art,passage]=r.split('|'), opts=pool.split('/'),answer=opts[0],mode=prompt==='~'?'scramble':opts.length>1?'mc':['True','False'].includes(answer)?'tf':'blank'
 let q={id:'l'+l+'-v0'+(i+1),lesson,mode,prompt:mode==='scramble'?'Put the words in order.':mode==='tf'?'True or False: '+prompt:prompt,answer,hint}
 if(art)q.image=img(art)
 if(passage)q.passage=passage
 if(mode==='mc')q.options=opts
 if(mode==='blank')q.accept=[answer,answer.replace('’',"'"),...({'won’t':['will not'],'wouldn’t':['would not']}[answer]||[])]
 if(mode==='scramble')q.words=answer.split(' ')
 if(prompt.includes('___')&&!prompt.includes('?'))q.speak=prompt.replace('___',answer).replace(/ *\(.*\)/,'')
 questions.push(q)
})
}
bank(1,`Who finds a useful section?|Ed/Tom/Kate|Look at the boy in red.|shelf|Ed points to a shelf. Tom opens a book.
What is Tom’s book about?|sports/art/homework|Think of baseball and ice hockey.|book|Tom finds pictures of sports around the world.
Which sport does Kate suggest for Canada?|ice hockey/baseball/soccer|Think of a game on ice.|friends|Kate chooses ice hockey for Canada and soccer for Brazil.
Why can’t Ed draw tonight?|He has homework./He has a game./He has a lesson.|Think about his schoolwork.||Ed needs to finish his homework tonight.
Tom and Libby have an ice skating lesson.|True|Read about their evening.|skate|Tom is going ice skating with Libby for a lesson.
Kate thinks she draws well.|False|How does Kate feel?|kate|Kate says she is terrible at drawing.
How about ___ sports? (draw)|drawing|Use the -ing form.|friends
~|Kate is free this evening.|Start with the name.|kate`)
bank(2,`Which sport uses a bat?|baseball/ice hockey/ice skating|Look at the ball.|bat
What sport is this?|mountain biking/caving/skiing|Look at the wheels.|bike
Which sport takes you underground?|caving/rock climbing/paragliding|Think of a cave.|cave
What is the opposite of sensitive?|insensitive/dissensitive/unsensitive|Think of incorrect.
These players are ice skating without sticks.|False|Look for a stick.|hockey
This sport is paragliding.|True|Look for a wing.|wing
The answer is wrong. It is ___. (correct)|incorrect|Add a prefix.
~|They go skiing in the mountains.|Start with They.|ski`)
bank(3,`If the weather ___ good, we’ll go paragliding.|is/will be/was|Use the present after if.|tandem
If we score, we ___ win.|will/would/did|Think about a real game tomorrow.|football
___ you come if it is sunny?|Will/Did/Would|Ask about a real plan.
If she ___ an instructor, she’ll go climbing.|finds/find/will find|Check the verb after she.|climb
We will go out in the rain.|False|Look at the negative word.||We won’t go out if it rains.
Will they ski if it snows? Yes, they will.|True|Find the plan for snow.|ski|They’ll ski if it snows.
If it rains, we ___ go out. (will not)|won’t|Use the short form.|rain
~|We’ll win if we score.|Start with the result.|football`)
bank(4,`If I ___ longer legs, I’d jump higher.|had/have/will have|Imagine a change.|hoop
I would ___ a picture if I had a camera.|take/took/takes|Use the base verb.|camera
___ you ski if you lived here?|Would/Will/Do|Notice lived.|chalet
What does I’d mean in “I’d buy a bike”?|I would/I will/I do|Think about an imaginary purchase.|bike
Ben has a camera now.|False|Is this real or imaginary?||Ben has no camera. If he had one, he’d take a photo.
The speaker would play baseball.|True|Find the short answer.|bat|Would you play baseball if you lived in the U.S.A.? Yes, I would.
No, I ___. (would not)|wouldn’t|Use the short form.
~|I’d ski if I lived here.|Put the result first.|chalet`)
bank(5,`Where was William born?|the U.K./New Zealand/Italy|Look for the start of his life.||He was born in the U.K. and later reached New Zealand.
How old was William when he reached New Zealand?|five/eight/eighteen|Look for the age at the end of the trip.|ship|William reached New Zealand when he was five.
Where did William train in 2003?|Italy/the U.K./Australia|Find the country with the academy.||In 2003 William trained at an academy in Italy.
How deep was his 2007 record?|81 meters/100 meters/18 meters|Find the earlier year.|dive|He reached 81 meters in 2007 and 100 meters in 2010.
Free-divers use breathing equipment.|False|Think about the word without.|gear|Free-divers dive without breathing equipment.
William cares about dolphins.|True|What does protect mean?|dolphin|William wants to protect Hector’s dolphins.
In 2010 William reached ___ meters. (number)|100|Use digits.|dive|He swam down one hundred meters in 2010.
~|His family bought a boat.|Start with His.|ship`)
bank(6,`What is inside the shell?|a pearl/a dolphin/a helmet|Look at the round object.|pearl
Which word means very good at something?|talented/insensitive/inexperienced|Think of a skill.
What is the diver using?|equipment/wildlife/freedom|Look at the tank and fins.|gear
Which word means the natural world?|environment/freedom/equipment|Think about the world around us.
This swimmer is snorkeling.|True|Look for a breathing tube.|snorkel
Jon runs only once a week.|False|How often is every day?||Jon runs every day.
Would you ___ to try diving? (like)|like|Use the base verb.|dive
~|I’d love to try snorkeling.|Start with I’d.|snorkel`)
bank(7,`What goes in the middle of a concept map?|the topic/a detail/an example|Start with the main idea.|map
Which heading fits “a helmet with a light”?|Equipment/How to start/What is caving?|Think of things to take.|kit
What belongs under “How to start”?|Join a club./Wear boots./Explore caves.|Where can a beginner meet others?
Caving involves ___ caves.|exploring/explore/explored|Use the -ing form.|cave
Megan recommends going alone.|False|Read the word group.||Megan says to go with a group.
A concept map can help plan a brochure.|True|Look for the writing task.|map|Megan uses her map to write a brochure.
Put the main ___ in the middle. (topic)|topic|Think of the subject of the map.
~|The helmet has a light.|Start with The.|kit`)
bank(8,`Which sport uses a rope on a wall?|rock climbing/caving/ice skating|Think of a steep rock face.|climb
Choose the opposite of honest.|dishonest/inhonest/disobey|Keep the word honest.
If it rains this afternoon, we ___ stay home.|will/would/did|This is a real possibility.|rain
What would you do if you ___ a famous actor?|met/meet/will meet|Choose the past form.
This player is playing soccer.|True|Look at the ball and feet.|football
William teaches baseball.|False|Look for the water sport.||William teaches free-diving in the Bahamas.
I’d ___ if I lived near a rink. (ice skate)|ice skate|Use two words.|skate
~|I’d run if I saw a snake.|Put the result first.`)
bank('mix',`Which sport does Tom do with Libby?|ice skating/skiing/rock climbing|Think about their evening lesson.||Libby and Tom have an ice skating lesson tonight.
I ___ that sport. (opposite of like)|dislike/incorrect/disobey|Add a prefix to like.
If it snows, I ___ ski.|will/would/was|The if part uses the present.|ski
If I had a bike, I ___ ride it.|would/will/am|Is the bike real or imaginary?|bike
William reached 100 meters in 2010.|True|Check the year.|dive|He dived 100 meters in 2010.
A pearl is a piece of diving equipment.|False|Think of the shell.|pearl
This player has little experience. He is ___. (experienced)|inexperienced|Use a prefix.
~|A concept map organizes ideas.|Start with A.|map`)
const colors={deep:'#071f44',accent1:'#ffca31',accent2:'#0d3cca',accent3:'#ff8267',accent4:'#006968'}
window.PEA_UNIT={meta:{id:'ff6-unit2-adventure-games',title:'Sports adventures!',titleWords:['Sports','adventures!'],course:'Family and Friends 6 · Unit 2',home:'../../../Family-and-Friends.html#book-6'},
design:{concept:'A Bauhaus alpine sports meet on the edge of a mountain',navigation:'Race numbers on a start line with eight open lanes',signature:'Earn eight illustrated sports pennants at the finish line',fonts:['Barlow Condensed','Be Vietnam Pro'],palette:Object.values(colors),motifs:['race bibs','paraglider wings','chequered finish']},theme:{colors},
hero:{image:img('summit'),alt:'A red paraglider above blue mountains',line:'Race through eight lessons and collect a flag for every sport.',lineVi:'Vượt 8 chặng và sưu tầm cờ của từng môn thể thao.',start:'Start the race'},
lessons,questions,final:{intro:'Race for eight flags!',introVi:'Chinh phục 8 lá cờ!',summary:lessons.map(l=>({lesson:l.title,lessonVi:l.titleVi,cue:l.sub,cueVi:l.subVi,reply:l.grammar.steps[0].examples[0][0],replyVi:l.grammar.steps[0].examples[0][1],key:l.oops.tip,keyVi:l.oops.tipVi})),stories:[{...story,lines:story.panels.flatMap(p=>p.lines)}]},collect:{items:lessons[1].words,board:'{n} of {total} flags',boardVi:'{n} trên {total} lá cờ',got:'You won the {word} flag!',gotVi:'Em đã giành cờ môn {vi}!',all:'Finish line!',allVi:'Về đích!',some:'Keep racing!',someVi:'Tiếp tục nào!'}}
})()

