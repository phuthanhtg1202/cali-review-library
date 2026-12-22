# Cat Comics: các ảnh cần tạo

Family and Friends 2, Unit 12 “You’re sleeping!”. Mỗi ảnh trong `assets/img/` hiện là **ảnh tạm** ghi tên file.
Tạo từng ảnh theo prompt, xuất đúng kích thước, lưu dạng WebP với **đúng tên file** (ghi đè ảnh tạm). Trang ôn tập và
trình chiếu tự nhận ảnh mới, không phải sửa code.

## Làm theo thứ tự này

1. Tổng cộng **58 ảnh**. Tạo 3 bảng nhân vật (A, B, C) trước. Bảng nhân vật không lưu vào `assets/img/`.
2. Với mỗi prompt có nhân vật, **đính kèm bảng nhân vật tương ứng** làm ảnh tham chiếu để mặt, áo, màu lông giống nhau.
3. Trong ảnh không có chữ, số, bong bóng thoại hay khung truyện (trang web tự vẽ).
4. Đúng số lượng ở `guests` (4 khách) và `cube` (2 khối), vì câu hỏi đếm theo ảnh.
5. `photo-a` và `photo-b` phải cùng bối cảnh: tạo A trước, đính kèm A khi tạo B.
6. Muốn xem sớm thì làm trước: `hero`, `cover-1` đến `cover-6`, `cover-big`, rồi `story-1` đến `story-6`.

## Bảng nhân vật (1920×1080)

### Sheet A: các mèo con

```text
Character reference sheet on a plain white background: 7 characters standing side by side, full body, facing the viewer, evenly spaced, correct relative sizes (kittens small, adults tall). Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap); Tim (a grey tabby boy kitten with round black glasses and a black-and-white striped T-shirt); Billy (a tiny black boy kitten with a white muzzle and white paws and coral red suspenders, often sleepy); Grace (a cream girl kitten with dark brown ears, face mask and tail like a Siamese, and a coral headband); Ben (a brown tabby boy kitten wearing a coral baseball cap); Lily (a pure white girl kitten with a pink flower tucked behind one ear); Mia (a tortoiseshell girl kitten, mottled black and ginger, with two small coral ribbons). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### Sheet B: người lớn

```text
Character reference sheet on a plain white background: 6 characters standing side by side, full body, facing the viewer, evenly spaced, correct relative sizes (kittens small, adults tall). Mom (an adult calico cat, patches of black, ginger and white, wearing a pink apron over a simple dress); Dad (a big adult grey tabby cat in a white shirt with rolled-up sleeves and dark trousers); Aunt May (the bride: a fluffy white adult cat with long lashes, a short veil and a long white wedding dress, holding a small bouquet of pink flowers); Uncle Leo (the groom: an adult ginger tabby cat in a dark suit with a pink flower on the lapel); Grandma (an older silver-grey cat with small oval spectacles and a pink shawl); Grandpa (an old grey cat with a long white moustache and a black waistcoat). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### Sheet C: nhà Bella

```text
Character reference sheet on a plain white background: 4 characters standing side by side, full body, facing the viewer, evenly spaced, correct relative sizes (kittens small, adults tall). Bella (a fluffy peach-coloured girl kitten with a curly tuft of fur on top of her head and a black-and-white dotted dress); Bella’s mother (a tall fluffy peach adult cat with her hair-like fur tied up in a bun, a striped apron); Bella’s father (a stocky cream adult cat with darker ears, a checked shirt and shorts); Bella’s big sister (a slim peach teenage cat with a long curly tuft tied back with a pink ribbon). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```


## Ảnh đầu trang và ảnh bìa (1920×1080)

### `hero.webp` · 1920×1080
*Dùng ở:* Ảnh đầu trang và màn hình mở trình chiếu · đính kèm Sheet A, B

```text
A sunny garden being made ready for a wedding, with a flower arch and paper lanterns. Aunt May the bride waves, Rosy takes a photo of her, Tim carries a basket of flowers, and Billy is fast asleep curled up on a garden chair in the foreground with a petal on his nose. Characters: Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap); Tim (a grey tabby boy kitten with round black glasses and a black-and-white striped T-shirt); Billy (a tiny black boy kitten with a white muzzle and white paws and coral red suspenders, often sleepy); Aunt May (the bride: a fluffy white adult cat with long lashes, a short veil and a long white wedding dress, holding a small bouquet of pink flowers). Keep the left half and especially the bottom-left corner calm and simple (sky, wall, leaves or soft screentone) so a big title can sit there; put the characters and the action in the right half. Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `cover-1.webp` · 1920×1080
*Dùng ở:* Bìa bài 1: “Billy, wake up! The wedding!” · đính kèm Sheet A

```text
Morning of the wedding: Billy sleeps on his back on a cushion on the right, mouth open, while Rosy and Tim lean over him, surprised, Tim ringing a small hand bell. Through the window behind them, guests are arriving. Characters: Billy (a tiny black boy kitten with a white muzzle and white paws and coral red suspenders, often sleepy); Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap); Tim (a grey tabby boy kitten with round black glasses and a black-and-white striped T-shirt). Keep the left half and especially the bottom-left corner calm and simple (sky, wall, leaves or soft screentone) so a big title can sit there; put the characters and the action in the right half. Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `cover-2.webp` · 1920×1080
*Dùng ở:* Bìa bài 2: “What are those cats doing?” · đính kèm Sheet A

```text
A busy garden party where each cat does something different: Rosy dancing on the right, Tim eating a slice of cake, Billy yawning; Tim looks up with curious wide eyes, manga motion lines around the dancer. Characters: Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap); Tim (a grey tabby boy kitten with round black glasses and a black-and-white striped T-shirt); Billy (a tiny black boy kitten with a white muzzle and white paws and coral red suspenders, often sleepy). Keep the left half and especially the bottom-left corner calm and simple (sky, wall, leaves or soft screentone) so a big title can sit there; put the characters and the action in the right half. Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `cover-3.webp` · 1920×1080
*Dùng ở:* Bìa bài 3: “Quick! Get ready!” · đính kèm Sheet A, B

```text
Inside a lively home: everyone rushing to get ready, Mom holding a mixing bowl, Dad with a sponge and bucket, Tim brushing his head fur with a brush, Grace holding up two dresses; speed lines, a few flying bubbles. Characters: Mom (an adult calico cat, patches of black, ginger and white, wearing a pink apron over a simple dress); Dad (a big adult grey tabby cat in a white shirt with rolled-up sleeves and dark trousers); Tim (a grey tabby boy kitten with round black glasses and a black-and-white striped T-shirt); Grace (a cream girl kitten with dark brown ears, face mask and tail like a Siamese, and a coral headband). Keep the left half and especially the bottom-left corner calm and simple (sky, wall, leaves or soft screentone) so a big title can sit there; put the characters and the action in the right half. Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `cover-4.webp` · 1920×1080
*Dùng ở:* Bìa bài 4: “Can a flute wake a cat?” · đính kèm Sheet A

```text
Rosy plays a silver flute right next to the sleeping Billy on the right; Billy’s ears perk up and one eye opens; curvy sound lines and music-note shapes (no letters) float out of the flute, a sunny June garden behind. Characters: Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap); Billy (a tiny black boy kitten with a white muzzle and white paws and coral red suspenders, often sleepy). Keep the left half and especially the bottom-left corner calm and simple (sky, wall, leaves or soft screentone) so a big title can sit there; put the characters and the action in the right half. Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `cover-5.webp` · 1920×1080
*Dùng ở:* Bìa bài 5: “Ping! A new email!” · đính kèm Sheet C

```text
Bella sits at a desk on the right with an open laptop, typing with her paws, a paper-plane shape flying out of the screen with a trail of hearts; a cosy room with a window. Characters: Bella (a fluffy peach-coloured girl kitten with a curly tuft of fur on top of her head and a black-and-white dotted dress). Keep the left half and especially the bottom-left corner calm and simple (sky, wall, leaves or soft screentone) so a big title can sit there; put the characters and the action in the right half. Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `cover-6.webp` · 1920×1080
*Dùng ở:* Bìa bài 6: “Who is sleeping in the photo?” · đính kèm Sheet A

```text
Rosy and Tim on the right hold up a large instant photo and point at it, laughing; in the photo Billy is sleeping under a party table. The real Billy peeks in from the edge, rubbing his eyes. Characters: Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap); Billy (a tiny black boy kitten with a white muzzle and white paws and coral red suspenders, often sleepy); Tim (a grey tabby boy kitten with round black glasses and a black-and-white striped T-shirt). Keep the left half and especially the bottom-left corner calm and simple (sky, wall, leaves or soft screentone) so a big title can sit there; put the characters and the action in the right half. Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `cover-big.webp` · 1920×1080
*Dùng ở:* Bìa phần ôn tập cuối: “Finish the comic!” · đính kèm Sheet A, B

```text
A joyful group picture at the end of the wedding under the flower arch: the bride and groom in the middle, the family around them, confetti petals falling, Rosy holding up a big pencil as if drawing the last page, Billy asleep in Dad’s arms. Put the group in the right two thirds. Characters: Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap); Tim (a grey tabby boy kitten with round black glasses and a black-and-white striped T-shirt); Billy (a tiny black boy kitten with a white muzzle and white paws and coral red suspenders, often sleepy); Aunt May (the bride: a fluffy white adult cat with long lashes, a short veil and a long white wedding dress, holding a small bouquet of pink flowers); Uncle Leo (the groom: an adult ginger tabby cat in a dark suit with a pink flower on the lapel); Mom (an adult calico cat, patches of black, ginger and white, wearing a pink apron over a simple dress); Dad (a big adult grey tabby cat in a white shirt with rolled-up sleeves and dark trousers). Keep the left half and especially the bottom-left corner calm and simple (sky, wall, leaves or soft screentone) so a big title can sit there; put the characters and the action in the right half. Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```


## Bài 1: A wedding day

### `wedding.webp` · 1200×900
*Dùng ở:* Từ “wedding”, từ “wedding day” (bài 5) · đính kèm Sheet B

```text
Aunt May and Uncle Leo stand under a flower arch holding paws, a few petals falling, happy eyes. Characters: Aunt May (the bride: a fluffy white adult cat with long lashes, a short veil and a long white wedding dress, holding a small bouquet of pink flowers); Uncle Leo (the groom: an adult ginger tabby cat in a dark suit with a pink flower on the lapel). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `guests.webp` · 1200×900
*Dùng ở:* Từ “guests”, câu “There are four guests.”

```text
EXACTLY FOUR cat guests in smart party clothes walking through a garden gate, standing clearly apart so a child can count them: one black cat, one white cat, one tabby cat and one ginger cat. No other cats anywhere in the picture. Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `cake.webp` · 1200×900
*Dùng ở:* Từ “cake”

```text
One big three-tier wedding cake, pink and white, with a tiny cat bride and groom on top, standing on a table with a white cloth. No characters around it. Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `bride.webp` · 1200×900
*Dùng ở:* Từ “bride” · đính kèm Sheet B

```text
Aunt May alone, full body, twirling gently so the long white dress spreads, in a garden. Characters: Aunt May (the bride: a fluffy white adult cat with long lashes, a short veil and a long white wedding dress, holding a small bouquet of pink flowers). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `band.webp` · 1200×900
*Dùng ở:* Từ “band”, “playing”

```text
A small cat band on a little garden stage: a ginger cat on guitar, a black cat on drums, a white cat playing a flute, all clearly playing, music-note shapes floating (no letters). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `invitation.webp` · 1200×900
*Dùng ở:* Từ “invitation”

```text
A close-up of a cat’s two paws holding an open wedding invitation card decorated with a pink ribbon, two little rings and flowers. The card has decorations only, absolutely no writing on it. Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```


## Truyện “Billy, you’re sleeping!”

### `story-1.webp` · 1200×900
*Dùng ở:* Truyện khung 1; ngữ pháp bài 1 · đính kèm Sheet A, B

```text
Guests (cats in party clothes) come through the garden gate in the background; in the foreground Mom points happily towards them and Rosy holds up her camera taking photos. Characters: Mom (an adult calico cat, patches of black, ginger and white, wearing a pink apron over a simple dress); Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `story-2.webp` · 1200×900
*Dùng ở:* Truyện khung 2 · đính kèm Sheet A, B

```text
Aunt May in her long white dress walks under a flower arch; Rosy and Tim watch from the side, Rosy pointing at her with starry eyes. Characters: Aunt May (the bride: a fluffy white adult cat with long lashes, a short veil and a long white wedding dress, holding a small bouquet of pink flowers); Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap); Tim (a grey tabby boy kitten with round black glasses and a black-and-white striped T-shirt). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `story-3.webp` · 1200×900
*Dùng ở:* Truyện khung 3 · đính kèm Sheet A

```text
A cat band plays on a little stage in the background while Rosy and Tim dance happily together in front, paws up. Characters: Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap); Tim (a grey tabby boy kitten with round black glasses and a black-and-white striped T-shirt). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `story-4.webp` · 1200×900
*Dùng ở:* Truyện khung 4 · đính kèm Sheet A

```text
Rosy and Tim search beside the big pink-and-white wedding cake; Rosy shades her eyes with a paw and Tim shakes his head; the cake is whole and untouched. Billy is NOT visible. Characters: Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap); Tim (a grey tabby boy kitten with round black glasses and a black-and-white striped T-shirt). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `story-5.webp` · 1200×900
*Dùng ở:* Truyện khung 5; câu hỏi “Billy is under the table.” · đính kèm Sheet A

```text
Billy is sound asleep UNDER a table with a long white tablecloth lifted up, a pink flower resting on his nose; Rosy and Tim crouch to look, mouths open in surprise. Characters: Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap); Tim (a grey tabby boy kitten with round black glasses and a black-and-white striped T-shirt); Billy (a tiny black boy kitten with a white muzzle and white paws and coral red suspenders, often sleepy). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `story-6.webp` · 1200×900
*Dùng ở:* Truyện khung 6 · đính kèm Sheet A, B

```text
Aunt May is about to cut the big wedding cake with a ribbon-tied cake knife held safely flat beside it; Billy jumps up in the foreground, suddenly wide awake with huge sparkling eyes, the flower falling off his nose. Characters: Aunt May (the bride: a fluffy white adult cat with long lashes, a short veil and a long white wedding dress, holding a small bouquet of pink flowers); Billy (a tiny black boy kitten with a white muzzle and white paws and coral red suspenders, often sleepy). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```


## Bài 2: What are you doing?

### `rosy-dance.webp` · 1200×900
*Dùng ở:* Từ “dancing”; bài 2, 6 · đính kèm Sheet A

```text
Rosy is dancing: one foot up, arms out, dress swirling, music-note shapes (no letters). Characters: Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `rosy-eat.webp` · 1200×900
*Dùng ở:* Bảng ghép câu: Rosy eat the cake · đính kèm Sheet A

```text
Rosy sits at a table eating a big slice of pink-and-white cake with a small fork, cream on her whiskers. Characters: Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `rosy-tv.webp` · 1200×900
*Dùng ở:* Bảng ghép câu: Rosy watch TV · đính kèm Sheet A

```text
Rosy sits on a sofa watching a television that is clearly visible in the picture, holding a cushion; the screen shows a simple wedding scene. Characters: Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `rosy-sleep.webp` · 1200×900
*Dùng ở:* Bảng ghép câu; câu hỏi “She’s sleeping.” · đính kèm Sheet A

```text
Rosy is fast asleep curled on a sofa cushion, eyes closed, her camera beside her. Characters: Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `billy-dance.webp` · 1200×900
*Dùng ở:* Bảng ghép câu: Billy dance · đính kèm Sheet A

```text
Billy is dancing, hopping on one paw with arms up, suspenders bouncing, motion lines. Characters: Billy (a tiny black boy kitten with a white muzzle and white paws and coral red suspenders, often sleepy). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `billy-eat.webp` · 1200×900
*Dùng ở:* Từ “eating”, câu “He’s eating the cake.” · đính kèm Sheet A

```text
Billy is eating cake: both paws holding a big slice, mouth open for a bite, a whole cake on the table beside him. Characters: Billy (a tiny black boy kitten with a white muzzle and white paws and coral red suspenders, often sleepy). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `billy-tv.webp` · 1200×900
*Dùng ở:* Câu “He’s watching TV.” · đính kèm Sheet A

```text
Billy sits on the floor very close to a television that is clearly visible, looking up at the screen. Characters: Billy (a tiny black boy kitten with a white muzzle and white paws and coral red suspenders, often sleepy). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `billy-sleep.webp` · 1200×900
*Dùng ở:* Từ “sleeping”; trang cuối · đính kèm Sheet A

```text
Billy is sleeping on a soft cushion, eyes closed, curled up, one paw over his nose, small round sleep bubbles (no letters). Characters: Billy (a tiny black boy kitten with a white muzzle and white paws and coral red suspenders, often sleepy). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `momdad-dance.webp` · 1200×900
*Dùng ở:* Câu “They’re dancing.” · đính kèm Sheet B

```text
Mom and Dad are dancing together, holding paws, smiling. Characters: Mom (an adult calico cat, patches of black, ginger and white, wearing a pink apron over a simple dress); Dad (a big adult grey tabby cat in a white shirt with rolled-up sleeves and dark trousers). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `momdad-eat.webp` · 1200×900
*Dùng ở:* Câu “They’re eating the cake.” · đính kèm Sheet B

```text
Mom and Dad sit side by side at a table, both eating slices of wedding cake. Characters: Mom (an adult calico cat, patches of black, ginger and white, wearing a pink apron over a simple dress); Dad (a big adult grey tabby cat in a white shirt with rolled-up sleeves and dark trousers). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `momdad-tv.webp` · 1200×900
*Dùng ở:* Câu hỏi “They’re eating the cake.” → Sai · đính kèm Sheet B

```text
Mom and Dad sit on a sofa watching a television that is clearly visible. There is no food and no cake anywhere. Characters: Mom (an adult calico cat, patches of black, ginger and white, wearing a pink apron over a simple dress); Dad (a big adult grey tabby cat in a white shirt with rolled-up sleeves and dark trousers). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `momdad-sleep.webp` · 1200×900
*Dùng ở:* Bảng ghép câu · đính kèm Sheet B

```text
Mom and Dad are both asleep on a sofa, leaning on each other, eyes closed. Characters: Mom (an adult calico cat, patches of black, ginger and white, wearing a pink apron over a simple dress); Dad (a big adult grey tabby cat in a white shirt with rolled-up sleeves and dark trousers). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `talk.webp` · 1200×900
*Dùng ở:* Từ “talking”, “They’re talking.” · đính kèm Sheet B

```text
Grandma and Grandpa sit on two garden chairs facing each other and chatting, mouths open, gesturing with their paws, small curved talk lines. Characters: Grandma (an older silver-grey cat with small oval spectacles and a pink shawl); Grandpa (an old grey cat with a long white moustache and a black waistcoat). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `watch.webp` · 1200×900
*Dùng ở:* Từ “watching” · đính kèm Sheet A

```text
Seen from a little behind and to the side: Rosy and Tim sit on a sofa watching a television that shows a cat bride and groom. Characters: Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap); Tim (a grey tabby boy kitten with round black glasses and a black-and-white striped T-shirt). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```


## Bài 3: Getting ready

### `make-cake.webp` · 1200×900
*Dùng ở:* Từ “make a cake” · đính kèm Sheet B

```text
Mom is making a cake in the kitchen: stirring batter in a large bowl with a whisk, eggs and flour on the counter, a round cake tin ready. Characters: Mom (an adult calico cat, patches of black, ginger and white, wearing a pink apron over a simple dress). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `wash-car.webp` · 1200×900
*Dùng ở:* Từ “wash the car” · đính kèm Sheet B

```text
Dad is washing a small rounded car in the driveway with a big soapy sponge, a bucket, many bubbles. Characters: Dad (a big adult grey tabby cat in a white shirt with rolled-up sleeves and dark trousers). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `brush-hair.webp` · 1200×900
*Dùng ở:* Từ “brush my hair”, “brushing his hair” · đính kèm Sheet A

```text
Tim stands in front of a mirror brushing the fur on top of his head with a hairbrush, the brush clearly visible. Characters: Tim (a grey tabby boy kitten with round black glasses and a black-and-white striped T-shirt). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `take-photos.webp` · 1200×900
*Dùng ở:* Từ “take photos” · đính kèm Sheet A

```text
Rosy holds her instant camera up to her eye and takes a photo, a small flash sparkle, a photo coming out of the camera. Characters: Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `choose-dress.webp` · 1200×900
*Dùng ở:* Từ “choose a dress” · đính kèm Sheet A

```text
Grace holds two dresses on hangers, one in each paw, one coral and one pink, looking from one to the other with a thoughtful face; a clothes rail behind. Characters: Grace (a cream girl kitten with dark brown ears, face mask and tail like a Siamese, and a coral headband). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `getting-ready.webp` · 1200×900
*Dùng ở:* Bài vè “We’re getting ready” · đính kèm Sheet A, B

```text
The whole family getting ready at once in one wide room and garden view: Mom whisking a cake, Dad washing the car outside the window, Tim brushing his head fur, Rosy taking a photo, Grace holding up a dress. Everyone clearly visible. Characters: Mom (an adult calico cat, patches of black, ginger and white, wearing a pink apron over a simple dress); Dad (a big adult grey tabby cat in a white shirt with rolled-up sleeves and dark trousers); Tim (a grey tabby boy kitten with round black glasses and a black-and-white striped T-shirt); Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap); Grace (a cream girl kitten with dark brown ears, face mask and tail like a Siamese, and a coral headband). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```


## Bài 4: Magic e

### `june.webp` · 1200×900
*Dùng ở:* Từ “June”

```text
A bright summer garden full of flowers under a big sun, a butterfly, and a wall calendar page on the fence showing only a picture of a sun and a grid of empty squares, with no letters and no numbers. Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `flute.webp` · 1200×900
*Dùng ở:* Từ “flute”

```text
One silver flute lying diagonally, large and centred, with two music-note shapes beside it (no letters). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `tube.webp` · 1200×900
*Dùng ở:* Từ “tube”

```text
One paint tube, large and centred, cap off, a curl of coral paint coming out; the label is a plain colour band with no writing. Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `tub.webp` · 1200×900
*Dùng ở:* Chữ e phép thuật: tub → tube · đính kèm Sheet A

```text
Billy sits in a round bathtub full of bubbles, only his head and paws showing. Characters: Billy (a tiny black boy kitten with a white muzzle and white paws and coral red suspenders, often sleepy). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `cube.webp` · 1200×900
*Dùng ở:* Từ “cube”, “These are two cubes.”

```text
EXACTLY TWO toy cubes side by side on a table, one coral and one pink, plain faces with no letters or dots. Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `cub.webp` · 1200×900
*Dùng ở:* So sánh cub / cube

```text
One lion cub (a baby lion, not a kitten) sitting and smiling, round ears, fluffy. Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `tune.webp` · 1200×900
*Dùng ở:* Bài vè “A tune in June” · đính kèm Sheet A

```text
In a June garden Rosy plays a flute on the right; on a small table there is one cube toy, and on the floor lies one paint tube; Tim claps along; music-note shapes (no letters). Characters: Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap); Tim (a grey tabby boy kitten with round black glasses and a black-and-white striped T-shirt). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```


## Bài 5: Bella’s email

### `bella-write.webp` · 1200×900
*Dùng ở:* Từ “email”; thư đoạn 1 · đính kèm Sheet C

```text
Bella sits at a desk typing on an open laptop, smiling; a framed wedding picture of two cats on the desk. The screen is seen from behind or shows only a plain glow. Characters: Bella (a fluffy peach-coloured girl kitten with a curly tuft of fur on top of her head and a black-and-white dotted dress). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `bella-cake.webp` · 1200×900
*Dùng ở:* Thư: “Mom is making a cake. I’m helping her.” · đính kèm Sheet C

```text
Bella’s mother decorates a cake at the kitchen counter and Bella stands on a stool beside her, helping to put strawberries on top. Characters: Bella’s mother (a tall fluffy peach adult cat with her hair-like fur tied up in a bun, a striped apron); Bella (a fluffy peach-coloured girl kitten with a curly tuft of fur on top of her head and a black-and-white dotted dress). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `bella-car.webp` · 1200×900
*Dùng ở:* Thư: “Dad is washing the car.” · đính kèm Sheet C

```text
Bella’s father washes a small car with a hose and a sponge, bubbles and water drops. No cake anywhere. Characters: Bella’s father (a stocky cream adult cat with darker ears, a checked shirt and shorts). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `bella-sister.webp` · 1200×900
*Dùng ở:* Thư: “My sister is choosing a dress.” · đính kèm Sheet C

```text
Bella’s big sister stands before a wardrobe mirror holding up a dress on a hanger, two more dresses on the bed. Characters: Bella’s big sister (a slim peach teenage cat with a long curly tuft tied back with a pink ribbon). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `pink-cake.webp` · 1200×900
*Dùng ở:* Thư: “The cake is pink and white.”

```text
A large wedding cake coloured clearly pink and white only, with white flowers, on a cake stand; make the pink and white areas big and obvious. Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```


## Bài 6: Party photos

### `tim-eat.webp` · 1200×900
*Dùng ở:* Từ “eating a cake” · đính kèm Sheet A

```text
Tim is eating a small cake on a plate with a fork, one bite in his mouth, at a party table. Characters: Tim (a grey tabby boy kitten with round black glasses and a black-and-white striped T-shirt). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `grace-photo.webp` · 1200×900
*Dùng ở:* Từ “taking photos” (Grace) · đính kèm Sheet A

```text
Grace holds a camera to her eye with both paws and takes a photo at the party, a flash sparkle. Characters: Grace (a cream girl kitten with dark brown ears, face mask and tail like a Siamese, and a coral headband). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `ben-juice.webp` · 1200×900
*Dùng ở:* Từ “drinking juice” · đính kèm Sheet A

```text
Ben is drinking juice through a straw from a tall glass, the juice and the straw clearly visible, party balloons behind. Characters: Ben (a brown tabby boy kitten wearing a coral baseball cap). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `lily-mia.webp` · 1200×900
*Dùng ở:* Từ “talking”, “Lily and Mia are talking.” · đính kèm Sheet A

```text
Lily and Mia stand face to face chatting and giggling, gesturing with their paws, small curved talk lines. Characters: Lily (a pure white girl kitten with a pink flower tucked behind one ear); Mia (a tortoiseshell girl kitten, mottled black and ginger, with two small coral ribbons). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `photo-a.webp` · 1200×900
*Dùng ở:* Bài nghe: ảnh A (làm ảnh này trước) · đính kèm Sheet A, B

```text
A garden party, the SAME layout, camera angle and background in photo A and photo B: a flower arch in the middle, a table with a cake on the left, bunting across the top. Photo A: on the right Rosy is DANCING; on the left Billy is standing at the table EATING CAKE; at the back Grandma and Grandpa sit on chairs TALKING to each other. Each action must be easy to see. Characters: Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap); Billy (a tiny black boy kitten with a white muzzle and white paws and coral red suspenders, often sleepy); Grandma (an older silver-grey cat with small oval spectacles and a pink shawl); Grandpa (an old grey cat with a long white moustache and a black waistcoat). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```

### `photo-b.webp` · 1200×900
*Dùng ở:* Bài nghe: ảnh B (đính kèm ảnh A làm tham chiếu) · đính kèm Sheet A, B

```text
A garden party, the SAME layout, camera angle and background in photo A and photo B: a flower arch in the middle, a table with a cake on the left, bunting across the top. Photo B: the same scene as the attached photo A, but now Rosy is TAKING PHOTOS with her camera (not dancing); Billy is SLEEPING with his head on the table (not eating); Grandma and Grandpa are standing and DANCING (not sitting). Characters: Rosy (a small white-and-ginger girl kitten with a big pink bow by her left ear, a pale pink flower-girl dress with a coral sash, a small coral instant camera on a strap); Billy (a tiny black boy kitten with a white muzzle and white paws and coral red suspenders, often sleepy); Grandma (an older silver-grey cat with small oval spectacles and a pink shawl); Grandpa (an old grey cat with a long white moustache and a black waistcoat). Style: original manga comic illustration, crisp black ink lines of varied weight, grey screentone dots, two flat spot colours only, coral red (#e23f48) and soft pink (#ffa8c0), with a few pale yellow (#f4d35e) accents; everything else white, black and grey. Cute cats standing upright like people, big expressive eyes, small paws that can hold things, rounded friendly shapes, clear silhouettes, simple uncluttered background, bright cheerful mood for children. No text, letters, numbers, speech bubbles, sound-effect words, logos, watermarks, panel borders or frames.
```
