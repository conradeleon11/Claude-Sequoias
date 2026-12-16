# Sequoias Cerámica: website project plan

Status: planning (AI Fluency course, Step 2 and 3). Nothing built yet.
Last updated: 2026-11-18

## Vision
A warm, personal home on the internet for Vir's pottery (Instagram: @sequoias.ceramica, Buenos Aires).
Easy to find, easy to contact (WhatsApp + Instagram). Not corporate: "bringing pottery to regular people."

**Success looks like:** people find her and her work, and message her.
**Target (set 2026-11-19), first 3 months after launch:** 1 café or restaurant inquiry + 2 class sign-ups + 5 inquiries about pieces from regular people (the 5 is a first guess, adjust after launch). Count it by asking each new contact "¿Dónde me encontraste?" and noting the answer.
**Why it matters:** supports her pottery career full time; applies the AI Fluency course to a real project.

## Audiences
1. Local buyers and regular people who want handmade pieces
2. Restaurants and cafés (sets, repeatable pieces, quotes)
3. People interested in classes (individual or group)

## Decisions so far
- Language: Spanish (Rioplatense, voseo) first. English later, maybe.
- Style: earthy and warm. Palette = mix of "Arcilla" (cream `#F6EFE6`, terracotta `#B8643A`, deep brown `#3B2A20`) and "Bosque" (moss `#5E6B3F`, sage-blue `#9DB5A8`). Keep her existing logo (white tree-heart on ochre-brown). Colors are first estimates, to be tuned on real pages.
- Showcase first, no checkout. No prices shown: "Consultá por WhatsApp".
- Custom-built together with Claude (learning goal), not a platform.
- Contact: WhatsApp button that opens a chat (number not displayed on the page), Instagram link. No contact form at first.
- Classes: Tuesdays and Fridays for now, individual or group, arranged by WhatsApp.
- Each piece labelled "Pieza única" or "Se puede repetir".
- Blog name: "Diario de la cerámica". Vir types posts in Spanish and adds photos; Claude edits lightly.
- No domain for now.
- Photos: Vir shoots with a professional camera, has originals, ~20 pieces in stock at launch.

## Site map
Inicio · Piezas (with "En stock" filter) · Pieza (one page each) · Para restaurantes y cafés · Clases · Diario de la cerámica (blog) · Sobre mí · Contacto

## Tasks and delegation

| # | Task | Vir (human) | Claude (AI) | Together |
|---|------|-------------|-------------|----------|
| 1 | Brand and look | Final say on palette, tone, "is this me?" | Palettes, font pairings, layout options | Extend existing brand, no logo redesign |
| 2 | Photography | Shoots, picks best pieces and shots | Shot list, resize/optimize files, check consistency | Per-piece notes (name, size, clay, glaze) |
| 3 | Writing (Spanish) | Facts (size, clay, care), her story, blog posts | First drafts in her voice, voseo, editing, titles | She approves every text; Claude never invents facts |
| 4 | Structure and design | Priorities, "does it feel like me" | Site map, layouts, phone-first design | Review clickable draft |
| 5 | Build the site (code) | Review and feedback | Writes the code | To discuss |
| 6 | Contact and social links | Provide handles, approve wording | WhatsApp chat button, Instagram links | To discuss |
| 7 | Hosting and launch | Accounts, payments, decisions | Step-by-step guidance | To discuss |
| 8 | Being found (Google, local) | Local knowledge, keywords she'd use | Titles, descriptions, structure | To discuss |
| 9 | Ongoing updates | New photos and posts | Show her how to add posts/pieces | To discuss |

## Principles (4Ds)
- **Delegation:** Vir and you decide what and why; Claude does drafting and building.
- **Description:** give Claude real material (captions, notes, photos), not vague briefs.
- **Discernment:** Vir reviews everything; check facts, tone, and that it sounds like her.
- **Diligence:** no invented claims (food safety, care instructions); be transparent about AI help; respect photo rights and privacy.

## Build progress (Task 5)
- Tech: Astro static site in `web/`. Run locally with `npm run dev` inside `web/` (http://localhost:4321).
- Done (first draft): shared layout + palette, floating WhatsApp button, Inicio, Piezas list, one page per piece.
- Piece data lives in `web/src/data/sitio.js`. Photos in `web/public/fotos-temp/` are TEMPORARY Instagram placeholders; texts are visual descriptions only, marked "[Vir: completar]".
- Done: Clases page (`web/src/pages/clases.astro`), linked in the nav. Shows confirmed facts: individual or groups up to 5, Tuesdays and Fridays, Chacarita or Palermo, 2 hours, beginners welcome, materials and firing included, students take pieces home, price by WhatsApp. Student chooses Chacarita or Palermo. Pending from Vir: how long until pieces are ready.
- Done: Cafés y restaurantes page (`web/src/pages/cafes-y-restaurantes.astro`), nav label "Cafés". Pending from Vir: minimums, lead times, custom/logo work, dishwasher/food-use info, past clients.
- Done (first draft): Diario de la cerámica (`web/src/pages/diario/`) and Sobre mí (`web/src/pages/sobre-mi.astro`). Blog posts are plain `.md` files in `web/src/content/diario/` (copy the example, change the frontmatter and text, and the post appears automatically). Posts with `borrador: true` show a "Borrador" label. The example post and the Sobre mí text are placeholders; Vir's real story and first posts are needed.
- Done: Contacto page (`web/src/pages/contacto.astro`) with WhatsApp, Instagram and an email placeholder. To activate the email, set `email` in `web/src/data/sitio.js`.
- All planned pages now have a first draft. Next: content from Vir, original photos, then hosting and launch.

## Open items
- Replace temporary photos with Vir's originals and fill in real piece details.
- Paste 3 to 5 of her real Instagram captions so Claude can learn her tone.
- Confirm the piece-inquiry number (5) with Vir.
- Tech approach decided: Astro static site (Task 5).
- Later: domain, English version, online shop, classes booking.

## AI Fluency exercise: Description-Discernment loops (2026-11-19)

**Performance description (how Claude should behave):** short answers; challenge Conrado whenever needed.

**Loops completed:** Sobre mí copy, Inicio copy, success target, SEO titles, Clases copy (plus Diario rename and Cafés wording fix).

**Reflection (in Conrado's words)**
1. **Best descriptions:** the ones built on real material (Instagram captions, Vir's class facts) gave better results.
2. **Description vs Discernment:** Discernment took more effort. Judging quality still needs Vir's input, which Claude does not have.
3. **Plan vs reality:** the plan was followed as expected. Still waiting on Vir for input (photos, piece details, her story, how long class pieces take to be ready).
