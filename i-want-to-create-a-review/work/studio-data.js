const studios=[
 ['Club story','Which idea will you choose for the club wall?','Em sẽ chọn ý tưởng nào cho bức tường của câu lạc bộ?'],
 ['Art words','Learn eight art words and make six opposites.','Học tám từ về mỹ thuật và tạo sáu từ trái nghĩa.'],
 ['Future plans','Did you plan it earlier or decide just now?','Em đã dự định từ trước hay vừa mới quyết định?'],
 ['Our calendar','Make a plan with a friend and agree on a time.','Lên kế hoạch với bạn và hẹn giờ gặp nhau.'],
 ['Island Adventure','How will Max and Ryan get home?','Max và Ryan sẽ về nhà bằng cách nào?'],
 ['Listen & talk','Listen to a gallery guide. Then describe your own painting.','Nghe hướng dẫn viên rồi miêu tả tranh của em.'],
 ['Story writing','Give each speaker a voice and a new line.','Viết lời thoại của mỗi nhân vật trên một dòng riêng.'],
 ['Big review','Revisit the seven lessons and take the final quiz.','Ôn lại bảy bài rồi làm bài kiểm tra cuối.']
];
const ideaNames=['Libby','Ed','Kate'];
const voices=[
 ['Let’s paint animals from different countries!','Mình vẽ động vật ở nhiều nước nhé!'],
 ['How about portraits of famous people?','Hay là vẽ chân dung người nổi tiếng?'],
 ['Why don’t we paint flags or maps?','Sao chúng mình không vẽ cờ hoặc bản đồ nhỉ?']
];
const sentenceOptions=[
 [['My plan','Offer help'],['paint a mural','carry the boxes','clean the brushes']],
 [['We','She','They'],['meet Linh','take the bus','visit the gallery'],['at nine','at noon','at four']]
];
function sentence(n,x,y,z){
 const act=sentenceOptions[n][1][y];
 if(!n)return [[x?'I’ll':'I’m going to',act+'.'],(x?'Mình sẽ giúp ':'Mình dự định ')+['vẽ tranh tường.','mang các hộp.','rửa cọ.'][y]];
 return [[['We’re','She’s','They’re'][x],['meeting Linh','taking the bus','visiting the gallery'][y],sentenceOptions[1][2][z]+' tomorrow.'],['Chúng mình','Bạn ấy','Họ'][x]+' sẽ '+['gặp Linh','đi xe buýt','đến phòng tranh'][y]+' lúc '+['9 giờ','12 giờ trưa','4 giờ'][z]+' ngày mai.'];
}
const traps=[
 ['I’ll to help you.','I’ll help you.','Use the base verb after will.','Sau will dùng động từ nguyên mẫu không có to.'],
 ['She meeting Linh tomorrow.','She’s meeting Linh tomorrow.','Use am, is or are before the -ing form.','Thêm am, is hoặc are trước động từ có đuôi -ing.'],
 ['“Are you OK”? asked Dad.','“Are you OK?” asked Dad.','The question mark belongs inside the quotation marks.','Đặt dấu hỏi trong ngoặc kép.']
];
const sequence=['The cousins row to the island.','They explore the caves.','They find the boat is missing.','Ryan’s brother spots the smoke.'];
const recap=[
 ['A mural covers a wall.','Tranh tường được vẽ trên tường.'],
 ['A portrait shows a person. A landscape shows a place.','Tranh chân dung vẽ người. Tranh phong cảnh vẽ cảnh vật.'],
 ['A plan: I’m going to paint. An offer: I’ll help!','Dự định: Mình định vẽ. Đề nghị: Mình sẽ giúp!'],
 ['We’re meeting Linh at 9:30 tomorrow.','Ngày mai chúng mình gặp Linh lúc 9 giờ 30.'],
 ['The boat floats away. Smoke helps the boys get home.','Thuyền trôi đi. Khói giúp hai bạn được đón về.'],
 ['What can you see in the foreground?','Em nhìn thấy gì ở tiền cảnh?'],
 ['“Are we safe?” asked Harry nervously.','“Chúng ta an toàn chứ?” Harry lo lắng hỏi.']
];
const spellWords=[...art,...island,...pairs.map(([p,n,v,w])=>[n,w,'Opposite of '+p])];
