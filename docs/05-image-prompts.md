# Етап 5.3. Шаблон промптів для ChatGPT

> Статус: ✅ шаблон і п'ять уточнень дизайну затверджено 2026-11-21. Промпти англійською (ChatGPT дає кращий результат), пояснення українською. Зображення генерували ви; усі кадри прийнято (розділи 11 і 14–16).

## 1. Принцип: промпт збирається з 4 блоків

```
[A. СТИЛЬ]  +  [B. КАРТКА МОДЕЛІ]  +  [C. КАДР]  +  [D. ЗАБОРОНИ]
 однаковий     дослівно, без змін    змінюється      однаковий
 для всіх      для моделі            під кадр        для всіх
```

Блоки A, B, D копіюємо **дослівно**. Змінюється лише блок C. Саме дослівне повторення блоку B тримає дизайн моделі незмінним.

## 2. Блок A. Стиль (для всіх кадрів)

З `03-image-style.md`:

```
Photorealistic luxury product photograph, quiet and warm mood. One warm key light
from the side, deep soft black shadows, no gray haze, no neon. Background is a
solid warm black (#0B0A09), seamless, no visible edge or horizon. Overall palette:
warm gold and champagne, neutral silver, no blue, green or pink tints in the
shadows. Soft contrast, blacks not crushed to zero, case details remain readable.
Materials: matte or satin gold, brushed steel, leather with visible grain, glass
with one short clean highlight. Restrained, elegant, not flashy.
```

## 3. Блок B. Картки моделей (незмінний дизайн)

Дані з `05-content-inventory.md`, розділ 1. **Уточнення (затверджено 2026-11-21):** щоб дизайн не «плавав», до таблиці розділу 1 інвентарю додано: усі моделі мають лише **годинну й хвилинну стрілки**, без секундної стрілки, без дати й без підциферблатів; на циферблаті **немає цифр**, лише риски (індекси); у Equinox поділ циферблата вертикальний.

**Alba**
```
THE WATCH (identical in every image, do not alter): a slim round women's wristwatch,
36 mm case, very thin. Case in satin-brushed pale champagne gold, slightly pinkish and less saturated than yellow gold. Pearl-cream dial with
a soft mother-of-pearl sheen, no numerals, thin gold hour markers. Two thin gold
hands only (hour and minute), no seconds hand, no date, no sub-dials. Slim gold
crown, no engraving. Pale cream leather strap, fine texture, tone-on-tone stitching,
gold pin buckle.
```

**Meridian**
```
THE WATCH (identical in every image, do not alter): a classic round men's wristwatch,
40 mm case. Case in brushed stainless steel. Light silver dial with a radial
brushed finish, no numerals, thin steel baton markers. Two leaf-shaped silver
hands only (hour and minute), no seconds hand, no date, no sub-dials. Steel crown,
no engraving. Black leather strap with pronounced grain, tone-on-tone stitching,
steel pin buckle.
```

**Aurea**
```
THE WATCH (identical in every image, do not alter): a cushion-shaped unisex
wristwatch, 38 mm case. Case in matte yellow gold. Champagne dial with a warm
gradient, lighter in the center and darker toward the edge, no numerals, thin gold
hour markers. Two thin gold hands only (hour and minute), no seconds hand, no date,
no sub-dials. Matte gold crown, no engraving. Cognac leather strap, visible grain,
tone-on-tone stitching, gold pin buckle.
```

**Vesper**
```
THE WATCH (identical in every image, do not alter): an elongated rectangular
women's wristwatch, case about 42 mm long and 28 mm wide, slim. Case in polished
silver-toned steel. Deep burgundy dial, no numerals, thin silver hour markers.
Two thin silver hands only (hour and minute), no seconds hand, no date, no
sub-dials. Slim silver crown, no engraving. Dark burgundy leather strap, fine
grain, tone-on-tone stitching, silver pin buckle.
```

**Nocturne**
```
THE WATCH (identical in every image, do not alter): a bold round men's wristwatch,
41 mm case with pronounced lugs. Case in black-coated steel with gold accents
(gold crown and gold edge detail). Deep black dial with thin gold hour markers, no
numerals. Two bold gold hands only (hour and minute), no seconds hand, no date,
no sub-dials. Black textured rubber strap with a gold-accent buckle.
```

**Equinox**
```
THE WATCH (identical in every image, do not alter): a round unisex wristwatch,
39 mm case, two-tone: steel case with a gold bezel and gold crown. Two-tone dial
split vertically: left half light champagne-silver, right half dark charcoal, no
numerals, thin gold hour markers. Two thin gold hands only (hour and minute), no
seconds hand, no date, no sub-dials. Tapered stainless steel bracelet, folding
clasp, brushed finish.
```

## 4. Блок C. Кадр (змінюється)

| Кадр | Текст блоку C |
|---|---|
| `-main` (4:5) | `Aspect ratio 4:5, vertical. Three-quarter view of the watch, large in the frame (the case fills about 70% of the frame width), strap curving naturally as if worn, running off the top and bottom of the frame, the watch centered slightly above the middle on the black background. Time set to 10:10. One short, subtle highlight on the glass.` *(оновлено 2026-11-21 за еталонним кадром `meridian-main`; перший варіант «весь годинник по центру» замінено)* |
| `-hand` (4:5) | `Aspect ratio 4:5, vertical. The watch worn on a relaxed wrist and forearm resting on a dark surface, plain black sleeve, neutral warm skin tone, not orange, no jewelry, no other watch. Only the wrist and forearm are in frame, no fingers or hand visible. The dial faces the camera clearly and is the sharpest part of the image. Time set to 10:10.` *(оновлено 2026-11-21 після проби Meridian: пальці в кадр не беремо, бо вони виходять невдало)* |
| `-d1` циферблат (1:1) | `Aspect ratio 1:1. Macro close-up of the dial and sapphire glass, one short clean highlight on the glass, shallow depth of field. Time set to 10:10.` |
| `-d2` заводна головка (1:1) | `Aspect ratio 1:1. Macro close-up of the crown and the edge of the case, the same case material and finish as the watch.` |
| `-d3` ремінець (1:1) | `Aspect ratio 1:1. Macro close-up of the strap (or bracelet): texture, stitching, buckle or clasp.` |
| `HERO-01` (16:9) | `Aspect ratio 16:9, horizontal. The watch large on the right third of the frame, three-quarter view, warm light grazing the case; the left 60% of the frame is empty dark space. Time set to 10:10.` |
| `WHY-01/02/03` (3:2) | `Aspect ratio 3:2. [Macro of the dial / strap texture with stitching / case edge and brushed gold]. Shallow depth of field, close, tactile.` |
| `EMO-01` (16:9) | `Aspect ratio 16:9, horizontal. The watch on a wrist, hand slightly turned toward the light, warm key light from the left, large dark space on the left for text; natural skin tone, plain black sleeve, no jewelry.` |

## 5. Блок D. Заборони (для всіх кадрів)

```
No text, no letters, no numerals, no logos, no brand marks, no engravings, no
watermarks. Do not copy any real watch design or brand. No extra jewelry, no other
watches, no reflections of people. No cold blue light, no glow around the glass,
no vignette, no heavy filters, no piles of gold, no diamonds, no mechanism or
movement visible.
```

## 6. Збірка промпту (приклад: `aurea-main`)

```
[A] Photorealistic luxury product photograph, quiet and warm mood. ... (цілий блок A)
[B] THE WATCH (identical in every image, do not alter): a cushion-shaped unisex
    wristwatch, 38 mm ... (цілий блок B для Aurea)
[C] Aspect ratio 4:5, vertical. The whole watch with strap shown, ... Time set to 10:10.
[D] No text, no letters, ... (цілий блок D)
```

## 7. Порядок роботи в ChatGPT (сталість дизайну)

1. **Окремий чат на кожну модель.** Так ChatGPT пам'ятає її дизайн.
2. **Спершу `-main`.** Доопрацьовуємо, доки дизайн збігається з карткою блоку B. Цей кадр стає **еталоном**.
3. **Решта кадрів тієї самої моделі:** завантажуємо еталон і додаємо перед промптом: `Use the attached image as the exact reference for the watch design. Keep the watch identical: same case shape, dial, hands, strap and metal color.`
4. **Дрейф дизайну** (змінилася форма корпусу, стрілки, колір): не «виправляємо» довгим діалогом, а генеруємо знову з еталоном. Три спроби на кадр — орієнтир, а не жорсткий ліміт. Допускається точкове виправлення невеликих недоліків (одна деталь за раз), якщо це допомагає зберегти дизайн моделі; якщо не виходить, обговорюємо разом.
5. **Не змішуємо моделі в одному чаті.**
6. Зберігаємо: імена файлів `alba-main.png`, `alba-hand.png`, `alba-d1.png`…; промпт і номер спроби записуємо поруч.

## 8. Перевірка кожного кадру (разом зі мною)

| Питання | Так/ні |
|---|---|
| Дизайн збігається з карткою блоку B: корпус, циферблат, стрілки, ремінець, метал? | |
| Збігається з еталоном (`-main`) тієї самої моделі? | |
| Лише дві стрілки; на циферблаті немає цифр, написів, логотипів? | |
| Світло тепле, тло #0B0A09, без синіх відтінків? | |
| Руки: п'ять пальців, природні пропорції й кути? | |
| Розмір ≥ 2000 px (для hero 3200)? Чіткість при збільшенні 200%? | |

## 10. Готовий промпт: `meridian-main` (раунд 1, кадр 1)

> Примітка: це початковий варіант (блок C «весь годинник по центру»). Остаточний блок C для `-main` оновлено в розділі 4; еталонний кадр отримано після виправлень (див. розділ 11).

Скопіюйте весь блок цілком в новий чат ChatGPT:

```
Photorealistic luxury product photograph, quiet and warm mood. One warm key light from the side, deep soft black shadows, no gray haze, no neon. Background is a solid warm black (#0B0A09), seamless, no visible edge or horizon. Overall palette: warm gold and champagne, neutral silver, no blue, green or pink tints in the shadows. Soft contrast, blacks not crushed to zero, case details remain readable. Materials: matte or satin gold, brushed steel, leather with visible grain, glass with one short clean highlight. Restrained, elegant, not flashy.

THE WATCH (identical in every image, do not alter): a classic round men's wristwatch, 40 mm case. Case in brushed stainless steel. Light silver dial with a radial brushed finish, no numerals, thin steel baton markers. Two leaf-shaped silver hands only (hour and minute), no seconds hand, no date, no sub-dials. Steel crown, no engraving. Black leather strap with pronounced grain, tone-on-tone stitching, steel pin buckle.

Aspect ratio 4:5, vertical. The whole watch with strap shown, centered slightly above the middle, floating on the black background, generous dark space around. Time set to 10:10.

No text, no letters, no numerals, no logos, no brand marks, no engravings, no watermarks. Do not copy any real watch design or brand. No extra jewelry, no other watches, no reflections of people. No cold blue light, no glow around the glass, no vignette, no heavy filters, no piles of gold, no diamonds, no mechanism or movement visible.
```

## 11. Журнал генерації

| Кадр | Файл (`creativity/`) | Інструмент | Результат |
|---|---|---|---|
| `meridian-main` v1 | `meridian-main_v1.png` | ChatGPT | Плоский вигляд зверху; значок на пряжці; розмір 1122 × 1402 |
| `meridian-main` v2 | `meridian-main_v2.png` | ChatGPT | Виправлення за моїм текстом; значок на пряжці лишився, годинник дрібніший. Відхилено |
| `meridian-main` v3 | `meridian-main.png` | ChatGPT | **Обрано еталоном (2026-11-21):** три чверті крупно, ремінець вигнутий, шкіра з видимою фактурою, без знаків на пряжці. Розмір 1122 × 1402 |

| `meridian-main` Gemini-тест | `meridian-main_gemini-test.webp` | Gemini | **Відхилено:** метал золотий замість сталі, додані зайві рядки рисок, подвійна риска на 12, потерта шкіра, 825 × 1024. Дизайн моделі не збережено |

| `meridian-d1` | `meridian-d1.png` | ChatGPT | **Прийнято:** циферблат, 1254 × 1254; дизайн збігається з еталоном |
| `meridian-d2` | `meridian-d2.png` | ChatGPT | **Прийнято:** заводна головка, 1254 × 1254; сталь трохи тепліша за еталон |
| `meridian-d3` | `meridian-d3.png` | ChatGPT | **Прийнято:** ремінець і пряжка без значка, 1254 × 1254; видно бежеву підкладку ремінця (частина дизайну: чорна шкіра, бежева підкладка) |
| `meridian-hand` v1 | `meridian-hand_v1.png` | ChatGPT | Зап'ясток без пальців (пальці в перших спробах вийшли невдало); дизайн збігається, але строчка світла й контрастна |
| `meridian-hand` | `meridian-hand.png` | ChatGPT | **Прийнято (PROBE-01 пройдено):** точкове виправлення строчки (тепер у тон шкіри); 1199 × 1312, потрібна обрізка до 4:5; кадр показує лише зап'ясток і передпліччя |
| `alba-hand` | `alba-hand.png` | ChatGPT | **Проба PROBE-02 пройдена (2026-11-21):** жіноче зап'ястя без пальців; дизайн за карткою: сатиноване золото, перламутрово-кремовий циферблат, 12 тонких золотих рисок, дві тонкі стрілки, кремовий ремінець зі строчкою в тон. Розмір 1122 × 1402 (4:5). Зауваження: золото ближче до жовтого, ніж до шампанського; стежимо, щоб Alba не збігалася з Aurea |
| `alba-main` | `alba-main.png` | ChatGPT | **Прийнято як еталон Alba:** три чверті крупно, шампанське золото з рожевуватим відтінком (відрізняється від Aurea), перламутровий циферблат, 12 тонких рисок, дві тонкі стрілки, кремовий ремінець зі строчкою в тон і перфорацією. Розмір 1122 × 1402. Зауваження: циферблат і ремінець трохи персиковіші, ніж на `alba-hand` (дрібний дрейф відтінку) |
| `alba-d1` | `alba-d1.png` | ChatGPT | Циферблат, 1254 × 1254. Дизайн збігається з `alba-main`; золото рожевувато-шампанське. **Прийнято** |
| `alba-d2` v1 | `alba-d2_v1.png` | ChatGPT | Заводна головка, 1254 × 1254. Золото жовтіше, ніж на `alba-main`/`d1` (дрейф до жовтого). Замінено |
| `alba-d2` v2 | `alba-d2_v2.png` | ChatGPT | Точкове виправлення кольору: тепер **занадто рожеве** (близьке до рожевого золота), циферблат теж рожевіший. Композиція збережена. Перекоригування, потрібен «середній» варіант між `d2` і `v2` |
| `alba-d2` v3 | `alba-d2_v3.png` | ChatGPT | Спроба з кадром-еталоном кольору й HEX (#B88A5E / #D2A37A / #956D4B). Метал тепле шампанське з легкою рожевизною, циферблат повернувся до кремового. Виміряний тон металу ≈ 25° (еталон `d1` ≈ 28–29°, `v2` ≈ 24°). **Прийнято як остаточний `alba-d2.png`** (2026-11-21); решта відхилення за кольором за потреби вирівнюється корекцією на кроці 5 |
| `alba-d3` | `alba-d3.png` | ChatGPT | Ремінець і пряжка, 1254 × 1254. Пряжка проста, без значка; ремінець трохи персиковіший за `alba-main`. **Прийнято** |
| `aurea-main` | `aurea-main.png` | ChatGPT | **Прийнято як еталон Aurea (2026-11-21):** подушкоподібний корпус, матове жовте золото (виміряно в тіні ≈ `#AA8150`, тон 33° проти 28° в Alba), шампанський циферблат із градієнтом (центр ≈ `#E2C49E`, край ≈ `#B5804D`), 12 тонких рисок, дві тонкі стрілки, коньячний ремінець (≈ `#8C4521`, збігається з орієнтиром), пряжка золота без значка. Розмір 1122 × 1402. Зауваження: відблиск на склі зліва вгорі ширший за «короткий» |
| `aurea-d1` | `aurea-d1.png` | ChatGPT | **Прийнято:** циферблат, 1254 × 1254; подушкоподібний корпус, жовте матове золото, градієнт шампані, 12 рисок, дві стрілки. Колір збігається з `aurea-main` |
| `aurea-d2` | `aurea-d2.png` | ChatGPT | **Прийнято:** заводна головка, 1254 × 1254; матове золото без гравіювання |
| `aurea-d3` | `aurea-d3.png` | ChatGPT | **Прийнято:** ремінець і пряжка, 1254 × 1254; ремінець ≈ `#98461A` (тон 21°, як на `aurea-main` ≈ 20°), пряжка проста. Нитка строчки трохи світліша за шкіру |
| `aurea-hand` | `aurea-hand.png` | ChatGPT | **Прийнято:** зап'ясток без пальців, подушкоподібний корпус, жовте золото, коньячний ремінець, чорний рукав, шкіра нейтрально-тепла. 1122 × 1402 (4:5). **Серію Aurea завершено** |
| `vesper-main` | `vesper-main.png` | ChatGPT | **Прийнято як еталон Vesper (2026-11-21):** видовжений прямокутник із округленими кутами (≈ 1,5 : 1), полірована срібляста сталь, бордовий циферблат із градієнтом (край ≈ `#2E0A0C`), 12 тонких срібних рисок, дві тонкі стрілки, бордовий ремінець (≈ `#400F13`, трохи червоніший за орієнтир `#4E1A26`), срібна пряжка без значка. 1122 × 1402. Зауваження: відблиск на склі зліва вгорі широкий |
| `vesper-d1` | `vesper-d1.png` | ChatGPT | **Прийнято:** циферблат, 1254 × 1254; форма корпусу, бордо з градієнтом (центр ≈ `#6C1620`), 12 рисок, дві стрілки збігаються з еталоном |
| `vesper-d2` | `vesper-d2.png` | ChatGPT | **Прийнято:** заводна головка, 1254 × 1254; срібна сталь без гравіювання |
| `vesper-d3` | `vesper-d3.png` | ChatGPT | **Прийнято:** ремінець і пряжка без значка, 1254 × 1254. Зауваження: ремінець трохи світліший і малиновіший за `vesper-main`, нитка строчки світліша (не повністю в тон) |
| `vesper-hand` | `vesper-hand.png` | ChatGPT | **Прийнято:** жіноче зап'ястя без пальців, прямокутний корпус ≈ 1,5 : 1, срібло, бордо, шкіра нейтрально-тепла, чорний рукав. 1122 × 1402 (4:5). **Серію Vesper завершено** |
| `nocturne-main` v1 | `nocturne-main_v1.png` | ChatGPT | Форма читається завдяки контурному світлу; графітовий корпус, золота заводна головка й тонке золоте кільце на краю корпусу, чорний циферблат, 12 тонких золотих рисок, чорний каучук із текстурою, золота пряжка. **Відхилення від картки:** золоті стрілки тонкі, а не «масивні». 1122 × 1402. Чекає рішення |
| `nocturne-main` | `nocturne-main.png` | ChatGPT | Після точкового виправлення стрілок: тепер **масивні золоті стрілки** (широкі, листоподібні), решта без змін; 12 рисок на місці. **Прийнято як еталон Nocturne (2026-11-21).** Зауваження: на покритті вушок і краях ремінця під збільшенням видно дуже слабкий хвилястий візерунок (схожий на гравіювання); не виправляємо, за потреби пом'якшимо на кроці 5. 1122 × 1402 |
| `nocturne-d1` | `nocturne-d1.png` | ChatGPT | **Прийнято:** циферблат, 1254 × 1254; масивні золоті стрілки, 12 тонких рисок, чорний циферблат; дизайн збігається з еталоном |
| `nocturne-d2` | `nocturne-d2.png` | ChatGPT | **Прийнято:** золота заводна головка й тонке золоте кільце краю, 1254 × 1254. Під збільшенням на покритті видна дрібна «піскоструйна» фактура (див. зауваження до `nocturne-main`) |
| `nocturne-d3` | `nocturne-d3.png` | ChatGPT | **Прийнято:** чорний каучук із ромбоподібною текстурою й золота пряжка без значка, 1254 × 1254 |
| `nocturne-hand` | `nocturne-hand.png` | ChatGPT | **Прийнято:** чоловіче зап'ястя без пальців; чорний корпус добре читається на шкірі; золоте кільце, заводна головка й риски на місці; каучук із ромбоподібною текстурою. 1122 × 1402 (4:5). Зауваження: стрілки трохи вужчі, ніж на `nocturne-main`; шкіра трохи теплішого тону. **Серію Nocturne завершено** |
| `equinox-main` | `equinox-main.png` | ChatGPT | **Прийнято як еталон Equinox (2026-11-21):** двоколірний циферблат, розділений вертикально (ліва половина світла шампань-срібло, права вугільна), золота лунетка й заводна головка, сталевий корпус і браслет, тонкі золоті стрілки, 12 тонких золотих рисок. 1122 × 1402. Зауваження: золоті риски й стрілка на світлій половині мають слабший контраст, але час читається |
| `equinox-d1` | `equinox-d1.png` | ChatGPT | **Прийнято:** циферблат, 1254 × 1254; вертикальний поділ циферблата чіткий, золоті стрілки й риски, золота лунетка |
| `equinox-d2` | `equinox-d2.png` | ChatGPT | **Прийнято:** заводна головка й лунетка, 1254 × 1254; видно перехід золота в сталь |
| `equinox-d3` | `equinox-d3.png` | ChatGPT | **Прийнято:** браслет і складна застібка без написів і знаків, 1254 × 1254. Зауваження: сталь трохи тепліша за нейтрально-срібний орієнтир |
| `equinox-hand` | `equinox-hand.png` | ChatGPT | **Прийнято:** нейтральне зап'ястя без пальців, двоколірний циферблат із чіткою вертикальною лінією, золота лунетка й головка, сталевий браслет, чорний рукав. 1122 × 1402 (4:5). **Серію Equinox завершено; усі 30 кадрів шести моделей готові** |
| `HERO-01` | `hero-01_v1.png` | ChatGPT | Перша версія: Aurea праворуч, ліві ~60% кадру порожні й темні; дизайн збігається з еталоном. **Розмір 1672 × 941** (потрібно 3200 × 1800, тобто ≈ 52%). Нитка строчки була світла, ремінець світліший за `aurea-main`; виправлено в остаточній версії |
| `HERO-01` fix → остаточний | `hero-01.png` | ChatGPT | **Затверджено (2026-11-21) як остаточний HERO-01.** Точкове виправлення ремінця й строчки за `aurea-main`: композиція, корпус, циферблат, пряжка без змін; нитка у тон шкіри, підкладка коньячна, ремінець трохи темніший за еталон. 1671 × 941. Попередня версія: `hero-01_v1.png` |
| `WHY-01` | `why-01.png` | ChatGPT | **Затверджено (2026-11-25):** екстремальне макро циферблата Meridian, 3:2; дві листоподібні стрілки на 10:10, центральний вузол різкий, радіальне шліфування чітко видно, край циферблата й безель у розфокусі, один відблиск на склі, без цифр і знаків. 1536 × 1024 (потрібно 2400 × 1600, апскейл на кроці 5). Зауваження: циферблат трохи тепліший за `meridian-d1` (≈ `#C3A992`–`#D4B79E` проти `#B3A391`); прийнято як є. Файл перейменовано з `73cb9177-….png` |
| `WHY-02` | `why-02.png` | ChatGPT | **Затверджено (2026-11-25):** екстремальне макро коньячного ремінця Aurea, 3:2; зерно шкіри чітко видно, одна строчка й закруглений край, решта в м'якому розфокусі, без пряжки й корпусу, без знаків. 1536 × 1024 (апскейл на кроці 5). Зауваження: шкіра на світлих ділянках трохи насиченіша й рудіша за `aurea-d3` (≈ `#98461A`) і орієнтир `#8F4F25`; нитка трохи світліша за шкіру; прийнято як є. Файл перейменовано з `b07722db-….png` |
| `WHY-03` | `why-03.png` | ChatGPT | **Затверджено (2026-11-25):** макро боку корпусу й вушка Alba, 3:2; сатиноване шампанське золото з видимим шліфуванням, тонка полірована фаска зі світлом уздовж краю, частина перламутрового циферблата й кремового ремінця зі строчкою в тон, без знаків. 1536 × 1024 (апскейл на кроці 5). Зауваження: золото трохи рожевуватіше за орієнтир (тон ≈ 26° проти 29°), у межах прийнятого `alba-d2` (≈ 25°); ремінець у кадрі (не заборонявся). Файл перейменовано з `9941d58d-….png`. **Три кадри `WHY-01`–`03` готові** |
| `EMO-01` v0 | `emo-01_v0-rejected.png` | ChatGPT | **Відхилено:** вертикальне передпліччя, ремінець ішов уздовж руки й обривався посеред передпліччя, не огортаючи зап'ясток; рука як труба. Причина в нашому блоці C |
| `EMO-01` v2 | `emo-01_v2-rejected.png` | ChatGPT | **Відхилено:** динамічна композиція, але час приблизно 9:03 замість 10:10, циферблат нахилений, видно велику тильну частину кисті |
| `EMO-01` | `emo-01.png` | ChatGPT | **Затверджено (2026-11-25):** горизонтальне зап'ястя, рукав зліва в тіні (≈ `#000`), годинник на ~68% ширини, 10:10, дизайн Aurea збережено, без пальців. 1671 × 941 (апскейл на кроці 5). Зауваження: шкіра трохи оранжевувата (≈ `#DA9964`), нитка світліша за шкіру |
| зайвий кадр | `_unused/meridian-extra-closeup.png` | ChatGPT | Зайвий дубль крупнішого `-main`; прибрано з робочої папки в `_unused` |

**Рішення (2026-11-21):** основний інструмент для всієї серії — **ChatGPT**. Gemini випробувано й відхилено (нестабільність дизайну, менший файл). Інструменти в одній серії не змішуємо.

Примітка: розмір усіх кадрів ChatGPT 1122 × 1402 (менше за вимогу 2000 px). Рішення про апскейл відкладено до кінця пробного раунду.

## 12. Готові промпти: деталі Meridian (раунд 1)

Генеруємо в **тому самому чаті ChatGPT**, де створено `meridian-main`, із вкладеним еталоном `creativity/meridian-main.png`. Кожен промпт: еталон-преамбула + A + B + C + D. Тексти для копіювання наведено в чаті з відповіддю 2026-11-21 і повторюються тут за потреби в розділі 3–5 (блоки A, B, D незмінні).

Преамбула для всіх кадрів із еталоном:
`Use the attached image as the exact reference for the watch design. Keep the watch identical: same case shape, dial, hands, strap and metal color.`

Блоки C: `-d1` (циферблат), `-d2` (заводна головка), `-d3` (ремінець) — див. розділ 4.

## 13. Кольорові орієнтири для промптів (затверджено 2026-11-21)

Опис кольору словами ChatGPT тлумачить по-різному (на Alba це дало то жовте, то рожеве золото). Тому колір закріплюємо **трьома способами разом**: (1) слова, (2) конкретні HEX-орієнтири в блоці B, (3) кадр-еталон у вкладенні. HEX беремо з прийнятих кадрів (замір середнього кольору) або, для нових моделей, пропонуємо й затверджуємо до генерації.

Ці HEX — лише орієнтири для зображень, **не токени сайту** і в дизайн-систему не додаються.

Формула в блоці B: `<метал> (mid-tone #…, highlights #…, shadows #…)`; у фінальному рядку блоку C для кадрів з еталоном: `Match the colors of the attached reference image exactly. Do not invent other tints.`

| Модель | Елемент | Орієнтири |
|---|---|---|
| **Alba** | метал (шампанське золото) | mid-tone `#B88A5E`, highlights `#D2A37A`, shadows `#956D4B` |
| **Alba** | циферблат | теплий кремовий перламутр (≈ `#E6CDB9`) |
| **Aurea** | метал (матове жовте золото) | mid-tone `#C4993F`, highlights `#E2BE6E`, shadows `#8A6628` |
| **Aurea** | циферблат (шампань, градієнт) | центр `#EBDDBB`, край `#C7AD7E` |
| **Aurea** | ремінець (коньяк) | mid-tone `#8F4F25`, highlights `#B8703A`, shadows `#4F2A14` |

Картка Alba (блок B) у промптах доповнюється: `Case in satin-brushed pale champagne gold (mid-tone #B88A5E, highlights #D2A37A, shadows #956D4B), slightly pinkish and less saturated than yellow gold, not rose gold.`

| **Vesper** (затверджено 2026-11-21) | метал (срібло зі сталевим відтінком) | mid-tone `#B4B2AD`, highlights `#E3E1DC`, shadows `#6F6D69` |
| **Vesper** | циферблат (темно-бордовий) | центр `#5A1F2B`, край `#33121A` |
| **Vesper** | ремінець (темно-бордова шкіра) | mid-tone `#4E1A26`, highlights `#6E2A38`, shadows `#2A0E15` |
| **Nocturne** (затверджено 2026-11-21) | корпус (чорне матове покриття) | mid-tone `#26231F`, highlights `#5A544C`, shadows `#0F0D0B` |
| **Nocturne** | золоті акценти (заводна головка, деталь краю, риски, стрілки, акцент пряжки) | mid-tone `#BE9448`, highlights `#E0BE72`, shadows `#7E5E26` |
| **Nocturne** | циферблат (глибокий чорний) | центр `#14120F`, край `#080706` |
| **Nocturne** | ремінець (чорний каучук із текстурою) | mid-tone `#1A1816`, highlights `#3E3A36` |
| **Equinox** (затверджено 2026-11-21) | корпус і браслет (щітковане нейтральне срібло) | mid-tone `#A8A6A1`, highlights `#D8D6D1`, shadows `#6A6864` |
| **Equinox** | золоті деталі (лунетка, заводна головка, риски, стрілки) | mid-tone `#BE9448`, highlights `#E0BE72`, shadows #7E5E26 |
| **Equinox** | циферблат: ліва половина / права половина | `#D9D2C3` / `#2B2A2A` |
| **Meridian** (виміряно на прийнятому `meridian-main`, орієнтовно) | метал (щітковане срібло) | середній тон ≈ `#968777` (тепла сталь) |
| **Meridian** | циферблат | центр ≈ `#B3A391` (світле тепле срібло) |
| **Meridian** | ремінець (чорна шкіра) | ≈ `#1D1711` |

Інші моделі додаємо в цю таблицю перед їхньою генерацією.

## 13а. Примітка про тло зображень (виявлено 2026-11-21)

Виміряно кути прийнятих кадрів: тло майже суцільно чорне (≈ `#000000`–`#050201`), а тло сайту `canvas` = `#0B0A09` (трохи світліше). На сторінці це може дати ледь помітну темнішу «плашку» довкола зображення. Рішення для Етапу 8 (не зараз): м'який перехід краю зображення в тло (маска/градієнт) або вирівнювання чорного під `canvas`; вирішимо під час верстки.

## 14. HERO-01 (Aurea, 16:9)

Блок C для hero: `Aspect ratio 16:9, horizontal. Three-quarter view of the watch, large, placed on the right third of the frame; strap curving naturally and running off the top and bottom of the frame; warm light grazing the case; the left 60% of the frame is empty, soft dark space (solid warm black #0B0A09) reserved for a headline. Time set to 10:10. One short, subtle highlight on the glass.` Еталон: `aurea-main.png` у вкладенні; блок B Aurea з HEX (розділ 13); рядок про точну відповідність кольорів; прохання про найвищу доступну роздільність. Після генерації перевіряємо результат і лише тоді вирішуємо питання збільшення роздільної здатності.

## 15. EMO-01: уточнення блоку C (2026-11-25)

Перший блок C для `EMO-01` (вертикальне передпліччя) призводив до помилки: ремінець огортає зап'ясток **поперек** руки, тож при вертикальній руці ChatGPT клав його вздовж передпліччя. Робочий варіант: **горизонтальне передпліччя**, рукав зліва (його край ≈ 40% ширини), зап'ясток із годинником ≈ 68% ширини, кадр обрізано по зап'ястку (без пальців), ремінець іде вертикально поперек руки, 12 о 12-й годині вгорі; чорний рукав у глибокій тіні слугує темним місцем під заголовок. Еталони у вкладенні: `aurea-main.png` і `aurea-hand.png`; не додавати невдалі кадри як зразок (ChatGPT копіює композицію). Загальне правило для всіх кадрів на руці: напрям руки має бути таким, щоб ремінець огортав зап'ясток.

## 9. Пробні кадри (поетапна генерація)

Перший раунд, лише це:

1. **Серія Meridian:** `meridian-main` → `meridian-hand` (це PROBE-01) → `meridian-d1`, `d2`, `d3`. Перевіряємо сталість дизайну на п'яти кадрах.
2. **`alba-hand`** (PROBE-02): жіноча рука, тонкий годинник.

Після цього разом вирішуємо: чи достатня якість, чи треба міняти промпти, чи робимо кадри на руці для всіх моделей. Лише тоді переходимо до решти.

## 16. Перегенерація `vesper-d3` (2026-11-26)

> Причина: задня кришка в розфокусі заокруглена значно сильніше, ніж прямокутний корпус еталона `vesper-main`. Вкладення в такому порядку: 1) `creativity/vesper-main.png` (дизайн), 2) `creativity/vesper-d3.png` (композиція). Блоки A, B, D дослівні. Новий файл: `creativity/vesper-d3_new.png`; заміна лише після затвердження.

```
I have attached two images.
Image 1 is the exact reference for the watch design.
Image 2 is the exact reference for composition, framing, camera angle, lighting and colors.
Recreate image 2 and change only one thing: the shape of the watch case seen from behind
in the lower right part of the frame.

Photorealistic luxury product photograph, quiet and warm mood. One warm key light
from the side, deep soft black shadows, no gray haze, no neon. Background is a
solid warm black (#0B0A09), seamless, no visible edge or horizon. Overall palette:
warm gold and champagne, neutral silver, no blue, green or pink tints in the
shadows. Soft contrast, blacks not crushed to zero, case details remain readable.
Materials: matte or satin gold, brushed steel, leather with visible grain, glass
with one short clean highlight. Restrained, elegant, not flashy.

THE WATCH (identical in every image, do not alter): an elongated rectangular
women's wristwatch, case about 42 mm long and 28 mm wide, slim. Case in polished
silver-toned steel. Deep burgundy dial, no numerals, thin silver hour markers.
Two thin silver hands only (hour and minute), no seconds hand, no date, no
sub-dials. Slim silver crown, no engraving. Dark burgundy leather strap, fine
grain, tone-on-tone stitching, silver pin buckle.

Aspect ratio 1:1. Macro close-up of the strap: texture, stitching and buckle.
Keep exactly as in image 2: the position, size and angle of the strap, the silver pin
buckle and its tongue, the two leather keeper loops, the strap holes, the stitching,
the leather grain, the burgundy color, the silver metal color, the light and the
sharp focus on the buckle.

THE ONLY CORRECTION: behind the strap, in the lower right, the watch is seen from the
back. Its case must be the same elongated rectangle as in image 1: two long straight
parallel sides, two short straight ends, and only small softly rounded corners, with the
same corner radius as in image 1. Show at least one clear corner where a straight long
side meets a straight short end. Lugs sit at the corners of a short end. Plain smooth
silver case back, flat, with no engraving. It must not look round, oval or cushion
shaped. It stays softly out of focus, as in image 2. The dial is not visible.

No text, no letters, no numerals, no logos, no brand marks, no engravings, no
watermarks. Do not copy any real watch design or brand. No extra jewelry, no other
watches, no reflections of people. No cold blue light, no glow around the glass,
no vignette, no heavy filters, no piles of gold, no diamonds, no mechanism or
movement visible.

Please output at the highest available resolution.
```

**Результат (2026-11-26):** перший кадр **затверджено**; тепер `creativity/vesper-d3.png`, попередній — `vesper-d3_v1.png`. Прямокутна задня кришка з прямими сторонами; кут трохи гостріший, ніж на еталоні, прийнято. Збільшення звичайне ×2, див. розділ 14 `05-image-specs.md`.
