# Respawn studio — daily PS2-style reels for @respawnfit.co

Adam (Palestinian creator) runs the Instagram account respawnfit.co. Four short Arabic series are being tested
side by side: one new part of each series per day, posted at 13:00, 16:00, 19:00 and 22:00 (Asia/Jerusalem),
with the order rotated every day so every series gets every time slot. After part 5 we compare series and times.
`state.json` holds the rotation rule, which parts exist and what was posted.

Everything here is made in code: three.js scenes with a PS2 look (`studio/engine.js`), rendered headless,
with synthesized music and game sound effects (`studio/mix.py`). No AI video, no voice.

## The look (keep it the same in every part)

- Vertical 1080x1920. About 20 s (the horror series 24–30 s).
- Low-poly characters from `makePerson`, PS2 post-process (low res, vertex snap, dither, fog).
- **The on-screen game UI is the signature — Adam said it is what makes the videos special.** Dialogue boxes
  with a gold name tag (`panel dlg`), mission popups (`panel mission`), achievement popups, energy bars,
  "MISSION FAILED"/"تم حفظ اللعبة" style cards. All dialogue is written on screen, in Palestinian dialect.
- First second must hook (a popup, a line of dialogue, a strong image). Hold every text at least ~2 s.
- Keep text out of the bottom ~320 px and away from the right edge in the lower half (Instagram buttons).
- Music is kept quiet under the effects (`music * .3` in mix.py) — Adam asked for quieter music. Do not raise it.
- End on a beat that pays off the joke or the scare; the caption asks a question that invites comments.

## The four series

| id | series | hero and rules |
|---|---|---|
| bread | «لو حياتك لعبة PS2» | Everyday Palestinian life as game missions (errands, family, exams, weddings…). Young guy: `{ shirt: 0x7d8c9c, shortSleeve: true, pants: 0x34466e, hair: 0x1a120c, hairStyle: 'messy', skin: 0xc8946c }`. Mission popup → obstacles shown as game mechanics → a twist ending (MISSION FAILED / ACHIEVEMENT). |
| ghoul | «أساطير عربية بستايل رعب PS2» | One Arab/Levantine legend per part (الغولة, أبو رجل مسلوخة, الدار المسكونة, النداهة…). Night, flashlight, title card «الفصل …», the creature is never shown clearly, ends «يتبع». Comments on part 1 may suggest legends; prefer those. |
| power | «طفولة الألفينات» | 2000s childhood moments (power cuts, the satellite receiver, the PlayStation café, school, Ramadan TV…). The kid (scale .6). Nostalgic, bittersweet, a closing line like «جيل كامل اتربّى على هالصدمة». |
| dish | «أبو العبد» | Recurring character, one situation per part. `{ shirt: 0xeeeeea, shortSleeve: true, pants: 0x5a5a62, hairStyle: 'bald', hair: 0x7a7570, mustache: 0x2a1e14, belly: true, skin: 0xbf8a62, scale: .9 }` + blue slipper. Opens with the character-select stats card, ends with an achievement. |

Stay warm, never mocking: family humour, no insults to groups, no politics, no religion jokes.

## Making a part

1. Library (once per session):
   `sh studio/setup-lib.sh && sh studio/setup-lib.sh deps` → prints `LIB=…` (default `~/lemo-opuscar`).
2. Copy the previous part of the same series as a template: `studio/films/<id>.js` is part 1,
   later parts are `studio/films/<id>-p<N>.js`. A film exports `build(E)` returning `{ DUR, EV, render(t) }`.
   Sound events (`EV`) use the types handled in `mix.py`.
3. Check stills before the full render (fix framing, faces, readability):
   `cd $LIB && LEMO_ANGLE=swiftshader node core/render/still.mjs <repo>/studio 1 5 10 15 --size 1080x1920 --q 'film=<id>-p<N>' --out <repo>/studio/stills`
   and look at them. Cameras must show faces; nothing important under the UI.
4. Render: `LIB=$LIB sh studio/build.sh <id>-p<N>` → `studio/out/<id>-p<N>.mp4` (−14 LUFS).
5. Look at a 1-frame-per-second contact sheet of the final file before publishing it to the queue.

## Queue for a day

`queue/<YYYY-MM-DD>/slot1.mp4 … slot4.mp4` (slot1 = 13:00 … slot4 = 22:00) and `queue/<YYYY-MM-DD>/posts.json`:

```json
[{"slot": 1, "time": "13:00", "series": "dish", "part": 2, "file": "slot1.mp4",
  "url": "https://adam19146.github.io/queue/2026-12-15/slot1.mp4", "caption": "…", "hold": false}]
```

Set `"hold": true` on an entry Adam does not want posted; the publish task then skips it.
GitHub Pages serves the repo at https://adam19146.github.io/ about a minute after a push.
