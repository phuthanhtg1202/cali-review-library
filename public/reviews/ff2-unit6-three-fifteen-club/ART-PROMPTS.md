# The 3:15 Club: prompt tạo ảnh (Family and Friends 2, Unit 6)

Trang đang dùng **42 ảnh tạm** (khung có ghi tên file) trong `assets/img/`. Bạn generate theo prompt bên dưới, đặt **đúng tên file**,
rồi gửi lại cho mình (PNG hoặc JPG đều được). Mình sẽ đổi sang WebP, nén và gắn vào trang. Nếu bạn tự thay thì xuất đúng kích thước và lưu WebP cùng tên.

## Cách làm để nhân vật giống nhau giữa các ảnh

1. Tạo trước **bảng nhân vật** bằng prompt ở dưới (ảnh này không đưa vào trang).
2. Mỗi lần generate, đính kèm ảnh bảng nhân vật làm ảnh tham chiếu (reference), thêm câu *"Use exactly the characters in the attached sheet."*, rồi dán prompt.
3. Ảnh bìa và ảnh nền: 16:9. Ảnh truyện: 16:9. Ảnh từ: 4:3. `hoot`: 3:4, nền trong suốt (nếu công cụ không làm được thì nền trắng trơn, mình tách nền).
4. Ảnh từ là ảnh câu hỏi: nhìn vào mà không đoán ra ngay hoạt động thì tạo lại. Ảnh "không làm" (`no-tv`, `no-music`, `no-swim`) phải thấy rõ cử chỉ **không**.
5. Không để chữ hay số xuất hiện trong ảnh (kể cả trên sách, lịch, màn hình).

Nên làm trước: `hero`, 4 ảnh `read-*`, 13 ảnh hoạt động, rồi đến bìa và truyện.

### Bảng nhân vật

```text
Character reference sheet on a plain cream background, each character standing full body, front view, evenly spaced, from left to right: (1) Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers. (2) Kai, an 8-year-old boy with tan skin, short spiky black hair, round black glasses, a mustard-yellow hoodie, navy shorts, blue sneakers. (3) Zoe, an 8-year-old girl with dark brown skin, two round puff buns, a coral cardigan over a sky-blue dress, white sneakers. (4) Theo, an 8-year-old boy with fair skin, wavy chestnut hair, a blue-and-white striped T-shirt, olive shorts, brown shoes. (5) Mom, a friendly woman with light brown skin, black hair in a low bun and a lavender apron. (6) Dad, a friendly man with short brown hair, a trimmed beard and a forest-green shirt. (7) Grandma, a kind old woman with silver hair in a bun, round glasses and a teal cardigan. (8) Hoot, a small round owl with warm brown and cream feathers, big amber eyes and a tiny red key on a string round its neck. Consistent proportions, the owl about knee-high to the children. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

## 1. Ảnh bìa và ảnh nền lớn

### `hero.webp` · 1920×1080 (16:9)

*Dùng cho:* Màn hình đầu trang và trang bắt đầu trình chiếu

```text
A late afternoon in a green garden. A cosy wooden tree house in a big old oak tree, with a plank ladder, a round window, a little red flag on the roof and a wooden door with a round brass knob stands on the right half of the picture. Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, climbs the ladder and looks back smiling; Kai, an 8-year-old boy with tan skin, short spiky black hair, round black glasses, a mustard-yellow hoodie, navy shorts, blue sneakers, stands at the foot of the ladder with a school backpack; Zoe, an 8-year-old girl with dark brown skin, two round puff buns, a coral cardigan over a sky-blue dress, white sneakers, waves from the round window; Theo, an 8-year-old boy with fair skin, wavy chestnut hair, a blue-and-white striped T-shirt, olive shorts, brown shoes, runs up the path with a towel over his shoulder. Hoot, a small round owl with warm brown and cream feathers, big amber eyes and a tiny red key on a string round its neck, sits on a branch above the door. Keep the lower-left third of the picture calm (only grass and path) because the title sits there; keep every face fully visible. Wide 16:9. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `cover-1.webp` · 1920×1080 (16:9)

*Dùng cho:* Bìa trình chiếu bài 1: After school

```text
Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, and Kai, an 8-year-old boy with tan skin, short spiky black hair, round black glasses, a mustard-yellow hoodie, navy shorts, blue sneakers, walk out of a school gate with backpacks; she points happily towards a tree house far away on a hill, he shrugs and holds a small violin case. Keep the lower-left third calm and uncluttered; keep every face fully visible, well inside the frame. Wide 16:9. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `cover-2.webp` · 1920×1080 (16:9)

*Dùng cho:* Bìa trình chiếu bài 2: I do, I don't

```text
Zoe, an 8-year-old girl with dark brown skin, two round puff buns, a coral cardigan over a sky-blue dress, white sneakers, stands under the tree house holding a big blank wall calendar, giving a thumbs up with one hand; Theo, an 8-year-old boy with fair skin, wavy chestnut hair, a blue-and-white striped T-shirt, olive shorts, brown shoes, beside her gives a thumbs down with a funny face; a switched-off television sits on a stool. Keep the lower-left third calm and uncluttered; keep every face fully visible, well inside the frame. Wide 16:9. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `cover-3.webp` · 1920×1080 (16:9)

*Dùng cho:* Bìa bài 3 và bài vè 3:15

```text
Inside the tree house: Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, reads a book, Kai, an 8-year-old boy with tan skin, short spiky black hair, round black glasses, a mustard-yellow hoodie, navy shorts, blue sneakers, listens to music with big headphones, Zoe, an 8-year-old girl with dark brown skin, two round puff buns, a coral cardigan over a sky-blue dress, white sneakers, types an email on a small tablet, Theo, an 8-year-old boy with fair skin, wavy chestnut hair, a blue-and-white striped T-shirt, olive shorts, brown shoes, claps and sings. Keep the lower-left third calm and uncluttered; keep every face fully visible, well inside the frame. Wide 16:9. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `cover-4.webp` · 1920×1080 (16:9)

*Dùng cho:* Bìa bài 4 và bài vè fl, pl, bl

```text
A picnic under the oak tree: a big blue blanket, a white plate full of purple plums, a jar with one pink flower, and a small orange flag flying from the tree house. Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, and Zoe, an 8-year-old girl with dark brown skin, two round puff buns, a coral cardigan over a sky-blue dress, white sneakers, sit on the blanket. Keep the lower-left third calm and uncluttered; keep every face fully visible, well inside the frame. Wide 16:9. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `cover-5.webp` · 1920×1080 (16:9)

*Dùng cho:* Bìa trình chiếu bài 5: Four club friends

```text
Four children sit side by side on the wooden deck of the tree house, legs hanging down: Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, holding a drawing, Kai, an 8-year-old boy with tan skin, short spiky black hair, round black glasses, a mustard-yellow hoodie, navy shorts, blue sneakers, holding a soccer ball, Zoe, an 8-year-old girl with dark brown skin, two round puff buns, a coral cardigan over a sky-blue dress, white sneakers, holding a storybook, Theo, an 8-year-old boy with fair skin, wavy chestnut hair, a blue-and-white striped T-shirt, olive shorts, brown shoes, holding a tennis racket. Keep the lower-left third calm and uncluttered; keep every face fully visible, well inside the frame. Wide 16:9. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `cover-6.webp` · 1920×1080 (16:9)

*Dùng cho:* Bìa trình chiếu bài 6: What do you do?

```text
Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, Kai, an 8-year-old boy with tan skin, short spiky black hair, round black glasses, a mustard-yellow hoodie, navy shorts, blue sneakers, Zoe, an 8-year-old girl with dark brown skin, two round puff buns, a coral cardigan over a sky-blue dress, white sneakers, and Theo, an 8-year-old boy with fair skin, wavy chestnut hair, a blue-and-white striped T-shirt, olive shorts, brown shoes, sit in a circle inside the tree house; one of them speaks with an open hand while the others listen; Hoot, a small round owl with warm brown and cream feathers, big amber eyes and a tiny red key on a string round its neck, listens too. Keep the lower-left third calm and uncluttered; keep every face fully visible, well inside the frame. Wide 16:9. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `cover-big.webp` · 1920×1080 (16:9)

*Dùng cho:* Bìa ôn tập cả bài và ảnh khi mở được cửa nhà cây

```text
A cosy wooden tree house in a big old oak tree, with a plank ladder, a round window, a little red flag on the roof and a wooden door with a round brass knob at sunset with the door wide open and warm yellow light inside; Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, Kai, an 8-year-old boy with tan skin, short spiky black hair, round black glasses, a mustard-yellow hoodie, navy shorts, blue sneakers, Zoe, an 8-year-old girl with dark brown skin, two round puff buns, a coral cardigan over a sky-blue dress, white sneakers, and Theo, an 8-year-old boy with fair skin, wavy chestnut hair, a blue-and-white striped T-shirt, olive shorts, brown shoes, cheer on the deck with arms up; Hoot, a small round owl with warm brown and cream feathers, big amber eyes and a tiny red key on a string round its neck, flies above them. Keep the lower-left third calm and uncluttered; keep every face fully visible, well inside the frame. Wide 16:9. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

## 2. Nhân vật dẫn đường

### `hoot.webp` · 900×1200 (3:4)

*Dùng cho:* Lời chào của cú Hoot ở bài 1

```text
Full body of Hoot, a small round owl with warm brown and cream feathers, big amber eyes and a tiny red key on a string round its neck, standing, facing the viewer, one wing raised in a friendly wave. Plain white background (or transparent), nothing else, a small soft shadow under the feet. 3:4. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, no background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

## 3. Truyện bài 1: The door in the tree (5 tranh)

### `story-1.webp` · 1600×900 (16:9)

*Dùng cho:* Bài 1, truyện tranh 1

```text
Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, stands at the foot of the ladder looking up at a cosy wooden tree house in a big old oak tree, with a plank ladder, a round window, a little red flag on the roof and a wooden door with a round brass knob; its door is closed. Hoot, a small round owl with warm brown and cream feathers, big amber eyes and a tiny red key on a string round its neck, sits on the branch next to the door and speaks to her. 16:9. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `story-2.webp` · 1600×900 (16:9)

*Dùng cho:* Bài 1, truyện tranh 2

```text
Kai, an 8-year-old boy with tan skin, short spiky black hair, round black glasses, a mustard-yellow hoodie, navy shorts, blue sneakers, holds a small violin case and shakes his head with a sorry smile; Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, faces him, hopeful, in the garden. 16:9. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `story-3.webp` · 1600×900 (16:9)

*Dùng cho:* Bài 1, truyện tranh 3

```text
Zoe, an 8-year-old girl with dark brown skin, two round puff buns, a coral cardigan over a sky-blue dress, white sneakers, stands at a little garden gate waving, a basket of fruit in her hand; Grandma, a kind old woman with silver hair in a bun, round glasses and a teal cardigan, stands behind her at the house door; Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, is on the path outside the gate. 16:9. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `story-4.webp` · 1600×900 (16:9)

*Dùng cho:* Bài 1, truyện tranh 4

```text
Theo, an 8-year-old boy with fair skin, wavy chestnut hair, a blue-and-white striped T-shirt, olive shorts, brown shoes, stands beside a blue swimming pool with a towel round his neck, smiling and pointing to himself with his thumb; Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, is happy and excited next to him. 16:9. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `story-5.webp` · 1600×900 (16:9)

*Dùng cho:* Bài 1, truyện tranh 5

```text
Inside the open tree house Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, Kai, an 8-year-old boy with tan skin, short spiky black hair, round black glasses, a mustard-yellow hoodie, navy shorts, blue sneakers, Zoe, an 8-year-old girl with dark brown skin, two round puff buns, a coral cardigan over a sky-blue dress, white sneakers, and Theo, an 8-year-old boy with fair skin, wavy chestnut hair, a blue-and-white striped T-shirt, olive shorts, brown shoes, sit together laughing and playing a board game; Hoot, a small round owl with warm brown and cream feathers, big amber eyes and a tiny red key on a string round its neck, stands in the open doorway with wings spread in welcome. 16:9. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

## 4. Ảnh từ vựng và ảnh hoạt động (nhìn vào phải đoán ra ngay)

### `help-mom.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 1, 2, 6, câu hỏi, trò chơi

```text
Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, helps Mom, a friendly woman with light brown skin, black hair in a low bun and a lavender apron: the girl dries a plate with a cloth while her mom washes dishes at a kitchen sink. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `homework.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 1, 2, câu hỏi, trò chơi

```text
Kai, an 8-year-old boy with tan skin, short spiky black hair, round black glasses, a mustard-yellow hoodie, navy shorts, blue sneakers, does homework at a desk: writing in an open notebook with a pencil, a school bag beside the chair, a desk lamp. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `grandma.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 1, 2, câu hỏi, trò chơi

```text
Zoe, an 8-year-old girl with dark brown skin, two round puff buns, a coral cardigan over a sky-blue dress, white sneakers, hugs Grandma, a kind old woman with silver hair in a bun, round glasses and a teal cardigan, at the open front door of the grandma's small house, holding a little basket. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `swimming.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 1, 2, 6, câu hỏi, trò chơi

```text
Theo, an 8-year-old boy with fair skin, wavy chestnut hair, a blue-and-white striped T-shirt, olive shorts, brown shoes, swims in a bright blue pool with swimming goggles, arm raised in a front-crawl stroke, splashes around him. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `music-lesson.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 1, câu hỏi, trò chơi

```text
Kai, an 8-year-old boy with tan skin, short spiky black hair, round black glasses, a mustard-yellow hoodie, navy shorts, blue sneakers, has a violin lesson: he plays a small violin while a music teacher, a woman with short grey hair, shows him how; a music stand with a blank page. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `watch-tv.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 1, 2, 6, câu hỏi, trò chơi

```text
Theo, an 8-year-old boy with fair skin, wavy chestnut hair, a blue-and-white striped T-shirt, olive shorts, brown shoes, sits on a sofa holding a remote control and watching a television that shows a colourful cartoon fish. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `no-tv.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 2: I don't watch TV

```text
Zoe, an 8-year-old girl with dark brown skin, two round puff buns, a coral cardigan over a sky-blue dress, white sneakers, stands next to a television with a completely black switched-off screen, shaking her head and holding up both hands in a clear 'no' gesture. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `no-music.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 2: I don't have a music lesson

```text
Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, shakes her head with crossed arms in front of her (a clear 'no' gesture) beside a closed violin case lying on a chair. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `no-swim.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 2: I don't go swimming

```text
Theo, an 8-year-old boy with fair skin, wavy chestnut hair, a blue-and-white striped T-shirt, olive shorts, brown shoes, fully dressed, stands a step away from a swimming pool, shaking his head and holding up one hand in a clear 'no' gesture, his dry towel folded on a bench. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `listen-music.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 3, câu hỏi, trò chơi

```text
Kai, an 8-year-old boy with tan skin, short spiky black hair, round black glasses, a mustard-yellow hoodie, navy shorts, blue sneakers, listens to music with big red headphones, eyes closed and smiling, small drawn music notes shapes floating around him. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `play-friends.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 1, 3, 6, câu hỏi, trò chơi

```text
Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, Zoe, an 8-year-old girl with dark brown skin, two round puff buns, a coral cardigan over a sky-blue dress, white sneakers, and Theo, an 8-year-old boy with fair skin, wavy chestnut hair, a blue-and-white striped T-shirt, olive shorts, brown shoes, play together with a big red-and-white ball on the grass, all laughing. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `read-book.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 3, 6, câu hỏi, trò chơi

```text
Zoe, an 8-year-old girl with dark brown skin, two round puff buns, a coral cardigan over a sky-blue dress, white sneakers, sits against a tree trunk reading a big open book with a picture of a whale, no writing on the pages. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `write-email.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 3, 6, câu hỏi, trò chơi

```text
Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, types on a small laptop at a table; a big paper-envelope shape flies out of the screen to show she is sending an email. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

## 5. Bài 4: từ có âm fl, pl, bl

### `flower.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 4, câu hỏi

```text
One big pink flower with a yellow centre and two green leaves. Plain soft cream background, the object very large, centred and very easy to name, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `flag.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 4, câu hỏi

```text
One orange flag waving on a wooden pole. Plain soft cream background, the object very large, centred and very easy to name, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `plum.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 4, câu hỏi

```text
One ripe purple plum with a small leaf. Plain soft cream background, the object very large, centred and very easy to name, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `plate.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 4, câu hỏi

```text
One empty round white plate with a thin orange rim, seen slightly from above. Plain soft cream background, the object very large, centred and very easy to name, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `blanket.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 4, câu hỏi

```text
One folded soft blue blanket with fringed edges. Plain soft cream background, the object very large, centred and very easy to name, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `blue.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 4 (từ 'blue')

```text
A large round patch of blue colour scribbled with a colored pencil, one solid bright blue, nothing else. Plain soft cream background, the object very large, centred and very easy to name, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

## 6. Bài 5 và 6: hoạt động thêm

### `act-draw.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 3, 5, câu hỏi

```text
Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, draws a picture of a rainbow and a house with crayons on a big sheet of paper on the floor. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `act-soccer.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 3, 5, 6, câu hỏi

```text
Kai, an 8-year-old boy with tan skin, short spiky black hair, round black glasses, a mustard-yellow hoodie, navy shorts, blue sneakers, kicks a black-and-white soccer ball on green grass with a small goal behind. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `act-bike.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 5, 6, câu hỏi, trò chơi

```text
Kai, an 8-year-old boy with tan skin, short spiky black hair, round black glasses, a mustard-yellow hoodie, navy shorts, blue sneakers, wearing a helmet, rides a red bicycle along a park path, side view, the whole bike visible. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `act-tennis.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 5

```text
Theo, an 8-year-old boy with fair skin, wavy chestnut hair, a blue-and-white striped T-shirt, olive shorts, brown shoes, swings a tennis racket to hit a yellow ball on a small tennis court with a net. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `act-skate.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 5

```text
Zoe, an 8-year-old girl with dark brown skin, two round puff buns, a coral cardigan over a sky-blue dress, white sneakers, wearing a helmet and knee pads, glides on red roller skates in a park, arms out for balance. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

## 7. Bài 5: bốn bạn trong bài đọc (cũng dùng cho trò 'cửa câu lạc bộ')

### `read-nina.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 5 đoạn Nina, cửa câu lạc bộ

```text
Nina, an 8-year-old girl with light brown skin, a chin-length black bob with one yellow star hair clip, green dungarees over a white T-shirt with thin red stripes, red sneakers, sits at a desk with a closed homework notebook beside her and happily colours a drawing with colored pencils. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `read-kai.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 5 đoạn Kai, cửa câu lạc bộ

```text
Kai, an 8-year-old boy with tan skin, short spiky black hair, round black glasses, a mustard-yellow hoodie, navy shorts, blue sneakers, stands in a park with one hand on his red bicycle and a soccer ball under his foot. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `read-zoe.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 5 đoạn Zoe, cửa câu lạc bộ

```text
Zoe, an 8-year-old girl with dark brown skin, two round puff buns, a coral cardigan over a sky-blue dress, white sneakers, helps Dad, a friendly man with short brown hair, a trimmed beard and a forest-green shirt, water plants in the garden, a storybook and a notebook lie on a bench beside them. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```

### `read-theo.webp` · 1200×900 (4:3)

*Dùng cho:* Bài 5 đoạn Theo, cửa câu lạc bộ

```text
Theo, an 8-year-old boy with fair skin, wavy chestnut hair, a blue-and-white striped T-shirt, olive shorts, brown shoes, stands smiling with swimming goggles on his forehead and a tennis racket in his hand, a small calendar page with no writing behind him. One clear action, the child filling most of the frame, face visible, 4:3. Children's picture-book illustration drawn in colored pencils: visible soft pencil strokes and hatching, warm cream paper grain, rich layered colours (walnut brown, warm orange, leaf lime, red pencil, sky blue), gentle outlines, soft late-afternoon light, friendly rounded characters with large expressive eyes, simple uncluttered background, clear main subject. No text, no letters, no numbers, no logos, no watermarks, no borders, no drawing tools in the picture.
```
