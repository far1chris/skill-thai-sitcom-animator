# Thai Sitcom `core.js` API Reference (Token-Saver Cheat Sheet)

> **TOKEN-SAVER RULE:** NEVER `read_file` `templates/core.js` (~123 KB / ~36,100 tokens) when authoring `views.js` or `episode.js`. Use this compact API reference (~3 KB / <900 tokens).

## Constants, Cast & Palette
- `W = 1280`, `H = 720`, `SHORTS_W = 1080`, `SHORTS_H = 1920`, `TAU = Math.PI * 2`
- `FONT = "'Kanit','Leelawadee UI','Tahoma',sans-serif"`, `INK_OUTLINE = '#18181B'`
- `CAST`: `'ton'` (deadpan office guy), `'fah'` (energetic friend), `'boss'` (smiling manager), `'barista'` (calm cafe worker), plus `PROTAGONIST`

## Math, Color, Typography & Camera
- `clamp(v, a = 0, b = 1)`, `lerp(a, b, k)`, `ease(k)`, `easeOut(k)`, `easeBack(k)`, `hash(n)`, `prog(t, startA, endB)` *(always absolute `endB`)*
- `mix(hexA, hexB, k)`, `rgba(hex, a)`, `rr(c, x, y, w, h, r)`, `inkrr(c, x, y, w, h, r, fillCol, strokeW = 2.6, strokeCol = INK_OUTLINE)`, `cyl(c, x, w, base, hi, sh)`
- `txt(c, s, x, y, sizeNumber, col, weight = 700, align = 'left', base = 'alphabetic')`, `glow(c, x, y, r, col, a)`
- `blurLayer(c, px, fn, extra = '', cacheKey = null)` — **always pass `cacheKey` on static setup backgrounds for 40-60% faster 1080p renders**
- `cameraRig(c, lt, dur, o = {}, drawFn = null)` — `{ focusX, focusY, zoomFrom, zoomTo, push, snapAt, snapDur, snapScale, panX, panY, handheld, shakeAt, shakeDur, shakeAmp }`

## Poses & Sitcom Character Rigs
- **Poses:** `poseWalk(t, speed = 1.6, amp = 0.42)`, `poseStand(t, o = {})`, `poseSit(t, { curb, floor, by })`, `poseFloorSit(t, o)`, `poseKneel(t, o)`, `poseSquat(t, o)`, `posePanic(t, o)`, `poseFacepalm(t, o)`, `posePoint(t, o)`, `poseBike(t, speed = 1.6)`
- **`drawSitcomPerson(c, x, y, s, o = {})`:** `(x, y)` = feet anchor on ground. Options:
  - `cast` (`'ton'|'fah'|'boss'|'barista'`), `colors` (`{ skin, hair, shirt, pants, shoe, glasses }`), `pose`, `dir` (`1|-1`), `t`, `thin`, `back`
  - Expressions: `expr` (`'chill'|'deadpan'|'smirk'|'side_eye'|'awkward'|'shock'|'sigh'|'happy'|'annoyed'`), `exprAt` (`[[1.6, 'shock']]` or `{ at: 1.6, expr: 'shock', sweat: true }`), `talking`, `eyelid`, `gloom` (`0..1`), `sweat`, `sunglasses`
  - Props: `phone`, `coffee`, `receipt`, `creditCard`, `cash50`, `bag`, `flashlight`, `bundle`
- **`drawStickerPerson(c, x, y, s, opts = {}, borderR = 7, overlayFn = null)`** *(punchlines / thumbnails ONLY — omit white border during normal setups)*
- **Vehicles / Props / POV:** `drawBicycle(c, x, y, s = 1, o = {})`, `drawEntity`, `drawJanitor`, `hand(c, x, y, ang = 0, s = 1, o = {})`, `drawPlasticBagsProp`, `drawMarketBagsCluster`, `drawReceiptProp`, `drawCreditCardProp`, `drawCash50Prop`, `drawIcedCoffeeCup`, `drawSmartphoneProp`

## Daylight Setup Stages
- `streetCafeStage(c, t = 0, o = {})`, `officeStage(c, t = 0, o = {})`, `roomInteriorStage(c, t = 0, o = {})`, `splitChatStage(c, t = 0, leftFn, rightFn)`

## 6-Mode Punchline Toolkit & Comedy Vectors *(never repeat same punch mode back-to-back!)*
- `punchDeadpanZoom(c, lt, o = {})` — silent deadpan zoom + forehead gloom + bouncing ellipsis
- `punchFreezeSpotlight(c, lt, o = {})` — B&W freeze + colored spotlight + pointer arrow
- `punchMangaImpact(c, lt, o = {})` — flash + `drawMangaFocusLines` + Dutch tilt + `drawSoulEscape`
- `punchEvidenceCutIn(c, lt, o = {})` — tilted `drawEvidencePhone` + dual `drawComicInset` faces
- `punchInScenePopOut(c, lt, o = {})` — preserves scene + `drawStickerPerson` + `drawVarietyPopText`
- `punchExpectationRip(c, lt, o = {})` — torn-paper split Expectation vs Reality + `drawSparkleVec`
- **Vectors (zero Unicode emoji in Canvas!):** `drawSpeechBubble(c, x, y, text, o)`, `drawVarietyPopText(c, cx, cy, mainText, o)`, `drawEvidencePhone(c, cx, cy, o)`, `drawComicInset(c, x, y, w, h, o, drawContent)`, `drawComicBurst(c, cx, cy, label, o)`, `drawForeheadGloom(c, x, y, s, alpha)`, `drawSoulEscape(c, x, y, t, s)`, `drawSparkleVec(c, sx, sy, sr, fill, stroke)`, `vignette`, `grain`

## Shorts 1:1 Framing & Clean Screen Rules
- **Shorts (`framing=crop` default):** Full-screen uniform `1080x1920` (no Y-stretch). Set **`s.focusX`** (`0..1280`) when subject is off-center, or `s.shortsFraming = 'cinema' | 'contain'` for wide 2-person dialog.
- **Keep screen uncluttered:** Do not set `chapter:`, `tele:`, `card:`, or `hud:` on scenes in `episode.js`.

## Built-In Audio Cues (`s.bed` & `s.sfx`) — No Need to Read `reallens-audio-director`
- **`s.bed`:** `'sunny_street'`/`'street'`, `'cafe_bossa'`/`'cafe'`, `'office_hum'`/`'hum'`, `'upbeat_quirky'`, `'awkward_silence'`, `'none'`
- **`s.sfx` Comedy & Impact (`<= 10%` duck):** `rimshot`/`ba_dum_tss`, `record_scratch`, `boing`, `slide_whistle` (`{ down }`), `cricket`, `sad_trombone`, `vine_boom`, `ding`, `whoosh`, `bike_bell`, `chat_pop`, `line_ping`, `cash_register`, `cafe_door_bell`, `ui_pop`/`pop`, `tick`, `tap`, `step`, `chapter`, `alert`
- **`s.sfx` Ambient (`42%` duck):** `steps` (`{ slow, dur }`), `keyboard`, `slurp`
*(Only open `reallens-audio-director/SKILL.md` or `sitcom-visual-and-comedy-guide.md` if writing `CUSTOM_SFX` or `>25`-scene Multi-Agent briefs.)*

## Output Token Saver (`views.js` Shared Background Helpers)
- Define **2–4 shared setup stage helpers** at the top of `views.js` with `blurLayer(c, 2.0, ..., '', 'cacheKey')`, then keep each `VIEWS.<scene>` concise (**15–25 lines**) by varying `cameraRig`, expressions (`exprAt`), punch mode (`punch*`), and props. Use `edit_file` for selective scene fixes instead of rewriting `views.js` whole.
