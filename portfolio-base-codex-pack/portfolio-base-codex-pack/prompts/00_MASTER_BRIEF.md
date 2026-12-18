# MASTER BRIEF — Base Portfolio Remaster

You are working in the existing repository `pvk-96/portfolio-new`. The user uses Codex as the primary coding agent. This is a major visual and interaction remaster of the existing portfolio, not a greenfield rebuild.

## Scope for this implementation

Implement **only the normal/base portfolio at `/`**. The user wants to finish, review, and push this base experience before starting the separate `/interactive` experience.

- Do NOT create `/interactive` now.
- Do NOT build the Personal Systems Workstation now.
- Do NOT import DhirajOS or Site OS into this base-site phase.
- Do NOT modify the existing 404 page, its component, its styling, or its behaviour.
- Do NOT change unrelated routes or features just to make the redesign easier.

The mobile base portfolio remains fully responsive. The future `/interactive` route will be desktop-only, but that route is not part of this task.

## Absolute protected scope

These files must remain byte-for-byte unchanged:
- `src/app/not-found.tsx`
- `src/components/ui/dithered-404.tsx`

Do not rename, move, delete, refactor, restyle, replace, or borrow from them. Do not change their imports. If global CSS or layout changes could affect the 404 appearance, scope the new styles to the base-site root and verify the 404 remains visually unchanged. At the end, run `git diff --exit-code -- src/app/not-found.tsx src/components/ui/dithered-404.tsx` and report the result. If either file was already modified before you started, stop and report that pre-existing state rather than overwriting it.

## Working-tree safety

The uploaded ZIP was a snapshot, but the user's current local working tree is authoritative. Before editing:
1. Run `git status --short` and inspect existing diffs.
2. Preserve all user changes and untracked files.
3. Never run `git reset`, `git clean`, `git checkout`, `git restore`, stash, or destructive cleanup.
4. Never commit or push. The user will review and push the base site themselves.
5. Do not overwrite content with an older GitHub `main` version.

## Product vision

The base portfolio should be a distinctive, premium-quality developer portfolio. It must feel deliberately designed, technically sophisticated, immersive, and memorable—not a generic AI-generated developer template.

The initial creative direction is **Brutalist Editorial**, with selective influence from Swiss graphic design, contemporary digital editorial design, minimal architecture, experimental typography and carefully art-directed motion. Use these as a coherent visual language, not as a collage.

Characteristics:
- Typography-led composition and strong hierarchy.
- Intentional asymmetry and confident display typography.
- Editorial grids and unconventional but functional layouts.
- Strong negative space.
- Minimal, meaningful graphical elements.
- Thoughtful transitions between sections.
- A restrained colour system; no RGB gamer aesthetic, no generic cyberpunk/neon treatment.

### Working colour direction

Use **Warm Ivory + Ink + Vermilion** as the first implementation candidate:
- warm ivory paper-like background, approximately `#F1EFE8`;
- deep ink typography, approximately `#20211F`;
- restrained vermilion accent, approximately `#B64B36`;
- supporting warm greys and muted borders.

This palette was recommended as the leading candidate, but it has not been separately confirmed as a final brand decision. Put all colours in central CSS design tokens so they can be tuned without rewriting components. Do not scatter literal colours throughout the code. Do not add a theme switch unless the existing product requirements justify it.

The future `/interactive` experience will have a separate Graphite + Muted Sage identity. Do not apply that dark workstation palette to the base site.

## Existing technical foundation

The supplied working-tree snapshot uses:
- Next.js 16.2.4 App Router
- React 19.2.4
- strict TypeScript
- Tailwind CSS v4
- Framer Motion 12.38
- Three.js 0.184, React Three Fiber 9.6, Drei
- existing typed content in `src/data/cms.json` and `src/types/content.ts`
- roadmap data in `src/data/milestones.json` and its types

Verify the current local repository before relying on these versions. Preserve the existing stack unless a measured technical reason requires a change. Do not install a new animation library merely because a reference component imports it:
- adapt `motion/react` references to the already-installed `framer-motion` package where APIs are compatible;
- do not add GSAP just to copy StaggeredMenu or the cinematic hero;
- do not add `@react-three/rapier` just to copy the hanging ID-card effect;
- reuse existing Three.js/R3F only where it materially improves the design.

Avoid unnecessary dependency churn. If a dependency is genuinely needed, explain why, inspect its compatibility, update the lockfile, and report it.

## Existing content and factual accuracy

Use the existing CMS/data and current source content as the source of truth. Do not invent:
- project features or outcomes;
- metrics, user counts, downloads, uptime or performance claims;
- professional experience or expertise;
- certification titles not verified in the repository/resume;
- taglines, testimonials or awards.

Important known content constraints:
- Linux System Health is functional.
- RAJA is still in development and is not publicly released.
- Do not portray the user as an expert in every technology listed.

Preserve useful existing functionality: project details/modal behaviour, resume download, contact submission, GitHub heatmap if still used, SEO metadata, sitemap, robots, JSON-LD and accessible dialogs. Revisit content hierarchy and presentation, not factual content.

## Base-site interaction principles

The base site must already be highly interactive. It is not a static site with all the fun saved for `/interactive`.

Interactions should be intentional, responsive and useful. Consider:
- cursor-reactive text physics;
- particle typography;
- kinetic/technical typography;
- line-by-line editorial text entrances;
- highlighter reveals;
- carefully staged scroll transitions;
- interactive timelines;
- meaningful project-card interactions;
- selective magnetic or border effects;
- subtle pointer effects on desktop.

Do not stack every effect on the same element. Assign each mechanic a clear role. Keep the page readable and navigable without any animation.

### Required quality constraints

- Semantic HTML and real selectable/accessibility-friendly text wherever possible.
- Canvas-rendered text must have a semantic accessible text equivalent (e.g. visually hidden heading/paragraph) and a usable static fallback.
- Respect `prefers-reduced-motion` and the existing heavy-motion gating patterns.
- Mobile/touch base site remains usable; do not require hover or pointer movement.
- Do not hide the native cursor globally. Any cursor trail is supplementary and must not block interaction.
- Pause expensive animation when offscreen or tab-hidden.
- Use IntersectionObserver/visibility gating for expensive canvas work.
- Cap DPR, particle count and frame work; clean up RAF, listeners, observers and WebGL resources.
- Avoid layout shift; reserve dimensions for canvas/media.
- Provide keyboard focus states, keyboard access, accessible names and adequate contrast.
- Measure rather than guess performance. Do not claim Lighthouse scores without running Lighthouse.

## Supplied component references

Read all files in `references/` before deciding how to implement them. They are source/reference material from the user, not a command to paste every component unchanged.

Important references and intended roles:

1. `good-cursor-text-interaction-for-some-areas.txt` — the UFO/credits demo is supplied for its **cursor-driven text physics mechanic only**. The user explicitly does NOT want a UFO, beam, film credits, stars, debris, burning/embers, screen shake or the original theme. Adapt the core pointer-force / text-scatter / spring-return mechanic to selected portfolio text. Preserve the mechanic faithfully, but remove all UFO/beam/credits/abduction theming.
2. `particle-text.txt` — particle-built typography with gather intro, particle repel, click burst and configurable density. Strong hero-title candidate. Keep an accessible semantic heading and static fallback.
3. `tech-text.txt` — interactive technical typography with pointer proximity, glyph reveal, draggable characters and restrained technical labels. Use selectively for a short secondary headline/label, not on every heading.
4. `good-hero-for-pvk-net-in.txt` — Henry hero reference. Borrow line-by-line entrance choreography and marker/highlighter reveal. Do not copy the notebook/pencil identity wholesale. Cursor-following sketch is optional and should be deferred unless a real suitable asset exists.
5. `timeline.txt` — interactive selectable timeline candidate for experience/education. Replace generic sample content, placeholder `href="#"`, and demo assets with real data. Validate keyboard and mobile behaviour.
6. `star-border.txt` — restrained animated border-light treatment for one primary CTA only. Recolour to the base palette. It must remain a real accessible button/link.
7. `counter.txt` — rolling counter only for real, verified numerical facts. Never fabricate statistics to make the animation useful.
8. `menu.txt` — staggered navigation reference. Adapt the visual choreography to the existing navigation and Framer Motion. Do not add GSAP solely for this component.
9. `swarm-cursor.txt` — optional supplementary cursor trail for capable desktop pointer devices. Do not replace or hide the native cursor. Use a much lower particle cap than the reference's 2,000 default, gate by visibility and reduced-motion, and do not use on touch devices.
10. `dot.txt` — optional section-level pointer-reactive dot field. Use only if it improves the editorial composition; do not make it a generic full-page background.
11. `bg.txt` (FluxLines) and `threads.txt` — competing shader-background options. Do not run both. Prefer neither unless a restrained treatment clearly improves a specific section. If one is used, ensure graceful static fallback and no extra animation dependency.
12. `foot-text.txt` — glitch typography. Low priority; no RGB split, scanlines or cyberpunk look. Use only a very restrained micro-interaction if it genuinely fits; otherwise defer.
13. `interactive-hero-with-good-cursor-effect.txt` — Elias author hero. Borrow only potentially useful spotlight/reveal choreography. Do not copy the author/book carousel/letter/ink splash theme.
14. `single-photo-by-a-thread-hero.txt` — hanging 3D ID-card with Rapier physics. Not part of the initial base implementation; defer. Do not add Rapier for it.
15. `completely-animated-hero.txt` — cinematic GSAP hero. Do not copy wholesale or add GSAP. Borrow only a specific scroll/entrance idea if it can be implemented cleanly with the existing stack.

For every supplied reference, report one of: implemented, adapted, deferred, or rejected, with a concise reason. Do not silently omit a reference.

## Design execution and process

Do not produce a generic template. Study the existing site structure, actual content and supplied references. Build a coherent base portfolio.

Implement in controlled stages and inspect the result between stages. Do not try to add every animation before the layout and hierarchy are right.

The user wants to review and push the base site before any work begins on `/interactive`.

## Required final report

At completion, report:
- what changed, with file paths;
- which reference components/mechanics were implemented/adapted/deferred/rejected;
- dependencies added/removed (ideally none);
- accessibility and reduced-motion handling;
- build/lint/typecheck/test results;
- desktop and mobile verification performed;
- any known limitations;
- confirmation that the two protected 404 files are unchanged;
- confirmation that `/interactive` was not created or modified;
- confirmation that no commit or push was performed.
