---
name: thai-sitcom-animator
description: >-
  Use when creating, scripting, rigging, voicing, or rendering 2D flat-color Adult Cartoon
  Sitcom animations in Thai (clean ink outlines, half-lidded expressive eyes, everyday Thai
  street/cafe/office/apartment environments, recurring cast characters, relatable Thai comedy,
  social media gags, HyperFrames Studio, 16:9 MP4, or 9:16 vertical Shorts/Reels/TikTok).
---

# Thai Adult Cartoon Sitcom Animator (`thai-sitcom-animator`)

Production workflow for **Adult Cartoon Sitcom Style** Thai animations (`#18181B` dark ink outlines, warm flat colors + 1-step cel shading, half-lidded `eyelid: 0.42` eyes, blurred Clean Setups + **6-Mode Punchline Toolkit**) built on **HyperFrames** and Gemini TTS.

> **Deep References & Token-Saver Rules (อ่านเท่าที่จำเป็น — ห้ามอ่าน `core.js` 123 KB ทั้งไฟล์!):**
> - **Canvas2D API + Built-in `sfx`/`bed` Cheat Sheet (~5 KB):** [`references/core-api.md`](./references/core-api.md) *(ใช้ไฟล์นี้แทน `core.js` 123 KB และไม่ต้องเปิด `reallens-audio-director` 20 KB สำหรับตอนปกติ)*
> - **Visuals, Thumbnails, SEO & Multi-Agent (`> 25` scenes only):** [`references/sitcom-visual-and-comedy-guide.md`](./references/sitcom-visual-and-comedy-guide.md)
> - **Custom Voice/SFX Authoring Only:** [`../reallens-audio-director/SKILL.md`](../reallens-audio-director/SKILL.md)

---

## 1. Iron Rules & Token-Lean Pipeline

1. **1-Command Bootstrap & Zero Cross-Episode Reading:** สร้างโปรเจกต์ด้วย `node "<SKILL_DIR>/scripts/init_episode.js" <dir>` (ก๊อป starter ไฟล์ + ผูก shared `node_modules` ใน 1 คำสั่ง); ห้ามอ่าน/ก๊อปปี้ `episode.js`, `views.js`, `packaging.json` จากโปรเจกต์เก่า
2. **Token-Lean Execution (`views.js` + Vision + `--quiet`):**
   - **Shared Background Helpers (`views.js`):** เขียน **2–4 Background Helper หลัก** (ใส่ `blurLayer(..., 'cacheKey')`) ไว้ต้นไฟล์ `views.js` แล้วให้ `VIEWS.<scene>` เรียกซ้ำพร้อมเปลี่ยนมุมกล้อง/ตัวละคร/ท่าตบมุก (**ลด Output Token 40–60%!**), แก้ฉากด้วย `edit_file` ห้ามเขียนทับทั้งไฟล์
   - **Single-Agent by Default (`<= 25` scenes):** ทำครบในเธรดเดียว (`Model: "flash"` กับ QA/SEO เฉพาะงานใหญ่ `> 25` ซีน), ใช้ [`references/core-api.md`](./references/core-api.md) แทน `core.js`, ใช้ `--quiet` (`npm run audio:quiet`, `npm run master`, `npm run inspect`) และเปิดดูเฉพาะ `audit_all_scenes.png` ใบเดียวใน Gate 1 (+ `/compact` หลังผ่าน Gate 1/2)
3. **Clean Setup + Diverse 6-Mode Punchline Toolkit (`#18181B` Ink Outlines):**
   - **Clean Setup:** ปิด `drawCard`, `drawTele`, `drawChapter` (`chapter:`, `tele:`, `hud:` ห้ามใส่ใน `episode.js`) เบลอฉากหลังด้วย `blurLayer(c, 2.0, ..., '', 'cacheKey')` แล้ววางตัวละครใหญ่ (`1.38–1.58`) **ไม่มีขอบสติกเกอร์ขาวช่วงปูเรื่อง**
   - **No Back-to-Back Punchline Repeat & No Canvas Unicode Emoji:** สลับใช้ `punchDeadpanZoom`, `punchFreezeSpotlight`, `punchMangaImpact`, `punchEvidenceCutIn`, `punchInScenePopOut`, `punchExpectationRip` + `cameraRig()` (`zoom` / `snapAt` / `shakeAt`, ห้ามซ้ำเฟรมนิ่ง > 2 ซีน), ใช้เวกเตอร์ (`drawSparkleVec`) แทนอิโมจิเสมอ และใช้ `poseFloorSit` / `poseSit` / `poseSquat` ให้ถูกกับเฟอร์นิเจอร์ (ห้ามใช้ `poseKneel` นั่งพื้น!)
4. **Cast, Lip-Sync & Audio Lock (`Puck` + `CAST` + `PR0NUNCIATION_MAP`):**
   - ตัวละคร: `ton` (`Puck`), `fah`/`sales_girl` (`Kore`), `boss` (`Charon`), `barista`/`rider`/`friend_male` (`Fenrir`), `mother`/`auntie` (`Aoede`) + `impersonate` + `exprAt` + `talking: true` + `gloom`
   - `generate_audio.js` คุมเสียง `-16.0 LUFS` + **Dual-Bus Ducking** + `normalizeThaiForTTS` + `inspectVoClipClarity` (`pronunciation_report.json`)
   - คลิป Shorts (`45–60s` แบบ `events` / `single` / ไม่เกิน `2` ตอนพร้อม 3s recap): คุมซับสั้น `<= 24–26` ตัวอักษร, 3s hook ทันที (`t0 = 0.00s`), **ห้ามพูด "ฝากกดไลก์ กดแชร์"** ช่วงจบ ใช้ `drawShortsEndingCTA` + คำถาม/ปมท้ายเรื่อง
5. **High-CTR Thumbnails, Covers & SEO:**
   - **SEO Title:** ชื่อเหตุการณ์ขึ้นหน้าสุด `<= 38` ตัวอักษร (`<= 45` คลิปเต็ม) + `| [ชื่อซีรีส์]` (**ห้ามขึ้นต้นด้วย `EP 1:` / `เหตุการณ์ #1:` / `จบในคลิป:`**)
   - **Thumbnails (`render_pro_thumbnails.js`) & Shorts Overlays (`generate_shorts_overlays.js`):** ฉากจริงจาก `views.js` + `drawStickerPerson` ท่าธรรมชาติ (`posePanic`/`poseFacepalm`/`posePoint`) — **ปิด Pill แดง, Telemetry บนปก, กรอบเหลือง/Viewfinder แดง, และ Stamp ด้านล่าง**

---

## 2. Production Workflow (2-Gate Review + Single-Turn `preflight`)

> **⏸️ 2-GATE MANDATORY USER REVIEW RULE:**
> - **Gate 1 (ก่อนเรนเดอร์คลิปยาว):** หลังรัน `npm run preflight` ต้องส่ง `audit_all_scenes.png` + `scene_review.html` ให้ผู้ใช้ตรวจและอนุมัติก่อนเสมอ **ห้ามรัน `render:fast` / `hf.js render` อัตโนมัติ**; แก้เฉพาะบางฉากใช้ `node audit_all_scenes.js --scenes <เลขฉาก>`
> - **Gate 2 (ก่อนทำคลิปสั้น):** หลังเรนเดอร์ `master_hf.mp4` + ปก 16:9 เสร็จ **ต้องส่งให้ผู้ใช้ตรวจก่อนทำ Stage B (Shorts) เสมอ** *(ยกเว้นกรณีสั่งทำ Shorts ตั้งแต่ต้น)*

```bash
# --- Stage A1: Init, Audio & Single-Turn Preflight ---
node "<SKILL_DIR>/scripts/init_episode.js" <dir>   # 0. Copy starters + link shared node_modules (1 turn)
npm run audio:quiet                                # 1. Parallel TTS (Puck + CAST) + Dual-Bus SFX (-16 LUFS, 1-line log)
npm run preflight                                  # 2. sync + audit_all_scenes (1 turn! เฉพาะ Studio รัน preflight:hf)
# node audit_all_scenes.js --scenes 2,5            #    Re-audit ONLY edited scenes
# ⏸️ GATE 1: ส่ง audit_all_scenes.png + scene_review.html ให้ผู้ใช้อนุมัติ -> แนะนำ /compact

# --- Stage A2: Single-Turn Long-Form Master, Thumbnails & QA (หลังผ่าน Gate 1) ---
npm run master                                     # 3. render:fast (1080p@30fps NVENC) + thumbs + inspect --quiet (1 turn!)
# ⏸️ GATE 2: ส่ง master_hf.mp4 + ปก 16:9 ให้ผู้ใช้ตรวจก่อนเริ่ม Shorts -> แนะนำ /compact

# --- Stage B: Uniform 1:1 Vertical Shorts (หลังผ่าน Gate 2) ---
npm run shorts:all                                 # 4. Overlays + render_all_shorts (default --framing crop 1:1) + covers
node inspect_video.js shorts/<clip>.mp4 --shorts --strict --quiet
```
*(ดู Schema, 6-Mode details, SEO formula และ >25-scene Multi-Agent briefs ได้ใน [`references/sitcom-visual-and-comedy-guide.md`](./references/sitcom-visual-and-comedy-guide.md))*
