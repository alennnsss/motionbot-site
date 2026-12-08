# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Bloggers, experts and small businesses in Kazakhstan who film talking videos on a phone. They speak Russian and Kazakh, and they don't want to learn CapCut or pay an editor for every Reel. Most visitors arrive on a phone, from Instagram or Telegram.

## Product Purpose
MotionBot is a Telegram bot that edits Reels: you send a video and a few minutes later get back a finished clip with subtitles, music and no pauses. The site has to explain this within seconds and send the visitor to the bot (first video free). Its second job is collecting requests for custom editing (ads, motion design) through a form.

## Positioning
Editing happens inside the Telegram chat: buttons, plus edits written in plain words ("субтитры больше", "убери музыку"). The bot recognises Kazakh speech and writes the Kazakh letters. Payment is in Telegram Stars, with no card and no subscription.

## Capabilities and Constraints
- Cuts pauses and filler words. Animated subtitles (10 animations, 15 style presets, 14 fonts, 16 colours; counted from the bot's subs.PRESETS and styles.FONTS). Images matched to spoken words, auto-zoom, music, intro and ending cards. Russian and Kazakh.
- Videos up to 5 minutes. Plans live in `src/data/plans.ts` (synced with the bot's plans.py), all copy in `src/i18n/{ru,kk,en}.ts` (pages `/`, `/kk`, `/en`); the privacy policy is static HTML in `public/`, one file per language.
- Stack: Vue 3 + Vite + vite-ssg, Vercel, form sent through `api/lead.ts`.

## Brand Commitments
- Standing preference (user, 2026-12-06): "Как известный продукт". References: apple.com and scrimba.com. In the user's words: "нравится простота, но конкретность. Сразу понятно какой продукт". The presentation is familiar and proven, executed at those products' craft level.
- Earlier passes were rejected as "AI slop": comparison tables, 1px-gap grids, bold display headlines, scroll reveals on everything.

## Evidence on Hand
- Real works: `public/works/` (videos and posters, listed in `src/data/works.ts`).
- Subtitle previews: `public/previews/animations.mp4`, `public/previews/styles.webp`.
- No testimonials, customer counts or press. Do not invent any.

## Product Principles
1. Show the bot working instead of describing it.
2. One main action: open the bot. The request form is secondary.
3. Short and concrete: every line carries a fact, no slogans.
