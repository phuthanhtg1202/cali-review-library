# Happy Camp: prompt tạo ảnh (Family and Friends 2, Unit 2)

Trang đang dùng 53 ảnh tạm (khung có ghi tên file). Bạn generate theo prompt bên dưới, đặt **đúng tên file**, rồi gửi lại cho mình (PNG hoặc JPG đều được). Mình sẽ đổi sang WebP, nén và gắn vào trang.

14 hình phân số của bài 7 (`frac-*`, `shape-*`) đã vẽ bằng code để các phần bằng nhau chính xác, **không cần generate**.

## Cách làm để nhân vật giống nhau giữa các ảnh

1. Tạo trước **bảng nhân vật** bằng prompt ở dưới.
2. Mỗi lần generate, đính kèm ảnh bảng nhân vật làm ảnh tham chiếu (reference), rồi dán prompt.
3. Ảnh bìa và ảnh nền lớn: 16:9. Ảnh từ và cảm xúc: 4:3. `mia-guide`: 3:4, nền trong suốt (nếu công cụ không làm được thì nền trắng trơn, mình tách nền).
4. Ảnh cảm xúc là ảnh câu hỏi: nếu nhìn vào không đoán ra ngay cảm xúc thì tạo lại.

### Bảng nhân vật (không đưa vào trang)

```text
Character reference sheet on a plain cream background, each character standing full body, front view, evenly spaced, from left to right: (1) Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots. (2) Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers. (3) Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals. (4) Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals. (5) Ms. Chen, a friendly camp teacher with a short black bob, round glasses, a sage-green shirt, a cream cardigan, beige trousers and red sneakers. Consistent proportions, the twins clearly smaller than Mia and Ben. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

## 1. Ảnh bìa và ảnh nền lớn

### `hero.webp` · 1920×1080

*Dùng cho:* Màn hình đầu trang và slide mở đầu

```text
A sunny morning at a pine-forest campsite. Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots, and Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers, set up a coral-orange ridge tent while the small twins: Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals watch and laugh. A small lake and mountains far behind. The children are placed in the right two thirds of the picture. Keep the lower-left third of the picture calm and uncluttered; keep every face fully visible, well inside the frame. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `cover-1.webp` · 1920×1080

*Dùng cho:* Trình chiếu bài 1: How do you feel?

```text
Morning at the campsite. Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots, kneels and smiles at the small twins: Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals, one hand on her own heart as if asking how they feel. Keep the lower-left third of the picture calm and uncluttered; keep every face fully visible, well inside the frame. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `cover-2.webp` · 1920×1080

*Dùng cho:* Trình chiếu bài 2: We're / They're

```text
Four children stand arm in arm in front of two tents: Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots; Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers; Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals. All four are smiling. Keep the lower-left third of the picture calm and uncluttered; keep every face fully visible, well inside the frame. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `cover-3.webp` · 1920×1080

*Dùng cho:* Trình chiếu bài 3 và bài vè cảm xúc

```text
Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots, and Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers, sing and do actions around a wooden picnic table: she stamps one foot with a playful frown, he hugs himself; the small twins: Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals clap along. Keep the lower-left third of the picture calm and uncluttered; keep every face fully visible, well inside the frame. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `cover-4.webp` · 1920×1080

*Dùng cho:* Trình chiếu bài 4 và bài vè ch, sh, th

```text
Ms. Chen, a friendly camp teacher with a short black bob, round glasses, a sage-green shirt, a cream cardigan, beige trousers and red sneakers, sits on a tiny wooden camp chair beside a shallow clear stream where an orange fish swims; a pair of red children's sneakers rests on a flat rock; Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots, and Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers, point at the fish. Keep the lower-left third of the picture calm and uncluttered; keep every face fully visible, well inside the frame. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `cover-5.webp` · 1920×1080

*Dùng cho:* Trình chiếu bài 5: My feelings

```text
Golden late afternoon. Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots, sits under a big pine tree hugging a closed notebook with a plain cover, looking thoughtful and calm, a soft smile. Keep the lower-left third of the picture calm and uncluttered; keep every face fully visible, well inside the frame. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `cover-6.webp` · 1920×1080

*Dùng cho:* Trình chiếu bài 6: Is he sad?

```text
At the start of a low little wooden footbridge over a stream, Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers, holds his hands together and looks nervous; Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots, leans toward him kindly, as if asking a question. Keep the lower-left third of the picture calm and uncluttered; keep every face fully visible, well inside the frame. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `cover-7.webp` · 1920×1080

*Dùng cho:* Trình chiếu bài 7: Math time

```text
A picnic blanket on the grass with a round watermelon slice cut into four equal quarters. Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots, Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers, and the small twins: Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals sit around it, each reaching for one piece. Keep the lower-left third of the picture calm and uncluttered; keep every face fully visible, well inside the frame. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `cover-big.webp` · 1920×1080

*Dùng cho:* Ôn tập lớn và màn kết thúc: lửa trại

```text
Night at the campsite under a violet starry sky. A warm campfire of stacked logs in the middle; Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots; Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers; the small twins: Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals; and Ms. Chen, a friendly camp teacher with a short black bob, round glasses, a sage-green shirt, a cream cardigan, beige trousers and red sneakers, sit around it, all happy and cosy. Tents softly lit behind. Keep the lower-left third of the picture calm and uncluttered; keep every face fully visible, well inside the frame. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

## 2. Truyện: The twins at camp (đúng thứ tự)

### `story-1.webp` · 1600×900

*Dùng cho:* Khung truyện 1

```text
Sunny morning. Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots, and Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers, arrive at the campsite carrying backpacks; the small twins: Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals stand between them, smiling shyly. Ben waves at the twins. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `story-2.webp` · 1600×900

*Dùng cho:* Khung truyện 2: hai bé buồn vì nóng

```text
Under a very bright hot sun, the small twins: Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals sit on the grass crying, red-cheeked and sweating. Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots, holds a folded blanket and looks worried; Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers, points up at the sun. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `story-3.webp` · 1600×900

*Dùng cho:* Khung truyện 3: uống nước

```text
In the cool shade of a big pine, Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers, hands a water bottle to Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals, while Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals, is already drinking from another bottle. Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots, watches, relieved. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `story-4.webp` · 1600×900

*Dùng cho:* Khung truyện 4: đói

```text
the small twins: Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals sit at a small picnic table holding up two empty plates with hopeful faces; Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots, walks toward them carrying a tray of watermelon slices. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `story-5.webp` · 1600×900

*Dùng cho:* Khung truyện 5: vui rồi

```text
Outside the coral-orange tent, Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots; Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers; Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals, sit together eating watermelon, all laughing happily. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

## 3. Hai bé sinh đôi: cảm xúc (ảnh câu hỏi, biểu cảm phải thật rõ)

### `twins-hot.webp` · 1200×900

*Dùng cho:* They're hot

```text
the small twins: Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals. Both are very hot: big bright sun, red cheeks, sweat drops, fanning their faces with their hands. Only the twins in the picture, side by side, both showing the same feeling very clearly. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `twins-cold.webp` · 1200×900

*Dùng cho:* They're cold

```text
the small twins: Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals. Both are very cold on a blue evening: shoulders up, hugging their own arms, shivering, little breath clouds. Only the twins in the picture, side by side, both showing the same feeling very clearly. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `twins-hungry.webp` · 1200×900

*Dùng cho:* They're hungry

```text
the small twins: Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals. Both are hungry: one hand on the tummy, the other holding an empty plate, looking at the plates with longing. Only the twins in the picture, side by side, both showing the same feeling very clearly. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `twins-thirsty.webp` · 1200×900

*Dùng cho:* They're thirsty

```text
the small twins: Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals. Both are thirsty: tongues slightly out, holding empty cups turned upside down, tired from the heat. Only the twins in the picture, side by side, both showing the same feeling very clearly. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `twins-happy.webp` · 1200×900

*Dùng cho:* They're happy now

```text
the small twins: Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals. Both are very happy: wide smiles, jumping with arms up on the grass. Only the twins in the picture, side by side, both showing the same feeling very clearly. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `twins-sad.webp` · 1200×900

*Dùng cho:* They're sad

```text
the small twins: Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals. Both are sad: heads down, mouths turned down, one tear each, a deflated balloon on the grass between them. Only the twins in the picture, side by side, both showing the same feeling very clearly. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `twins-scared.webp` · 1200×900

*Dùng cho:* They're scared

```text
the small twins: Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals. Both are scared inside a dim tent at night: wide eyes, holding each other, looking at a big soft shadow of a branch on the tent wall. Gentle, not horror. Only the twins in the picture, side by side, both showing the same feeling very clearly. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `twins-tired.webp` · 1200×900

*Dùng cho:* They're tired

```text
the small twins: Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals. Both are very tired at dusk: big yawns, rubbing their eyes, leaning on each other. Only the twins in the picture, side by side, both showing the same feeling very clearly. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `we-happy.webp` · 1200×900

*Dùng cho:* We're happy

```text
Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots; Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers; Tia, a 4-year-old girl with light tan skin, two tiny black pigtails tied with coral ribbons, a coral-pink T-shirt, white shorts and white sandals; and Teo, Tia's 4-year-old twin brother, with light tan skin, short straight black hair, a sky-blue T-shirt, navy shorts and brown sandals, huddle close and look straight at the viewer with big happy smiles, each pointing a thumb at their own chest, as if saying 'we'. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

## 4. Từng cảm xúc (một bạn một ảnh)

### `hot.webp` · 1200×900

*Dùng cho:* hot, he's hot

```text
Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers. He is very hot: blazing sun, red cheeks, sweat on his forehead, wiping it with his arm and puffing. Only one child in the picture, shown from the knees up, large and centred, the face and the feeling readable at a glance. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `cold.webp` · 1200×900

*Dùng cho:* cold, she's cold

```text
Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots. She is very cold on a blue evening: shivering, hugging her arms tightly, teeth clenched, a little breath cloud. She wears the same clothes plus a short teal scarf. Only one child in the picture, shown from the knees up, large and centred, the face and the feeling readable at a glance. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `hungry.webp` · 1200×900

*Dùng cho:* hungry

```text
Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers. He is hungry: one hand rubbing his tummy, looking down at an empty plate and an empty spoon. Only one child in the picture, shown from the knees up, large and centred, the face and the feeling readable at a glance. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `thirsty.webp` · 1200×900

*Dùng cho:* thirsty, she's thirsty

```text
Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots. She is thirsty: holding an empty water bottle upside down, tongue slightly out, looking at it sadly under a warm sun. Only one child in the picture, shown from the knees up, large and centred, the face and the feeling readable at a glance. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `happy.webp` · 1200×900

*Dùng cho:* happy, she's happy

```text
Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots. She is very happy: a huge open smile, eyes shining, both hands up. Only one child in the picture, shown from the knees up, large and centred, the face and the feeling readable at a glance. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `sad.webp` · 1200×900

*Dùng cho:* sad

```text
Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers. He is sad: head down, mouth turned down, a tear on his cheek, holding a torn kite. Only one child in the picture, shown from the knees up, large and centred, the face and the feeling readable at a glance. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `tired.webp` · 1200×900

*Dùng cho:* tired, he's tired

```text
Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers. He is very tired at dusk: a big yawn, rubbing one eye, a rolled sleeping bag under his arm. Only one child in the picture, shown from the knees up, large and centred, the face and the feeling readable at a glance. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `angry.webp` · 1200×900

*Dùng cho:* angry

```text
Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots. She is angry: eyebrows drawn down, cheeks puffed, fists clenched, stamping one boot hard so a little dust flies up; a knocked-over tower of pebbles beside her. Angry but not frightening. Only one child in the picture, shown from the knees up, large and centred, the face and the feeling readable at a glance. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `scared.webp` · 1200×900

*Dùng cho:* scared, he's scared

```text
Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers. He is scared inside a dim tent at night: wide eyes, knees close, hugging himself, looking at a big soft shadow of a branch on the tent wall. Gentle, not horror. Only one child in the picture, shown from the knees up, large and centred, the face and the feeling readable at a glance. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `brave.webp` · 1200×900

*Dùng cho:* brave

```text
Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots. She is brave: standing tall on a flat rock, chin up, a confident smile, one fist on her chest, holding a lit torch at dusk. Only one child in the picture, shown from the knees up, large and centred, the face and the feeling readable at a glance. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `nervous.webp` · 1200×900

*Dùng cho:* nervous, he's nervous

```text
Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers. He is nervous at the start of a small low wooden footbridge: biting his lip, hands twisting together, eyes on the bridge, one foot hesitating. Only one child in the picture, shown from the knees up, large and centred, the face and the feeling readable at a glance. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

## 5. Từ phonics (bài 4)

### `chair.webp` · 1200×900

*Dùng cho:* chair

```text
A small wooden camp chair with a green canvas seat. A single object, large and centred on a plain warm cream background with a soft shadow. No people. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `teacher.webp` · 1200×900

*Dùng cho:* teacher

```text
Ms. Chen, a friendly camp teacher with a short black bob, round glasses, a sage-green shirt, a cream cardigan, beige trousers and red sneakers, standing and smiling, holding a small blank clipboard, a whiteboard on an easel with nothing written on it behind her. One adult only, shown from the knees up. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `shoes.webp` · 1200×900

*Dùng cho:* shoes

```text
A pair of small red sneakers with white laces, side by side. A single object, large and centred on a plain warm cream background with a soft shadow. No people. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `fish.webp` · 1200×900

*Dùng cho:* fish

```text
One cheerful orange fish with a friendly eye, swimming in clear blue water. Only one fish, large and centred, nothing else. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `thumb.webp` · 1200×900

*Dùng cho:* thumb

```text
A child's hand giving a thumbs up, large and centred, anatomically correct with exactly five fingers, a mustard-yellow sleeve at the wrist, plain warm cream background. No face, only the hand. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `bath.webp` · 1200×900

*Dùng cho:* bath

```text
A small white bathtub full of water and fluffy soap bubbles, standing on a wooden deck among pine trees. No people, no toys, no animals. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `fish-bath.webp` · 1200×900

*Dùng cho:* Where's the fish? It's in the bath.

```text
A small white bathtub of clear water seen slightly from above, with one orange toy fish floating in the middle, easy to spot, a few soap bubbles at the edges. No people. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

## 6. Hành động (bài 5)

### `act-smile.webp` · 1200×900

*Dùng cho:* smile

```text
Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers. He gives a calm, warm, closed-mouth smile at the viewer, hands behind his back, sunrise behind him. Only one child in the picture, shown from the knees up, large and centred, the face and the feeling readable at a glance. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `act-laugh.webp` · 1200×900

*Dùng cho:* laugh

```text
Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots. She is laughing hard: head tipped back, eyes squeezed shut, mouth wide open, holding her tummy. Only one child in the picture, shown from the knees up, large and centred, the face and the feeling readable at a glance. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `act-play.webp` · 1200×900

*Dùng cho:* play

```text
Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers. He is playing: kicking a red and white ball on the grass in the sun, full of movement. Only one child in the picture, shown from the knees up, large and centred, the face and the feeling readable at a glance. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `act-cry.webp` · 1200×900

*Dùng cho:* cry

```text
Ben, an 8-year-old boy with medium-brown skin, short curly black hair, a forest-green T-shirt, khaki shorts and blue sneakers. He is crying softly, sitting under a tree, both hands wiping his eyes, tears on his cheeks. Only one child in the picture, shown from the knees up, large and centred, the face and the feeling readable at a glance. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, a pine-forest campsite, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

## 7. Đồ vật giúp hai bé (trò Help the twins)

### `fan.webp` · 1200×900

*Dùng cho:* a fan (khi nóng)

```text
A round paper hand fan with a wooden handle, coral and cream stripes. A single object, large and centred on a plain warm cream background with a soft shadow. No people. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `blanket.webp` · 1200×900

*Dùng cho:* a blanket (khi lạnh)

```text
A thick folded blanket, dusk violet with amber checks. A single object, large and centred on a plain warm cream background with a soft shadow. No people. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `watermelon.webp` · 1200×900

*Dùng cho:* watermelon (khi đói)

```text
A juicy triangle slice of watermelon. A single object, large and centred on a plain warm cream background with a soft shadow. No people. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `water.webp` · 1200×900

*Dùng cho:* water (khi khát)

```text
A clear glass bottle of cold water with a few drops on it, beside a small tin cup. A single object, large and centred on a plain warm cream background with a soft shadow. No people. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `teddy.webp` · 1200×900

*Dùng cho:* a teddy bear (khi buồn)

```text
A soft honey-brown teddy bear sitting, smiling. A single object, large and centred on a plain warm cream background with a soft shadow. No people. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `torch.webp` · 1200×900

*Dùng cho:* a torch (khi sợ)

```text
A chunky amber flashlight switched on, casting a soft beam. A single object, large and centred on a plain warm cream background with a soft shadow. No people. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

### `sleeping-bag.webp` · 1200×900

*Dùng cho:* a sleeping bag (khi mệt)

```text
A pine-green sleeping bag laid open with a small cream pillow. A single object, large and centred on a plain warm cream background with a soft shadow. No people. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, clean uncluttered background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```

## 8. Nhân vật dẫn đường (nền trong suốt)

### `mia-guide.webp` · 900×1200

*Dùng cho:* Mia chào ở đầu trang

```text
Mia, an 8-year-old girl with light tan skin, a round face, big dark-brown eyes, two short black braids, a red bandana around her neck, a mustard-yellow T-shirt, denim dungaree shorts and brown hiking boots, full body, standing, smiling and waving one hand at the viewer. Transparent background (PNG with alpha), no ground, no shadow, no scenery. Soft 3D animated children's film style, rounded friendly characters with large expressive eyes, warm natural light, colours built around dusk violet #75297a, campfire amber #ffb83d, pine green #2f6b4f, coral #ff8f6b, sky blue #9fd6f0 and cream #f7f0e0, transparent background. No text, no letters, no numbers, no logos, no watermarks, no borders.
```
