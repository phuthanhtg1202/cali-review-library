const titles=['Club story','Art words','Future plans','Our calendar','Island story','Listen & talk','Story writing','Big review'];
const translations=['Câu chuyện ở câu lạc bộ','Từ vựng mỹ thuật','Dự định tương lai','Lịch hẹn','Chuyện trên đảo','Nghe và nói','Viết truyện','Ôn tập tổng hợp'];
const colors=['#ff5966','#ff9136','#ffca36','#96d646','#15b99b','#4388fb','#9165ed','#f65da0'];
const inks=['#9f192d','#933b0c','#795105','#3e660b','#006555','#164da7','#5c31ac','#991c58'];
const art=[
['painting','bức tranh vẽ bằng màu','I used blue paint for the sea in my painting.','Mình dùng màu xanh để vẽ biển trong tranh.'],
['art gallery','phòng trưng bày nghệ thuật','We saw three rooms full of paintings at the art gallery.','Chúng mình thấy ba phòng đầy tranh ở phòng trưng bày.'],
['portrait','tranh chân dung','My grandma sat still while I painted her portrait.','Bà ngồi yên để mình vẽ chân dung bà.'],
['landscape','tranh phong cảnh','The landscape shows a river between two hills.','Bức tranh phong cảnh có dòng sông giữa hai ngọn đồi.'],
['foreground','tiền cảnh','The big flowers in the foreground look close to us.','Những bông hoa lớn ở tiền cảnh trông gần chúng ta.'],
['background','hậu cảnh','The mountains in the background look far away.','Những ngọn núi ở hậu cảnh trông xa xăm.'],
['sculpture','tác phẩm điêu khắc','You can walk around the stone sculpture.','Em có thể đi vòng quanh tác phẩm điêu khắc bằng đá.'],
['mural','tranh tường','Our mural covers the whole wall.','Bức tranh tường của chúng mình phủ kín cả bức tường.']];
const island=[
['stare','nhìn chằm chằm','We stare at a strange light across the water.','Chúng mình nhìn chằm chằm vào ánh sáng lạ bên kia mặt nước.'],
['row','chèo thuyền','We use two oars to row the boat.','Chúng mình dùng hai mái chèo để chèo thuyền.'],
['borrow','mượn','May I borrow your pencil? I’ll give it back soon.','Cho mình mượn bút chì nhé? Mình sẽ trả ngay.'],
['smoke','khói','We saw smoke above the trees.','Chúng mình thấy khói phía trên những ngọn cây.'],
['hit','đập, va vào','The waves hit the rocks.','Sóng đập vào đá.'],
['splash','tiếng nước bắn tóe','We heard a splash when the frog jumped in.','Chúng mình nghe tiếng tõm khi con ếch nhảy xuống nước.'],
['float','nổi trên mặt nước','Dry leaves float on the lake.','Lá khô nổi trên mặt hồ.'],
['tie','buộc, thắt','Please tie the rope to the tree.','Hãy buộc dây vào cây.']];
const pairs=[['popular','unpopular','được yêu thích','không được yêu thích'],['friendly','unfriendly','thân thiện','không thân thiện'],['happy','unhappy','vui','buồn'],['patient','impatient','kiên nhẫn','thiếu kiên nhẫn'],['possible','impossible','có thể','không thể'],['polite','impolite','lịch sự','bất lịch sự']];
const story=(title,en,vi)=>({kind:'story',title,en,vi});
const words=list=>list.map(([title,meaning,en,vi])=>({kind:'word',title,meaning,en,vi}));
const q=(en,vi,ans,other,hint,why)=>({kind:'quiz',en,vi,ans,options:[ans,...other.split('|')],hint,why});
const task=(title,en,vi,model,meaning)=>({kind:'task',title,en,vi,model,meaning});
function grammar(title,en,vi,formula,steps,parts,meaning){
  const info={kind:'rule',title,en,vi,formula,steps};
  return [info,...parts.map((_,i)=>({kind:'build',title,parts:parts.slice(0,i+1),en:parts.slice(0,i+1).map(p=>p[0]).join(' '),vi:i===parts.length-1?meaning:parts[i][1]}))];
}
const lessons=[
[
story('The club walls','Fin has a job for the art club. Each group will paint a mural on a club wall. The theme is “Around the world.”','Fin giao nhiệm vụ cho câu lạc bộ mỹ thuật. Mỗi nhóm sẽ vẽ một bức tranh tường với chủ đề “Vòng quanh thế giới”.'),
q('What will each group paint?','Mỗi nhóm sẽ vẽ gì?','A mural','A boat|A book cover','Các bạn sẽ vẽ lên tường.','A mural is a painting on a wall.'),
story('Three ideas','Libby suggests animals from different countries. Kate thinks animals are hard to draw. Ed wants portraits of famous people. Kate suggests flags or maps instead.','Libby đề nghị vẽ động vật ở nhiều nước. Kate thấy vẽ động vật khó. Ed muốn vẽ chân dung người nổi tiếng. Kate đề nghị vẽ cờ hoặc bản đồ.'),
q('Who wants to paint famous people?','Ai muốn vẽ người nổi tiếng?','Ed','Kate|Libby','Bạn ấy muốn vẽ chân dung.','Ed suggests portraits.'),
story('A plan for tomorrow','The club meeting ends before the group can choose. Libby wants everyone to meet at the library tomorrow to decide.','Buổi họp kết thúc khi nhóm vẫn chưa chọn được ý tưởng. Libby muốn cả nhóm gặp nhau ở thư viện vào ngày mai để quyết định.'),
q('Where does Libby want to meet?','Libby muốn hẹn gặp ở đâu?','At the library','At the beach|At the art gallery','Đây là nơi em có thể mượn sách.','The group can choose an idea at the library.'),
q('Did the group agree on a design today?','Hôm nay nhóm đã thống nhất sẽ vẽ gì chưa?','No','Yes','Các bạn còn hẹn gặp để làm gì?','They still need to decide tomorrow.'),
task('Your idea','What would you paint for “Around the world”? Tell a friend why.','Em muốn vẽ gì cho chủ đề “Vòng quanh thế giới”? Hãy giải thích cho bạn nghe.','I’d paint animals because I love tigers.','Mình sẽ vẽ động vật vì mình thích hổ.')],
[
...words(art.slice(0,4)),
q('What do we call a picture of someone’s face?','Tranh vẽ khuôn mặt một người gọi là gì?','portrait','landscape|sculpture','Hãy nghĩ đến bức tranh vẽ bà.','A portrait shows a person.'),
q('Which title fits a landscape best?','Tên nào hợp nhất với tranh phong cảnh?','Hills by the river','My little sister|A bowl of apples','Tìm cảnh thiên nhiên.','Hills and a river make a landscape.'),
...words(art.slice(4)),
q('A tiny boat looks far away. Where is it in the painting?','Chiếc thuyền nhỏ trông xa tít. Nó nằm ở phần nào của bức tranh?','In the background','In the foreground|Outside the frame','Phần ở xa người xem là hậu cảnh.','The background looks far away.'),
q('You can walk all the way around this stone horse. What is it?','Em có thể đi vòng quanh con ngựa bằng đá này. Đó là gì?','A sculpture','A mural|A painting','Đây là tác phẩm có hình khối.','A sculpture has a front, a back and sides.'),
...[0,3].map(i=>({kind:'prefix',title:i?'im-':'un-',en:'Add '+(i?'im-':'un-')+' to make these opposites.',vi:'Thêm '+(i?'im-':'un-')+' vào đầu các từ này để tạo nghĩa trái ngược.',rows:pairs.slice(i,i+3)})),
q('Minh can’t wait for his turn. He is ___.','Minh không thể đợi đến lượt mình. Bạn ấy thế nào?','impatient','unpatient|patient','Dùng tiền tố im- với patient.','Impatient means you find it hard to wait.'),
q('Which is the opposite of friendly?','Từ nào trái nghĩa với friendly?','unfriendly','imfriendly|unhappy','Giữ nguyên friendly và thêm tiền tố.','Add un- to friendly.')],
[
...grammar('A plan made earlier','Use going to for a plan you already made.','Dùng going to cho dự định đã có từ trước.','Subject|am / is / are|going to|base verb',[['We','We are','Chọn are đi với we.'],['paint','going to paint','Đặt going to trước động từ nguyên mẫu.']], [['We','Chúng mình'],['are going to','dự định sẽ'],['paint a mural.','vẽ tranh tường.']],'Chúng mình dự định vẽ tranh tường.'),
q('We decided yesterday. We ___ visit the gallery on Friday.','Chúng mình đã quyết định từ hôm qua. Thứ Sáu chúng mình sẽ đi phòng tranh.','are going to','is going to|going to','Chủ ngữ we cần are.','We are going to visit the gallery.'),
...grammar('An offer made now','Use will when you decide or offer to help as you speak.','Dùng will khi vừa quyết định hoặc ngỏ ý giúp ngay lúc nói.','Subject|will|base verb',[['I will','I’ll','I’ll là cách viết tắt của I will.'],['carry','will carry','Sau will dùng động từ nguyên mẫu, không thêm to.']], [['I’ll','Mình sẽ'],['carry','mang'],['your paints.','màu vẽ giúp bạn.']],'Mình sẽ mang màu vẽ giúp bạn.'),
q('“These boxes are heavy!” You decide to help now. What do you say?','“Mấy hộp này nặng quá!” Em vừa quyết định giúp. Em sẽ nói gì?','I’ll help you.','I’ll to help you.|I helping you.','Sau will dùng help.','I’ll help you is an offer made now.'),
...grammar('Saying no','Add not after be for a plan. Will not becomes won’t.','Thêm not sau động từ be khi nói về dự định. Will not viết tắt là won’t.','Subject|will not|base verb',[['I am going to go','I am not going to go','Thêm not sau am.'],['I will go','I won’t go','Dùng won’t để phủ định will.']], [['I','Mình'],['won’t','sẽ không'],['touch the sculpture.','chạm vào tác phẩm điêu khắc.']],'Mình sẽ không chạm vào tác phẩm điêu khắc.'),
q('Which means “I will not go”?','Câu nào có nghĩa là “Tôi sẽ không đi”?','I won’t go.','I’ll go.|I won’t to go.','Will not viết ngắn thành một từ.','Won’t is short for will not.'),
q('I ___ going to buy paint. I have enough.','Mình không định mua màu vẽ. Mình có đủ rồi.','am not','won’t|don’t','Đặt not sau am.','I am not going to buy paint.'),
q('“I decided last night to paint a landscape.” When was the plan made?','“Tối qua mình đã quyết định vẽ tranh phong cảnh.” Kế hoạch được lập khi nào?','Before speaking','While speaking','Last night nghĩa là tối qua.','Use going to for this earlier plan.')],
[
story('Saturday at the gallery','Our tickets are ready! We’re taking the bus at 9:00. We’re meeting Linh at 9:30. Our painting class starts at 10:00.','Vé đã sẵn sàng! Chúng mình đi xe buýt lúc 9 giờ, gặp Linh lúc 9 giờ 30. Lớp vẽ bắt đầu lúc 10 giờ.'),
...grammar('A fixed arrangement','Use the present progressive for a future plan with a time or place already agreed.','Dùng thì hiện tại tiếp diễn cho kế hoạch tương lai đã hẹn giờ hoặc địa điểm.','Subject|am / is / are|verb + ing|future time',[['We','We’re','We are viết tắt là We’re.'],['meet','meeting','Thêm -ing vào meet.'],['at 9:30','at 9:30 tomorrow','Thêm mốc thời gian trong tương lai.']], [['We’re','Chúng mình'],['meeting Linh','gặp Linh'],['at 9:30 tomorrow.','lúc 9 giờ 30 ngày mai.']],'Chúng mình sẽ gặp Linh lúc 9 giờ 30 ngày mai.'),
q('Look at our plan. What are we doing at 9:00?','Theo lịch, 9 giờ chúng mình làm gì?','Taking the bus','Meeting Linh|Starting the class','Buổi học bắt đầu sau đó một giờ.','We’re taking the bus at nine.'),
...grammar('Ask about a plan','Move am, is or are before the subject to ask a question.','Đưa am, is hoặc are lên trước chủ ngữ để đặt câu hỏi.','What|am / is / are|subject|verb + ing',[['You are painting','Are you painting?','Đảo are lên trước you.'],['Are you painting?','What are you painting?','Đặt What ở đầu để hỏi vẽ gì.']], [['What','Cái gì'],['are you painting','bạn sẽ vẽ'],['tomorrow?','ngày mai?']],'Ngày mai bạn sẽ vẽ gì?'),
q('Which question asks about a fixed plan?','Câu nào hỏi về một lịch hẹn đã sắp xếp?','Who are you meeting at noon?','Who you are meeting at noon?|Who are you meet at noon?','Đặt are trước you và thêm -ing vào meet.','Who + are + you + meeting at noon?'),
...grammar('A change of plans','Put not after am, is or are. Keep the -ing ending.','Đặt not sau am, is hoặc are. Giữ đuôi -ing.','Subject|am / is / are|not|verb + ing',[['She is coming','She is not coming','Thêm not sau is.'],['is not','isn’t','Viết tắt is not thành isn’t.']], [['She','Bạn ấy'],['isn’t coming','không đến'],['on Sunday.','vào Chủ nhật.']],'Bạn ấy sẽ không đến vào Chủ nhật.'),
q('Our tickets are for Friday. We ___ visiting on Sunday.','Vé của chúng mình là thứ Sáu. Chúng mình không đi vào Chủ nhật.','aren’t','isn’t|won’t','We đi với are.','We aren’t visiting on Sunday.'),
q('Ben has a ticket. He ___ the train tomorrow.','Ben đã có vé. Ngày mai bạn ấy đi tàu.','is catching','are catching|is catch','He đi với is, sau đó thêm -ing.','He is catching the train tomorrow.'),
task('Ask a partner','It’s Saturday tomorrow. Ask your friend about a plan at ten.','Ngày mai là thứ Bảy. Hỏi bạn về kế hoạch lúc 10 giờ.','What are you doing at ten tomorrow?','Ngày mai lúc 10 giờ bạn làm gì?')],
[
story('Island Adventure','Max is visiting his cousin Ryan by the sea. They spot a small island and borrow Ryan’s brother’s boat without asking. They row across and pull the boat onto the sand.','Max đến thăm người anh em họ tên Ryan ở gần biển. Hai bạn nhìn thấy một hòn đảo nhỏ, tự ý mượn thuyền của anh Ryan, chèo sang đảo rồi kéo thuyền lên cát.'),
q('How do the cousins reach the island?','Hai bạn đến đảo bằng cách nào?','They row.','They swim.|They walk.','Họ mượn một chiếc thuyền.','They use a boat and oars.'),
story('The empty beach','The boys climb trees, swim and explore caves. When they return to the beach, their boat is gone. Nobody knows where they are.','Hai bạn trèo cây, bơi lội và khám phá hang động. Khi quay lại bãi biển, thuyền đã biến mất. Không ai biết hai bạn đang ở đâu.'),
q('Why can’t they go home?','Vì sao hai bạn không thể về nhà?','Their boat is missing.','They lost their shoes.|A storm broke the boat.','Hãy nhớ lại bãi biển khi hai bạn trở về.','The boat is no longer on the sand.'),
story('A shape in the dark','The boys hope someone will notice the smoke from their fire. They hear a splash. A dark shape comes closer. Max wants to run!','Hai bạn hy vọng có người thấy khói từ đống lửa. Bỗng có tiếng nước bắn tóe. Một bóng đen đến gần. Max muốn bỏ chạy!'),
story('A familiar voice','It’s Ryan’s brother! He found the boat floating near the shore, then spotted the smoke. On the way home, he reminds them to ask first and tie up the boat.','Đó là anh của Ryan! Anh thấy thuyền trôi gần bờ rồi nhìn thấy khói. Trên đường về, anh nhắc hai bạn lần sau phải xin phép trước và buộc thuyền lại.'),
q('What helps Ryan’s brother find the boys on the island?','Điều gì giúp anh của Ryan tìm thấy hai bạn trên đảo?','Smoke','A red flag|A lighthouse','Dấu hiệu này bay lên từ đống lửa.','He sees the smoke from their fire.'),
q('What should the boys have done before taking the boat?','Trước khi lấy thuyền, hai bạn nên làm gì?','Ask for permission','Hide the oars|Wait until dark','Chiếc thuyền thuộc về anh của Ryan.','They should ask the owner first.')],
[
...words(island.slice(0,4)),
q('May I ___ your ruler? I’ll return it after class.','Mình có thể mượn thước của bạn không? Hết giờ mình sẽ trả.','borrow','row|stare','Em sẽ trả lại sau khi dùng.','Borrow means take something and give it back later.'),
...words(island.slice(4)),
q('Which word describes the sound of a stone falling into water?','Từ nào chỉ âm thanh khi hòn đá rơi xuống nước?','splash','smoke|tie','Đá rơi xuống làm nước bắn lên.','A stone makes a splash.'),
{kind:'listen',title:'The gallery guide',en:'My favorite painting is a landscape. A little red boat sits in the foreground. Far behind it, two mountains rise above a lake. I like the painting because the water looks so calm.',vi:'Bức tranh mình thích nhất là tranh phong cảnh. Một chiếc thuyền nhỏ màu đỏ ở tiền cảnh. Xa phía sau là hai ngọn núi bên hồ. Mình thích bức tranh vì mặt nước trông rất yên bình.'},
q('In the guide’s painting, what looks closest?','Trong tranh vừa nghe, vật gì trông gần nhất?','A red boat','Two mountains|A green tree','Nghe lại từ foreground.','The guide says the boat is in the foreground.'),
q('Why does the guide like the painting?','Vì sao người hướng dẫn thích bức tranh?','The water looks calm.','The sky looks stormy.|The boat looks fast.','Hãy nghe lại câu cuối.','The guide likes the calm water.'),
task('Your gallery tour','Describe a painting you like. What is near you? What is far away?','Hãy tả một bức tranh em thích. Vật gì ở gần? Vật gì ở xa?','There are flowers in the foreground and hills in the background.','Có những bông hoa ở tiền cảnh và những ngọn đồi ở hậu cảnh.')],
[
story('A storm at sea','Harry and his dad are fishing when the sky turns dark. Waves rock the boat for an hour. When the sea is calm again, Harry feels cold, wet and excited.','Harry và bố đang câu cá thì trời tối sầm. Sóng làm thuyền chao đảo suốt một giờ. Khi biển lặng trở lại, Harry thấy lạnh, ướt nhưng rất hào hứng.'),
q('How long does the storm last?','Cơn bão kéo dài bao lâu?','An hour','A day|A minute','Sóng làm thuyền chao đảo trong bao lâu?','The waves rock the boat for an hour.'),
story('A new speaker','“Can you see the shore?” asked Harry.\n“Yes, I can,” said Dad.\nStart a new line when a different person speaks.','“Bố có thấy bờ không?” Harry hỏi.\n“Có, bố thấy,” bố đáp.\nKhi đổi người nói, hãy xuống dòng.'),
q('Harry speaks. Then Dad replies. Where does Dad’s answer start?','Harry nói rồi bố trả lời. Câu trả lời của bố bắt đầu ở đâu?','On a new line','In the same quotation marks|Before Harry’s question','Mỗi lần đổi người nói, hãy xuống dòng.','A new speaker starts a new line.'),
story('Inside the marks','“Are we safe?” asked Harry nervously.\nKeep the question mark inside the quotation marks. The word nervously tells us how Harry speaks.','“Chúng ta an toàn chứ?” Harry lo lắng hỏi.\nĐặt dấu hỏi bên trong ngoặc kép. Trạng từ nervously cho biết Harry hỏi với tâm trạng thế nào.'),
q('Which line is punctuated correctly?','Câu nào đặt dấu câu đúng?','“Can you swim?” asked Mia.','“Can you swim”? asked Mia.|“Can you swim? asked Mia.”','Chỉ đặt lời nói và dấu hỏi bên trong ngoặc kép.','Put the question mark before the closing quotation mark.'),
q('“I’m scared,” said Jo quietly. Which word tells us how Jo spoke?','Từ nào cho biết Jo nói như thế nào?','quietly','scared|said','Tìm trạng từ bổ nghĩa cho said.','Quietly describes how Jo spoke.'),
{...task('Write the next two lines','The boat is safe. Write what Harry says and how Dad answers. Give each speaker a new line.','Thuyền đã an toàn. Viết lời Harry và câu trả lời của bố. Mỗi người nói một dòng.','“Can we go home?” asked Harry.\n“Of course,” said Dad gently.','“Mình về nhà được chưa bố?” Harry hỏi.\n“Được chứ,” bố nhẹ nhàng đáp.'),write:true}],
[
q('What is the theme of the club mural?','Tranh tường của câu lạc bộ có chủ đề gì?','Around the world','Sports day|Life at school','Hãy nhớ lại lời của Fin về các nước.','Fin chooses Around the world.'),
q('Where can you visit a collection of paintings?','Em có thể xem một bộ sưu tập tranh ở đâu?','An art gallery','A portrait|A sculpture','Tìm từ chỉ một địa điểm.','An art gallery is a place to see art.'),
q('What is the opposite of possible?','Từ trái nghĩa với possible là gì?','impossible','unpossible|impatient','Thêm tiền tố im-.','Keep possible and add im- in front.'),
q('Which word means “not polite”?','Từ nào có nghĩa là không lịch sự?','impolite','unpolite|unpopular','Dùng cùng tiền tố với impossible.','Impolite is the opposite of polite.'),
q('“I’ve dropped my pencils!” Offer to help right now.','“Mình làm rơi bút chì rồi!” Hãy ngỏ ý giúp ngay.','I’ll pick them up.','I’ll picking them up.|I’ll to pick them up.','Sau will dùng động từ nguyên mẫu.','I’ll + pick is a quick offer.'),
q('We bought our supplies yesterday. We ___ paint the wall.','Hôm qua chúng mình đã mua dụng cụ. Chúng mình dự định sơn tường.','are going to','am going to|are going','Kế hoạch đã có trước. Dùng we are.','We are going to paint the wall.'),
q('Use the present progressive. We ___ our teacher at 4:30 tomorrow.','Dùng thì hiện tại tiếp diễn cho cuộc hẹn với giáo viên lúc 4 giờ 30 ngày mai.','are meeting','is meeting|are meet','We + are + động từ thêm -ing.','We are meeting our teacher at 4:30 tomorrow.'),
q('Who brings Max and Ryan home?','Ai đưa Max và Ryan về nhà?','Ryan’s brother','Max’s teacher|Ryan’s dad','Đó là chủ chiếc thuyền.','Ryan’s brother finds them.'),
q('What keeps a boat from floating away?','Làm gì để thuyền không trôi đi?','Tie it up.','Stare at it.|Paint it blue.','Em cần một sợi dây.','Tie the boat to something secure.'),
q('Which line is ready for your story?','Câu nào đã viết đúng để đưa vào truyện?','“Land!” shouted Max.','“Land”! shouted Max.|“Land! shouted Max.”','Dấu chấm than nằm bên trong ngoặc kép.','Only the spoken words and their punctuation go inside the quotation marks.')]];
lessons.forEach((items,i)=>items.forEach((s,j)=>{s.id=i+'-'+j;s.lesson=i}));
const bank=lessons.flat().filter(s=>s.kind==='quiz');
const sentences=[
['We|are going to|paint|a mural.','Chúng mình dự định vẽ tranh tường.'],
['I’ll|help|you|now.','Mình sẽ giúp bạn ngay.'],
['What|are|you|doing|tomorrow?','Ngày mai bạn làm gì?'],
['She|isn’t|coming|on Sunday.','Bạn ấy sẽ không đến vào Chủ nhật.'],
['The boat|is|in the|foreground.','Chiếc thuyền nằm ở tiền cảnh.'],
['“Where|is|the boat?”|asked Max.','“Thuyền ở đâu rồi?” Max hỏi.']
];
