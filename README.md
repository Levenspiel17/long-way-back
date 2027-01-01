# long-way-back — 《こんにちは、ずいぶん遠回りをしました》 hub

Dedicated static home for the six-part relay novel
**《안녕하세요, 돌아오느라 오래 걸렸습니다》 / 《こんにちは、ずいぶん遠回りをしました》 / 《Hello, I Took the Long Way Back》** by Levenspiel ESP.

- Live: https://long-way-back.vercel.app/
- Repository: https://github.com/Levenspiel17/long-way-back
- Vercel: static, no build step, auto-deploy on push to `main`.

## Structure

| Path | What |
|---|---|
| `index.html` | Single page. All three languages (JA default / KO / EN) live in the same document, switched client-side via `data-lang`. |
| `assets/site.css` | Warm-paper literary stylesheet — `#f5f2eb` paper, `#1c1917` ink, `#a63a2a` vermilion accent, `#b6ab99` hairline, doorway + `◇` motif. No gradients, pills, glass or shadows. |
| `assets/lang.js` | `?lang=ja|ko|en` handling, instant switch, per-language `<title>` / meta description. Default is Japanese. |
| `assets/fonts/*.woff2` | Self-hosted glyph subsets (Noto Serif JP / Noto Sans JP / Noto Serif KR / Noto Sans KR / Inter) covering every character used on the page — zero external requests, zero tofu. |
| `assets/og.png` | 1200×630 OG card in the same style. |
| `favicon.svg`, `robots.txt`, `sitemap.xml`, `404.html` | Static plumbing. |

## Editing the copy (when a new episode goes live)

Episode data is plain HTML — three lists (one per language) inside `<section class="episodes">`.

- Episode 1 (live): `class="ep is-live"`, link to note.com (JA) / POSTYPE (KO) / Wattpad (EN).
- Episode 2 (live): `class="ep is-live"`, link to note.com (JA) / POSTYPE (KO, post/24054662) / Wattpad (EN, part 1682057516).
- Episode 3 (live, 2026-12-31): JA note.com n22591daf974a / KO POSTYPE post/24069093 / EN Wattpad part 1682330261.
- Episode 4 (live, 2026-12-31): JA note.com nf96320d2e67c / KO POSTYPE post/24069129 / EN Wattpad part 1682337005.
- Episode 5 (live, 2027-01-01): JA note.com n50d90415efe7 / KO POSTYPE post/24082527 / EN Wattpad part 1682538769.
- Episode 6 (live, 2027-01-01): JA note.com na6cca94bed97 / KO POSTYPE post/24082551 / EN Wattpad part 1682539580.
- When a new episode goes live: wrap the row in `is-live`, turn the status into a link to the published episode, and update the hero CTA note.
- All six episodes are live as of 2027-01-01 and the story is marked **Complete** on Wattpad; the page carries the completion line `全六話 完結` / `전 6화 완결` / `Complete — All Six Episodes Live`.
- If the copy changes, the woff2 fonts only contain glyphs currently on the page. Re-run the subsetting step (see `verification/relay-hub-20261230/` notes) or add `Noto Serif JP` / `Noto Serif KR` to the font stack as fallback.

## Links carried on the page

- Episode 1 — JA: https://note.com/levenspiel/n/n64c445b7221f
- Episode 1 — KO: https://www.postype.com/@not-good-at-dancing/post/24054000
- Episode 1 — EN: https://www.wattpad.com/1682045261-hello-i-took-the-long-way-back-episode-1-minjae (Wattpad, live 2026-12-30; story page https://www.wattpad.com/story/422077087)
- Episode 2 — JA (note.com): https://note.com/levenspiel/n/n1dbee54859ff
- Episode 2 — KO: https://www.postype.com/@not-good-at-dancing/post/24054662 (POSTYPE, live 2026-12-30)
- Episode 2 — EN: https://www.wattpad.com/1682057516-hello-i-took-the-long-way-back-episode-2-jeonghun (Wattpad, live 2026-12-30)
- Episode 3 — JA: https://note.com/levenspiel/n/n22591daf974a (2026-12-31)
- Episode 3 — KO: https://www.postype.com/@not-good-at-dancing/post/24069093 (2026-12-31)
- Episode 3 — EN: https://www.wattpad.com/1682330261-hello-i-took-the-long-way-back-episode-3-jiyeon (2026-12-31)
- Episode 4 — JA: https://note.com/levenspiel/n/nf96320d2e67c (2026-12-31)
- Episode 4 — KO: https://www.postype.com/@not-good-at-dancing/post/24069129 (2026-12-31)
- Episode 4 — EN: https://www.wattpad.com/1682337005-hello-i-took-the-long-way-back-episode-4-misook (2026-12-31)
- Episode 5 — JA: https://note.com/levenspiel/n/n50d90415efe7 (2027-01-01)
- Episode 5 — KO: https://www.postype.com/@not-good-at-dancing/post/24082527 (2027-01-01)
- Episode 5 — EN: https://www.wattpad.com/1682538769-hello-i-took-the-long-way-back-episode-5-doyoon (2027-01-01)
- Episode 6 — JA: https://note.com/levenspiel/n/na6cca94bed97 (2027-01-01)
- Episode 6 — KO: https://www.postype.com/@not-good-at-dancing/post/24082551 (2027-01-01)
- Episode 6 — EN: https://www.wattpad.com/1682539580-hello-i-took-the-long-way-back-episode-6-minjae%27s (2027-01-01)
- 《K-POP INC. 2027》: https://www.amazon.com/dp/B0FR4BPQ6M (Kindle)
- K-POP INC. DAILY: https://kpop-inc-daily.vercel.app/
- Levenspiel ESP bookshop: https://levenspiel-esp.vercel.app/

## QA

```bash
LD_LIBRARY_PATH=/workspace/.local/sysroot/usr/lib/x86_64-linux-gnu \
  python3 /workspace/verification/relay-hub-20261230/verify.py local   # or: live
```

Checks JA/KO/EN at 1440×900 and 390×844: horizontal overflow, console errors, per-language visibility, font loading, and the language-switch interaction.
