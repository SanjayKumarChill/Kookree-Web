# Kookree Sensemaker concept

Self-contained concept site. It does not use Supabase, `/admin`, or the live Next.js app.

## Run

```bash
cd concept
npm install
npm run dev
```

## What this branch deploys

`vercel.json` on `creative-concept` builds this folder only. Do not merge that file into `main`. Production stays on the existing site.

## Porting

- New site: deploy `concept/` as its own project.
- Fold into the current site: mount this React tree on a route, and leave `vercel.json` behind.

## Chinese

This concept is English only. A Chinese version would need:

- Translated chapter headlines, kickers, and the short lines under them. Anton has no Chinese glyphs, so Chinese headlines need a CJK display face and looser line-height.
- Translated close section: organisation heading, figure labels and notes, contact card, footer, and logo alt text.
- The words painted into the canvas textures: `SIMULATED`, `MATCH`, `MAN WITH BACKPACK`, `PUSH`, `EMAIL`, and `SIMULATED ALERT`. Those textures are drawn before the page fonts finish loading today, so a Chinese build should wait for the CJK font.
- The reduced-motion story, the page title, and the meta description.
- A decision on whether Chinese pages keep the English privacy and terms links, or point at the existing Chinese legal pages on the live site.
- Layout checks at 390px, because Chinese headlines wrap differently from the current uppercase English lines.

## Content

Claims follow `docs/SOURCES.md`. The 3D scenes are labelled simulated illustrations. Contact us opens the existing contact page. This concept does not write enquiries.
