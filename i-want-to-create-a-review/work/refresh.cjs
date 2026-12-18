const fs=require('fs');
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');
const save=(f,s)=>fs.writeFileSync(f,s);
save('shelf-build.cjs',read('shelf-build.cjs').replace("assigned.json","complete.json").replace(' Ô chưa có tranh đang để trống.',' Chọn “Your turn” để xem gợi ý nói thêm khi có.').replace('Chọn “Your turn” để xem gợi ý nói thêm khi có.', 'Phần “Your turn” gợi ý cách luyện nói thêm.'))
save('shelf.js',read('shelf.js')
.replace("'<h2>Great job!</h2>", "'<h2>'+(r.win||'Great job!')+'</h2>")
.replace("r.meaning+'</p><div class=\"wordBank\">'",`r.meaning+'</p>'+(r.speak?'<aside class="oral"><h3>Your turn</h3><p>'+r.speak+'</p><details><summary lang="vi">Gợi ý tiếng Việt</summary><p lang="vi">'+r.vi+'</p></details></aside>':'')+'<div class="wordBank">'`)
.replace("r.pic+'\">'+label", "r.pic+'\">'+label")
.replace('class="artPanel"><img src="\'+sample.pic+\'" alt="">','class="artPanel"><img src="\'+sample.pic+\'" alt="\'+(sample.id===\'1-5\'?\'A puppy and a red ball below a yellow bench.\':sample.name)+\'">')
.replace("if(e.detail===0)", "if(key==='next'||key==='again'||g.step===3){const ex=document.querySelector('#exercise');if(ex.getBoundingClientRect().top<0)ex.scrollIntoView({block:'start'})}\n if(e.detail===0)"))
save('teacher.html',read('teacher.html')
.replace('19 bài</strong> còn để trống.', '19 bài</strong> có chủ đề hoàn toàn mới.').replace('Chọn tên chủ đề để mở bài Family and Friends.', 'Mỗi bài có một phong cách minh họa riêng. Chọn tên chủ đề để mở bài.')
.replace('<option value="blank">Chưa có chủ đề</option>','<option value="C">Chủ đề mới</option>')
.replace('Tìm tên bài, chủ đề, ngữ pháp…','Tìm tên bài, kiểu tranh, ngữ pháp…')
.replace('Đề xuất dựa trên 56 bài','65 bài có tham khảo ý tưởng từ 56 bài')
.replace('64 bài thử minh họa chủ đề bằng hai câu tương tác. Các ô trống chưa được gán chủ đề.','83 bài thử có câu hỏi trắc nghiệm và phần xếp từ thành câu. 19 chủ đề mới có thêm gợi ý luyện nói.')
.replace('Chủ đề và nguồn PEA','Chủ đề và minh họa')
.replace('x.source,x.ref,x.note','x.medium,x.source,x.ref,x.note')
.replace('<span class="ref">EU ', '<span class="style">'+ "'+x.medium+'" +'</span><span class="ref">EU ')
.replace("return '<tr>'+base+",`if(x.type==='C')return '<tr>'+base+'<td><a class="name" href="'+url+'">'+x.name+'</a><span class="style">'+x.medium+'</span></td><td><span class="kind C">Chủ đề mới</span><span class="status">Bài thử · Luyện nói</span></td><td>'+x.note+'</td></tr>';
 return '<tr>'+base+`)
.replace('all.filter(x=>x.name).length','rows.length').replace(' bài có chủ đề',' bài')
.replace('const all=data.filter(x=>x.b===i);','const all=data.filter(x=>x.b===i);')
.replace("$('#book').onchange=",`if(location.hash==='#original')$('#type').value='C';
$('#book').onchange=`)
.replace("$('#reset').onclick",`$('#type').onchange=()=>{location.hash=$('#type').value==='C'?'original':'';render()};
window.addEventListener('hashchange',()=>{if(location.hash==='#original')$('#type').value='C';else if($('#type').value==='C')$('#type').value='';render()});
$('#reset').onclick`)
.replace("$('#find').value='';render()","$('#find').value='';location.hash='';render()")
.replace('.shy{',`.C{background:#ffe3ef;color:#93225c}
.style{display:block;font-weight:800;font-size:15px;color:#49638a;margin:6px 0}
.thumb img{width:102px;height:102px;border-radius:16px}
@media(max-width:500px){.thumb img{width:88px;height:88px}}
.shy{`))
save('final-test.cjs',read('validate.cjs').replace("'#type','blank'","'#type','C'").replace('stats.questions,64','stats.questions,83);assert.equal(stats.empty,0);assert.deepEqual(stats.defects,[]').replace("check();questions++","if(sample.speak&&!q('aside.oral'))throw Error('no prompt');check();questions++").replace("await p.selectOption('#book','6');","await shot('original');await p.selectOption('#book','6');"))
