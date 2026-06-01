# ScaleShift — Carousel Skill

Claude Code skill that generates branded 1080×1350px carousels with Nick Saraev-style copy + Puppeteer PNG export.

## Structure
```
.claude/skills/carousel/
  SKILL.md          ← Claude Code skill definition
  template.html     ← Master HTML template (brand it to your style)
carousel/example/
  carousel.html     ← Example output (finance system carousel)
  render.mjs        ← Puppeteer render script → exports PNG slides
```

## Usage
1. Copy `.claude/skills/` into your Claude Code project root
2. Drop your portrait photo into `.claude/skills/carousel/assets/portraits/`
3. Run `/carousel "your topic" linkedin` in Claude Code
4. Open the generated HTML in Chrome to preview
5. Run `node carousel/[slug]/render.mjs` to export PNGs

Full guide → [scaleshift.io/resources](https://scaleshift.io/resources)
