---
name: MotionBot
description: Telegram bot that edits Reels; a daylight product page that shows the bot working.
colors:
  accent: "#2F6BFF"
  accent-text: "#1F5AE6"
  accent-hover: "#255CE6"
  on-accent: "#FFFFFF"
  ground: "#FFFFFF"
  band: "#F5F5F7"
  band-pressed: "#E8E8ED"
  segment-track: "#E3E3E8"
  line: "#D2D2D7"
  line-hover: "#AEAEB2"
  ink: "#1D1D1F"
  muted: "#6E6E73"
  placeholder: "#8E8E93"
  danger: "#D70015"
  chat-wall: "#EEF1F5"
  chat-out: "#DCEBFF"
  stars-gold: "#F5A400"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(2.5rem, 1.6rem + 4vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(2rem, 1.5rem + 2.2vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "-0.01em"
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "-0.01em"
  price:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
rounded:
  focus: "4px"
  field: "12px"
  media-inner: "18px"
  card: "20px"
  modal: "24px"
  stage: "28px"
  pill: "999px"
spacing:
  gutter: "clamp(1rem, 4vw, 2rem)"
  section: "clamp(4rem, 9vw, 7rem)"
  wrap: "1080px"
  header: "52px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0 1.4rem"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-ghost:
    backgroundColor: "{colors.band}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.4rem"
    height: "48px"
  button-ghost-hover:
    backgroundColor: "{colors.band-pressed}"
  button-sm:
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 0.95rem"
    height: "34px"
  segmented-track:
    backgroundColor: "{colors.segment-track}"
    rounded: "{rounded.pill}"
    padding: "3px"
  segmented-thumb:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.1rem"
    height: "40px"
  input-field:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0.75rem 1rem"
    height: "48px"
  plan-card:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "1.75rem 1.5rem"
  hero-stage:
    backgroundColor: "{colors.band}"
    rounded: "{rounded.stage}"
  icon-button-round:
    backgroundColor: "{colors.band}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "44px"
---

# Design System: MotionBot

## Overview

**Creative North Star: "Daylight Product Page"**

A familiar product page in the manner of apple.com: white ground, quiet grey bands, system type, and the product shown working in the first viewport. Every surface is calm so that one thing reads at a glance: a phone with a Telegram chat in which a raw video goes in and a finished Reel comes out. The page explains by showing, not by decorating.

Density is low and the rhythm is generous: centered section heads, full-bleed bands that alternate white and #F5F5F7, large-radius media, pill buttons. Depth comes from tone, not from lines or shadows. Motion is spent once, on the hero chat; everything else is still or answers direct input.

The world rejects the dark AI-landing arrangement it replaced: no navy night ground, no giant heavy display, no reveal-on-scroll, no magnetic buttons, no scroll hijack, no comparison tables, no hairline 1px-gap grids.

**Key Characteristics:**
- White and #F5F5F7 full-bleed bands carry all section separation.
- One accent, the bot's subtitle blue, on buttons and links only.
- System sans at weight 600 for headings; no web fonts.
- Pills for actions, large radii for media and cards, no card borders.
- A single entrance animation: the hero chat timeline.

## Colors

Neutral daylight greys with a single saturated blue lifted from the bot's own subtitles.

### Primary
- **Subtitle Blue** (`accent`): fills primary buttons, the focus outline, the bot avatar, the form caret and checkbox. Its hover is **Pressed Subtitle Blue** (`accent-hover`).
- **Link Blue** (`accent-text`): the darker blue used for text links and blue text on white, chosen for 5.6:1 contrast where the button blue would be too light.

### Neutral
- **Ground White** (`ground`): page background, cards sitting on bands, field fill, segmented thumb.
- **Band Grey** (`band`): alternating full-bleed section bands, the hero stage, ghost buttons, footer, form success panel.
- **Pressed Grey** (`band-pressed`): hover fill for ghost and round icon buttons.
- **Segment Track** (`segment-track`): the recessed track behind the segmented tabs.
- **Hairline** (`line`): field borders and FAQ dividers; the only structural lines on the page. `line-hover` darkens a field border on hover.
- **Ink** (`ink`): text, the phone body, the step-number discs.
- **Secondary Grey** (`muted`): sublines, descriptions, captions, fine print (5.0:1 on white, 4.6:1 on band).
- **Placeholder Grey** (`placeholder`): input placeholders only.

### Functional
- **Alert Red** (`danger`): invalid field border and error text.
- **Chat Wall / Outgoing Bubble** (`chat-wall`, `chat-out`): Telegram-style chat interior inside the hero phone only.
- **Stars Gold** (`stars-gold`): the Telegram Stars currency mark beside prices; it is a currency glyph, not a second accent.

### Named Rules
**The One Blue Rule.** Subtitle Blue appears on things you press or follow: buttons, links, focus, the bot's avatar. It never fills a band, a card, or a heading.

**The Two-Ground Rule.** Sections alternate between Ground White and Band Grey at full bleed. A card on a band is white; a ghost button inside a white card is grey. Contrast between neighbours is always tonal.

## Typography

**Display Font:** system sans (SF Pro on Apple devices, with Segoe UI, Roboto, Helvetica Neue, Arial fallbacks)
**Body Font:** the same stack

**Character:** one native family that renders Kazakh letters everywhere with nothing to load; hierarchy comes from size, weight 600, and tight negative tracking at large sizes.

### Hierarchy
- **Display** (600, 2.5rem to 4.5rem fluid, 1.05, -0.03em): the hero headline only, centered.
- **Headline** (600, 2rem to 3rem fluid, 1.1, -0.025em): section heads, centered in a 40rem column.
- **Title** (600, 1.3125rem, 1.3): step and point headings, success panel heading. Smaller item headings (feature list, work cards) use the body size at 600.
- **Lead** (400, 1.3125rem, 1.4, muted): the subline under the hero and each section head; also FAQ questions at weight 500.
- **Body** (400, 1.0625rem, 1.5, -0.01em): running text; descriptions sit in muted grey, capped near 18 to 22rem in three-up grids and 42rem in FAQ answers.
- **Label** (400, 0.875rem): fine print, captions, small buttons, plan "best" note, errors.
- **Price** (600, 2.5rem, 1, tabular figures): plan prices, dropping to 2rem under 480px.

### Named Rules
**The 600 Ceiling Rule.** No heading is heavier than 600. Size and tracking build the hierarchy, never weight.

**The No-Label Rule.** Sections open on a plain headline and a muted lead. There are no uppercase eyebrows or kickers above headings.

## Layout

A single centered column: content wraps at 1080px with a fluid gutter (1rem to 2rem); sections pad vertically by 4rem to 7rem fluid. Section heads are centered, max 40rem, with 2.5rem to 3.5rem below. Two sections (works gallery, lead form) left-align their head beside other content.

The sticky header is 52px; anchor scrolling is padded by that height. Grids stay one column on phones and open up at: 640px (gallery two-up), 700px (feature list two-up), 768px (three-up steps and points), 900px (desktop nav replaces the burger; phone widens to 330px), 1000px (two-column features and form, four-up plans, three-up gallery with arrows). Plans are two-up even on phones. Under 600px the hero stage gains side margins equal to the gutter.

The first viewport is fixed in order: centered headline, one lead, primary pill plus a text link, fine print, then the phone stage rising into the fold.

## Elevation & Depth

Flat by default, depth by tone. Bands and white cards on grey do the layering; cards carry no border and no shadow. Shadows exist only on objects that sit physically on top of something.

### Shadow Vocabulary
- **Device drop** (`box-shadow: 0 30px 60px -20px rgb(0 0 0 / 0.35)`): the hero phone only.
- **Segment thumb** (`box-shadow: 0 1px 3px rgb(0 0 0 / 0.12), 0 1px 1px rgb(0 0 0 / 0.04)`): the white thumb of the segmented tabs.
- **Floating control** (`box-shadow: 0 4px 12px rgb(0 0 0 / 0.2)`): the play button over a work video.
- **Field focus ring** (`box-shadow: 0 0 0 4px rgb(47 107 255 / 0.18)`): focused input, with the border turning Subtitle Blue.

The header is the one translucent surface: white at 80% with `saturate(180%) blur(20px)` and a hairline bottom border at 8% black.

### Named Rules
**The Tone-Not-Line Rule.** Cards and panels separate from their ground by colour, never by a border. Hairlines are reserved for fields, FAQ rows, and the header edge.

## Shapes

Round and soft throughout. Actions and toggles are full pills (999px); round icon controls are 44px circles. Containers step up with size: fields 12px, plan cards and work media 20px, modal 24px, hero stage and showcase panel 28px, inner media 18px. The hero stage rounds only its top corners and the phone (46px outer, 38px screen) is cut off by the stage's bottom edge, so the device grows out of the band like a product shot. Chat bubbles are 16px with a 4px tail corner on the sender side.

## Components

### Buttons
Confident, native, and few.
- **Shape:** full pill (999px), 48px tall, 0 1.4rem padding, weight 500 at body size.
- **Primary:** Subtitle Blue fill, white text; hover shifts to Pressed Subtitle Blue. Used for every "open the bot" action.
- **Ghost:** Band Grey fill with ink text, hover Pressed Grey; on a band it flips to white. Used for secondary plan buttons.
- **Small:** 34px tall, label size, used in the header and on plan cards.
- **Active / Disabled:** press scales to 0.98; disabled drops to 50% opacity.
- **Text link:** "Как это работает ›" style, Link Blue, no underline until hover, sits beside a primary pill.

### Segmented Tabs
The signature control, borrowed from system settings: a Segment Track pill with 3px inset, a white thumb with the segment-thumb shadow that slides to the active tab (0.3s, expo-out curve). Tabs are 40px pills, muted until hover or active, then ink. Scrolls horizontally without a scrollbar when tabs overflow; under 480px tabs tighten to label size.

### Cards / Containers
- **Plan card:** white on Band Grey, 20px radius, 1.75rem by 1.5rem padding, no border, no shadow. Muted plan name, large price with the Stars mark, a Link Blue "best" note, feature list, and a small pill at the foot (primary on the recommended plan, ghost on the rest).
- **Showcase panel:** white 28px panel with 0.75rem inset holding 18px-radius media with captions in label size.
- **Success panel:** Band Grey, 20px radius, 2rem padding.

### Inputs / Fields
- **Style:** white fill, 1px Hairline border, 12px radius, 48px minimum height, 0.75rem by 1rem padding. Labels sit above at weight 500, 0.9375rem; optional marks are muted weight 400.
- **Hover:** border darkens to `line-hover`.
- **Focus:** border turns Subtitle Blue plus the 4px blue focus ring; no outline.
- **Error:** Alert Red border and Alert Red label-size message. Selects use a drawn chevron; checkboxes are 20px with the accent colour.

### Navigation
Sticky 52px translucent header: wordmark at 600 left, text links at 0.8125rem and 80% opacity (full on hover) from 900px up, small primary pill right. Below 900px a 44px burger opens a stacked list at lead size with hairline separators.

### Language Menu and Theme Switch
A three-line icon with the short language name opens a list on the raised surface (14px radius, 44px rows, a check on the current language), scaling from its trigger in 0.2s. The theme button reveals the new theme as a circle growing from the button over 0.6s while its icon turns. With reduced motion both change at once.

### FAQ Accordion
Hairline-separated rows in a 46rem column. Questions at lead size, weight 500, turning Link Blue on hover; a plus icon rotates 45 degrees when open. Answers in muted body, height animating open over 0.35s.

### Work Card and Gallery
9:16 video in a 20px-radius frame with a 44px white round play button in the corner; hover zooms the video to 1.03. The gallery is a drag carousel (72% slides on phones, two-up then three-up) with round grey arrow buttons from 1000px. Opening a work shows a modal: white 24px panel on an 82% black blurred backdrop.

### Hero Chat Stage
A Band Grey stage with 28px top corners holds an ink phone whose white screen shows a Telegram chat: header with the round blue "M" avatar, Chat Wall background, an outgoing file bubble, a typing indicator, the bot's reply, and the finished Reel playing in a bubble. On load the sequence plays once: outgoing bubble rises in, typing dots appear then fade, the reply rises, the video unmasks downward (0.5s pops, expo-out, total about 1.9s). With reduced motion, the chat renders complete and still.

## Do's and Don'ts

### Do:
- **Do** alternate Ground White and Band Grey sections at full bleed, and put white cards on grey.
- **Do** keep Subtitle Blue on buttons, links and focus only; use Link Blue (`accent-text`) for blue text on white.
- **Do** use pill buttons (999px, 48px) for actions and a plain text link with "›" for the secondary path.
- **Do** keep headings at weight 600 with negative tracking, and open every section with a headline plus a muted lead.
- **Do** spend entrance motion on the hero chat only; other motion answers input (tabs, accordion, hover, modal) and respects reduced motion.
- **Do** show real product output (chat, works, previews) instead of illustrations.

### Don't:
- **Don't** add borders or shadows to cards; separate by tone.
- **Don't** use a second accent colour or gradients, or hard-code greys: every surface takes a token from `src/styles/tokens.css`, which holds both the light and the dark (`:root.dark`) value. In the dark theme raised cards are lighter than the band, the accent stays the same.
- **Don't** load web fonts or set headings heavier than 600.
- **Don't** add scroll reveals, parallax, magnetic buttons, or scroll hijacking.
- **Don't** put icons in tinted tiles or place uppercase eyebrows above headings.
- **Don't** use comparison tables or hairline-gap grids.
