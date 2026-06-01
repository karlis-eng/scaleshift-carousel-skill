---
name: carousel
description: Generate LinkedIn + Instagram carousels for ScaleShift — Nick Saraev-style copy, HTML slides at 1080×1350px with portrait cover and screenshot slots the user fills in.
argument-hint: "[topic] [--portrait 2] [--slides N]"
allowed-tools: Read, Write, Bash
---

# Carousel Generator — ScaleShift

Generate a branded HTML carousel for LinkedIn and Instagram. Output goes to `carousel/[topic-slug]/`.

## What You Produce

1. `carousel/[topic-slug]/carousel.html` — open in Chrome, screenshot each slide
2. `carousel/[topic-slug]/screenshot-guide.md` — one line per slot: what to capture + crop

## Portraits Available

Two portraits exist in `.claude/skills/carousel/assets/`:
- `portrait.jpg` — serious expression, arms crossed, looking slightly away *(default)*
- `portrait2.jpg` — smiling, arms crossed, looking at camera

**Portrait selection rules:**
- Default: use `portrait.jpg`
- If user passes `--portrait 2` or says "use the smiling one": use `portrait2.jpg`
- If user drops a new file (e.g. `portrait3.jpg`), check assets/ and offer it as an option
- Portrait path in generated HTML must be relative: `../../assets/portrait.jpg` (since output lives in `carousel/[slug]/`)

## Step 1 — Clarify (ask these two questions inline before writing)

Ask the user:
1. **Hook angle:** "What's the one thing someone should walk away knowing? What's the result or surprise?"
2. **Screenshots:** "What screenshots do you have or plan to take? (e.g. workflow canvas, dashboard, before/after)"

If the user already gave enough context in `$ARGUMENTS`, skip questions and proceed.

## Step 2 — Plan the Slides

Structure: **5–8 slides total**

| Slot | Type | Rules |
|------|------|-------|
| 1 | Cover | Portrait photo top ~60%. Bold headline bottom third. 1 teal word. Sub-hook line. |
| 2 | Problem / Setup | No screenshot. 2–3 punchy lines establishing why this matters. |
| 3–N-1 | Steps | One step per slide. Large step number. Headline. 1–2 body lines. Screenshot slot. |
| N-1 | Proof / Result | What the outcome looks like. Screenshot slot. |
| N | CTA | Short direct ask. ScaleShift handle + URL. No screenshot. |

## Step 3 — Copy Rules (Nick Saraev voice)

- Headlines: max 8 words, declarative statements only — no questions, no "how to"
- Body: max 3 lines per slide, each line is a complete thought
- Never open with "In this carousel…" or "Today I'll show you…"
- Apply teal accent to the most powerful **noun** in each headline — not the verb
- Use numbers over adjectives: "3 prompts" not "a few prompts", "saved 4 hours" not "saved hours"
- Omit filler: no "basically", "actually", "really", "just", "simply"
- Write like a practitioner sharing what works — confident, no hedging

## Step 4 — Generate the HTML

Use the template below. Fill in:
- `SLIDE_TOPIC_TITLE` → topic as a short title
- `PORTRAIT_PATH` → `../../assets/portrait.jpg` (relative from output folder)
- Each slide's headline, accent word, body lines, step number, screenshot slot label

### HTML Structure

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>[TOPIC]</title>
<style>
  /* === ScaleShift Brand === */
  :root {
    --teal: #0ABFBC;
    --black: #0D0D0D;
    --white: #FFFFFF;
    --off-white: #F7F7F5;
    --grey-light: #E8E8E4;
    --grey-mid: #ABABAB;
    --step-num-color: #EBEBEB;
    --font: 'Inter', 'Helvetica Neue', Arial, sans-serif;
    --slide-w: 1080px;
    --slide-h: 1350px;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #1a1a1a; font-family: var(--font); }

  /* === Slide Container === */
  .slide {
    width: var(--slide-w);
    height: var(--slide-h);
    background: var(--white);
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    margin: 40px auto;
    box-shadow: 0 8px 40px rgba(0,0,0,0.4);
  }

  /* === SLIDE 1: Cover === */
  .slide--cover .portrait-area {
    width: 100%;
    height: 650px;
    overflow: hidden;
    position: relative;
  }
  .slide--cover .portrait-area img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }
  .slide--cover .portrait-placeholder {
    width: 100%;
    height: 650px;
    background: var(--grey-light);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--grey-mid);
    font-size: 22px;
    font-weight: 500;
    letter-spacing: 0.02em;
    border-bottom: 3px solid var(--teal);
  }
  .slide--cover .cover-text {
    flex: 1;
    padding: 52px 64px 40px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .slide--cover .cover-headline {
    font-size: 72px;
    font-weight: 800;
    line-height: 1.05;
    color: var(--black);
    letter-spacing: -0.03em;
  }
  .slide--cover .sub-hook {
    font-size: 26px;
    font-weight: 400;
    color: var(--grey-mid);
    margin-top: 20px;
    line-height: 1.4;
  }
  .slide--cover .cover-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .slide--cover .handle {
    font-size: 20px;
    font-weight: 600;
    color: var(--teal);
    letter-spacing: 0.01em;
  }

  /* === SLIDE 2: Problem/Setup === */
  .slide--problem {
    padding: 96px 80px;
    justify-content: center;
    gap: 32px;
  }
  .slide--problem .problem-label {
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--teal);
  }
  .slide--problem .problem-headline {
    font-size: 68px;
    font-weight: 800;
    line-height: 1.05;
    color: var(--black);
    letter-spacing: -0.03em;
  }
  .slide--problem .problem-body {
    font-size: 30px;
    font-weight: 400;
    line-height: 1.55;
    color: #444;
  }
  .slide--problem .problem-body p {
    margin-bottom: 12px;
  }
  .slide--problem .problem-body p:last-child {
    margin-bottom: 0;
  }

  /* === SLIDES 3–N-1: Steps === */
  .slide--step {
    padding: 72px 80px 80px;
    position: relative;
  }
  .step-number {
    position: absolute;
    top: 48px;
    right: 64px;
    font-size: 160px;
    font-weight: 900;
    color: var(--step-num-color);
    line-height: 1;
    letter-spacing: -0.05em;
    user-select: none;
  }
  .slide--step .step-headline {
    font-size: 62px;
    font-weight: 800;
    line-height: 1.08;
    color: var(--black);
    letter-spacing: -0.03em;
    margin-bottom: 20px;
    position: relative;
    z-index: 1;
  }
  .slide--step .step-body {
    font-size: 26px;
    font-weight: 400;
    line-height: 1.5;
    color: #555;
    margin-bottom: 40px;
    position: relative;
    z-index: 1;
  }
  .slide--step .step-body p {
    margin-bottom: 8px;
  }
  .screenshot-slot {
    flex: 1;
    border: 2px dashed var(--grey-light);
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 32px;
    background: var(--off-white);
    min-height: 480px;
    position: relative;
    z-index: 1;
  }
  .screenshot-slot img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    border-radius: 8px;
  }
  .screenshot-slot .slot-label {
    font-size: 18px;
    font-weight: 500;
    color: var(--grey-mid);
    text-align: center;
    line-height: 1.5;
  }
  .screenshot-slot .slot-icon {
    font-size: 36px;
  }

  /* === Proof / Result Slide === */
  .slide--proof {
    padding: 72px 80px 80px;
  }
  .slide--proof .proof-label {
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--teal);
    margin-bottom: 24px;
  }
  .slide--proof .proof-headline {
    font-size: 62px;
    font-weight: 800;
    line-height: 1.08;
    color: var(--black);
    letter-spacing: -0.03em;
    margin-bottom: 20px;
  }
  .slide--proof .proof-body {
    font-size: 26px;
    line-height: 1.5;
    color: #555;
    margin-bottom: 40px;
  }

  /* === CTA Slide === */
  .slide--cta {
    padding: 96px 80px;
    justify-content: center;
    gap: 40px;
    background: var(--black);
  }
  .slide--cta .cta-label {
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--teal);
  }
  .slide--cta .cta-headline {
    font-size: 68px;
    font-weight: 800;
    line-height: 1.05;
    color: var(--white);
    letter-spacing: -0.03em;
  }
  .slide--cta .cta-body {
    font-size: 28px;
    line-height: 1.5;
    color: #AAAAAA;
  }
  .slide--cta .cta-handle {
    font-size: 26px;
    font-weight: 700;
    color: var(--teal);
  }
  .slide--cta .cta-url {
    font-size: 20px;
    font-weight: 500;
    color: #666;
  }

  /* === Shared Utilities === */
  .accent { color: var(--teal); }
  .slide-footer {
    position: absolute;
    bottom: 32px;
    left: 80px;
    right: 80px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    color: var(--grey-mid);
    font-weight: 500;
  }
  .teal-bar {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 6px;
    background: var(--teal);
  }

  /* === Print / Screenshot Helper === */
  @media print {
    body { background: white; }
    .slide { margin: 0; box-shadow: none; page-break-after: always; }
  }
</style>
</head>
<body>

<!-- ============================================================
     HOW TO USE
     1. Open this file in Chrome
     2. For each slide: right-click → "Save as" OR use screenshot tool at 1080×1350
     3. Replace placeholder <img> src attributes with your actual screenshot paths
     4. See screenshot-guide.md for exact capture instructions per slot
     ============================================================ -->

<!-- REPLACE SLIDES BELOW WITH GENERATED CONTENT -->

</body>
</html>
```

## Step 5 — Write the screenshot-guide.md

```markdown
# Screenshot Guide — [TOPIC]

Each slot below corresponds to a slide in carousel.html.
Capture at whatever resolution; the HTML will scale it to fit.

## Slide [N] — [Step Name]
**What to capture:** [exact description]
**Crop:** [e.g. "Show the full canvas, hide the left sidebar"]
**Replace:** Change `src="screenshot-[N].png"` in the HTML to your file path

```

## Self-Annealing Rule

If any HTML renders incorrectly (overflow, font missing, wrong dimensions), patch this SKILL.md and template.html immediately so the same issue cannot recur.

## Output Location

Always write to: `carousel/[topic-slug]/` relative to the workspace root (`c:\Users\leila\Documents\AUTOMATION TEMPLATES\SCALESHIFT CONTENT\`).

Topic slug = topic text lowercased, spaces → hyphens, no special chars. Example: "how I use Claude for proposals" → `how-i-use-claude-for-proposals`.
