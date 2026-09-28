# Cargent — брендовое 3D-motion видео

**Хронометраж:** 30 секунд.
**Формат:** мастер 16:9 (1920×1080), кроп 9:16 для Reels и Shorts.
**Идея:** «Логистика, которая звонит сама».

Видео чередует два мира:

- **Реальный.** Аэросъёмка трасс и складов в золотой дымке, в том же виде, что шапка письма и обои.
- **3D.** Матовые предметы цвета кости и льна, как из глины или бумаги, висят в той же тёплой дымке. Акцент один — ember `#f54e00`, светящаяся точка или линия.

Людей в кадре нет, никакой мрачности, неона и «синего AI».

---

## Общий стиль

Эти блоки уже вшиты в промпты каждой сцены ниже — копируйте промпт сцены целиком. Здесь они для справки.

Общий хвост (есть в каждом Image-промпте):

```
shot on Kodak Portra 800, fine film grain, golden hour, thick warm atmospheric haze,
sun low in the upper right behind the haze, soft red-orange lens flare orb,
low contrast, lifted blacks, honey / amber / peach palette with soft brown-grey shadows,
calm and optimistic mood, no text, no logos, no people
```

3D-блок (в начале Image-промптов сцен 2–6):

```
minimal 3D render, matte clay-like materials in warm off-white (#f2f1ed) and linen (#e6e5e0),
soft rounded edges (small 4px-like bevels), single glowing accent in vivid orange (#f54e00),
floating in warm golden haze, soft global illumination, shallow depth of field
```

**Негатив** (продублирован в каждой сцене): `text, letters, watermark, logo, people, faces, neon, blue tint, cyberpunk, dark, gloomy, rain, night, harsh contrast, oversaturated, plastic glossy`

- **Картинки** генерируйте в 16:9, а вертикальную версию получайте кропом по центру. Если модель умеет, лучше сразу сделать отдельный рендер 9:16.
- **Видео** генерируйте по схеме image→video: первый кадр — картинка сцены, в промпт пишется только движение.

---

## Раскадровка

### 1. Трасса · 0:00–0:04

- **Кадр:** аэросъёмка сверху-сбоку. Трасса уходит в дымку, по ней едут фуры, у дороги стоят склады. Как на шапке письма.
- **Image:**
  ```
  aerial drone view of a long highway with white semi-trucks stretching into the distance,
  large logistics warehouses along the road, fields, the road fades into golden haze,
  shot on Kodak Portra 800, fine film grain, golden hour, thick warm atmospheric haze,
  sun low in the upper right behind the haze, soft red-orange lens flare orb,
  low contrast, lifted blacks, honey / amber / peach palette with soft brown-grey shadows,
  calm and optimistic mood, no text, no logos, no people
  ```
- **Motion:**
  ```
  slow steady drone push forward along the highway, trucks moving, gentle parallax, haze drifting,
  keep the Kodak Portra 800 film look, fine grain, warm golden haze, no text, no people
  ```
- **Негатив:** `text, letters, watermark, logo, people, faces, neon, blue tint, cyberpunk, dark, gloomy, rain, night, harsh contrast, oversaturated, plastic glossy`
- **VO:** «Каждый день диспетчер делает сотни звонков.»

### 2. Хаос · 0:04–0:08

- **Кадр:** 3D. В дымке висят десятки матовых телефонных трубок и бумажных карточек. Они слегка вибрируют, будто всё звонит одновременно.
- **Image:**
  ```
  minimal 3D render, matte clay-like materials in warm off-white (#f2f1ed) and linen (#e6e5e0),
  soft rounded edges (small 4px-like bevels), single glowing accent in vivid orange (#f54e00),
  floating in warm golden haze, soft global illumination, shallow depth of field,
  dozens of matte clay retro telephone handsets and blank paper cards floating chaotically
  in mid-air, slightly overlapping, warm golden haze background,
  shot on Kodak Portra 800, fine film grain, golden hour, thick warm atmospheric haze,
  sun low in the upper right behind the haze, soft red-orange lens flare orb,
  low contrast, lifted blacks, honey / amber / peach palette with soft brown-grey shadows,
  calm and optimistic mood, no text, no logos, no people
  ```
- **Motion:**
  ```
  objects gently vibrate and drift, slow camera orbit, subtle rumble,
  keep the Kodak Portra 800 film look, fine grain, warm golden haze, no text, no people
  ```
- **Негатив:** `text, letters, watermark, logo, people, faces, neon, blue tint, cyberpunk, dark, gloomy, rain, night, harsh contrast, oversaturated, plastic glossy`
- **VO:** «Ищет машину, торгуется о ставке, переписывает данные в таблицы.»

### 3. Точка · 0:08–0:12

- **Кадр:** хаос застывает. В центре зажигается маленькая оранжевая светящаяся точка. Трубки и карточки плавно разлетаются и растворяются в дымке, остаётся чистое пространство.
- **Image:**
  ```
  minimal 3D render, matte clay-like materials in warm off-white (#f2f1ed) and linen (#e6e5e0),
  soft rounded edges (small 4px-like bevels), single glowing accent in vivid orange (#f54e00),
  floating in warm golden haze, soft global illumination, shallow depth of field,
  a single small glowing vivid orange orb in the center of empty warm golden haze,
  a few matte clay objects dissolving at the edges of frame,
  shot on Kodak Portra 800, fine film grain, golden hour, thick warm atmospheric haze,
  sun low in the upper right behind the haze, soft red-orange lens flare orb,
  low contrast, lifted blacks, honey / amber / peach palette with soft brown-grey shadows,
  calm and optimistic mood, no text, no logos, no people
  ```
- **Motion:**
  ```
  floating objects slow down and drift outward, fading into haze, the orange orb pulses once softly,
  keep the Kodak Portra 800 film look, fine grain, warm golden haze, no text, no people
  ```
- **Негатив:** `text, letters, watermark, logo, people, faces, neon, blue tint, cyberpunk, dark, gloomy, rain, night, harsh contrast, oversaturated, plastic glossy`
- **VO:** «Cargent берёт это на себя.»

### 4. Звонки · 0:12–0:17

- **Кадр:** из точки выходит тонкая оранжевая звуковая волна, как голос. Она разветвляется на линии, и те тянутся к маленьким матовым фурам на рельефной «карте» из светлой глины.
- **Image:**
  ```
  minimal 3D render, matte clay-like materials in warm off-white (#f2f1ed) and linen (#e6e5e0),
  soft rounded edges (small 4px-like bevels), single glowing accent in vivid orange (#f54e00),
  floating in warm golden haze, soft global illumination, shallow depth of field,
  a thin glowing orange sound waveform line emerging from an orb and branching into several lines
  that reach small matte clay semi-trucks placed on a soft off-white clay relief map,
  isometric-ish high angle view,
  shot on Kodak Portra 800, fine film grain, golden hour, thick warm atmospheric haze,
  sun low in the upper right behind the haze, soft red-orange lens flare orb,
  low contrast, lifted blacks, honey / amber / peach palette with soft brown-grey shadows,
  calm and optimistic mood, no text, no logos, no people
  ```
- **Motion:**
  ```
  waveform travels outward and branches, each line reaches a truck and the truck softly lights up,
  slow camera crane down,
  keep the Kodak Portra 800 film look, fine grain, warm golden haze, no text, no people
  ```
- **Негатив:** `text, letters, watermark, logo, people, faces, neon, blue tint, cyberpunk, dark, gloomy, rain, night, harsh contrast, oversaturated, plastic glossy`
- **VO:** «AI-агенты сами обзванивают перевозчиков и договариваются о ставке.»

### 5. Карточка · 0:17–0:21

- **Кадр:** над картой собирается матовая карточка цвета кости со скруглёнными углами. На ней будущие строки маршрута, а цифра ставки подсвечена ember. Карточка ложится в аккуратную стопку.
- **Image:**
  ```
  minimal 3D render, matte clay-like materials in warm off-white (#f2f1ed) and linen (#e6e5e0),
  soft rounded edges (small 4px-like bevels), single glowing accent in vivid orange (#f54e00),
  floating in warm golden haze, soft global illumination, shallow depth of field,
  a single floating rounded rectangular matte off-white card with blank placeholder lines
  and one small glowing orange highlight, a neat stack of identical cards below it,
  warm golden haze,
  shot on Kodak Portra 800, fine film grain, golden hour, thick warm atmospheric haze,
  sun low in the upper right behind the haze, soft red-orange lens flare orb,
  low contrast, lifted blacks, honey / amber / peach palette with soft brown-grey shadows,
  calm and optimistic mood, no text, no logos, no people
  ```
- **Motion:**
  ```
  card assembles from thin layers, rotates slightly and settles onto the stack with a soft landing,
  keep the Kodak Portra 800 film look, fine grain, warm golden haze, no text, no people
  ```
- **Негатив:** `text, letters, watermark, logo, people, faces, neon, blue tint, cyberpunk, dark, gloomy, rain, night, harsh contrast, oversaturated, plastic glossy`
- **VO:** «Каждая сделка сама попадает в систему — без ручного ввода.»
- **Монтаж:** текст на карточке («Москва → Казань», «Ставка 84 000 ₽») наложить в монтаже шрифтом Manrope. Нейросеть текст испортит.

### 6. Интеграции · 0:21–0:25

- **Кадр:** три матовых блока из светлой глины стоят в ряд. Стопка карточек соединяется с ними тонкими оранжевыми линиями.
- **Image:**
  ```
  minimal 3D render, matte clay-like materials in warm off-white (#f2f1ed) and linen (#e6e5e0),
  soft rounded edges (small 4px-like bevels), single glowing accent in vivid orange (#f54e00),
  floating in warm golden haze, soft global illumination, shallow depth of field,
  three identical rounded matte off-white clay blocks in a row, thin glowing orange lines
  connecting them to a small stack of cards in the foreground, warm golden haze, clean composition,
  shot on Kodak Portra 800, fine film grain, golden hour, thick warm atmospheric haze,
  sun low in the upper right behind the haze, soft red-orange lens flare orb,
  low contrast, lifted blacks, honey / amber / peach palette with soft brown-grey shadows,
  calm and optimistic mood, no text, no logos, no people
  ```
- **Motion:**
  ```
  orange lines draw from the card stack to each block one by one, each block gets a soft glow,
  slow lateral camera slide,
  keep the Kodak Portra 800 film look, fine grain, warm golden haze, no text, no people
  ```
- **Негатив:** `text, letters, watermark, logo, people, faces, neon, blue tint, cyberpunk, dark, gloomy, rain, night, harsh contrast, oversaturated, plastic glossy`
- **VO:** «Работает с ATI.SU, Битрикс24 и 1С.»
- **Монтаж:** подписи ATI.SU / Битрикс24 / 1С поставить на блоки в монтаже, Manrope, цвет ink.

### 7. Логотип · 0:25–0:30

- **Кадр:** снова реальная аэросъёмка, камера поднимается над трассой в дымку, к солнцу. Из блика проявляется белый логотип Cargent по центру. Ниже появляется CTA.
- **Image:**
  ```
  high aerial view above a highway and warehouses dissolving into dense golden haze,
  large soft sun glow in upper right, lots of empty calm space in the center,
  shot on Kodak Portra 800, fine film grain, golden hour, thick warm atmospheric haze,
  sun low in the upper right behind the haze, soft red-orange lens flare orb,
  low contrast, lifted blacks, honey / amber / peach palette with soft brown-grey shadows,
  calm and optimistic mood, no text, no logos, no people
  ```
- **Motion:**
  ```
  slow drone rise and tilt up into the haze and sun glow, lens flare slowly blooms,
  keep the Kodak Portra 800 film look, fine grain, warm golden haze, no text, no people
  ```
- **Негатив:** `text, letters, watermark, logo, people, faces, neon, blue tint, cyberpunk, dark, gloomy, rain, night, harsh contrast, oversaturated, plastic glossy`
- **VO:** «Cargent. Логистика, которая звонит сама.»
- **Монтаж:**
  - белый логотип `brand/logo-png/cargent-logo-white.png` проявляется через blur 20→0 px и opacity 0→100 за 1 с;
  - под ним строка «Демо-доступ на 20 минут — app.cargent.su» (Manrope 400, белый 80%).

---

## Озвучка

**Текст целиком.** Около 60 слов, это примерно 26 секунд в спокойном темпе. Последние 3–4 секунды остаются на логотип и музыку.

> Каждый день диспетчер делает сотни звонков.
> Ищет машину, торгуется о ставке, переписывает данные в таблицы.
> *(пауза)*
> Cargent берёт это на себя.
> AI-агенты сами обзванивают перевозчиков и договариваются о ставке.
> Каждая сделка сама попадает в систему — без ручного ввода.
> Работает с ATI.SU, Битрикс24 и 1С.
> *(пауза)*
> Cargent. Логистика, которая звонит сама.

**Произношение.** Для TTS лучше подать текст так:

- «ай-агенты» или «эй-ай агенты» — выберите один вариант и держите его везде;
- «ати су»;
- «битрикс двадцать четыре»;
- «один эс»;
- «карджент» — **сверьте, как вы сами произносите бренд**.

**Промпт для голоса:**

```
Russian male voice, 30–40 years old, calm, warm and confident, low-mid pitch,
unhurried pace with natural pauses, soft studio sound, close mic, no radio-announcer tone,
no excitement, sounds like a thoughtful founder explaining something simple.
```

Альтернатива — женский голос с той же подачей: `Russian female voice, 30–40, calm, warm, confident…`.

---

## Музыка и звук

- **Музыка:** эмбиент или мягкая электроника, 80–90 BPM. Тёплые пэды и лёгкая пульсация. В сцене 2 нарастает, на сцене 3 почти тишина, с 4-й сцены вступает ровный ритм, в финале раскрывается и затихает.
  ```
  warm ambient electronic, soft analog pads, gentle pulse, optimistic, minimal, 85 bpm,
  builds slightly then resolves, no vocals
  ```
- **SFX:**
  - сцена 1: ветер и далёкий гул трассы;
  - сцена 2: приглушённые звонки и шорох бумаги, наложенные друг на друга;
  - сцена 3: тишина и мягкий «пинг» точки;
  - сцены 4–6: тонкие «whoosh» по линиям, мягкий стук карточки о стопку, короткие тики подключений;
  - сцена 7: мягкий подъём, без «эпичного» удара.

---

## Монтаж

- **Переходы:** аэро → 3D через сгущение дымки (белёсый fade в цвет `#e8c98f`). Между 3D-сценами — склейка по движению оранжевой линии или точки.
- **Цвет:** на всех клипах один LUT. Тёплый баланс, приподнятые чёрные, лёгкое зерно поверх всего.
- **Титры:** Manrope 400, никаких капсов и курсива, цвета белый или ink.
- **9:16:** держите объекты в центральной трети. Логотип и CTA в вертикали поднимите чуть выше центра.
- **Экспорт:** H.264, 1080p, 25 fps. Отдельно сделайте версию без звука с субтитрами для лент.
