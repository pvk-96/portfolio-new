# PROMPT 01 — Base Design Foundation, Navigation and Hero

Read `prompts/00_MASTER_BRIEF.md` completely first. Inspect the current working tree and preserve all pre-existing user changes. Work only on the normal portfolio route `/`.

## Objective

Establish the base site's visual foundation and redesign the navigation and hero in a coherent Brutalist Editorial direction. Do not build `/interactive` or touch the 404 page.

## Design requirements

- Use Warm Ivory + Ink + Vermilion as a tokenized first-pass palette, not hardcoded colours. Keep tokens easy to tune.
- Use strong editorial typography, intentional asymmetry, clear hierarchy, generous negative space and a considered grid.
- Review the current fonts before adding new ones. Prefer reusing/streamlining existing fonts over importing several new families.
- Keep the base experience fully responsive, including touch devices.
- Use the existing content for name, headline, intro and CTA. Do not invent a tagline or professional claims.
- Make the hero visually memorable without turning it into a generic particle-field or cyberpunk hero.

## Hero animation plan

Inspect `references/particle-text.txt`, `references/tech-text.txt`, `references/good-cursor-text-interaction-for-some-areas.txt` and `references/good-hero-for-pvk-net-in.txt` in full.

Preferred allocation:
1. Use ParticleText as the leading candidate for the hero's primary display typography/entrance. Preserve the gather/reform mechanic and restrained pointer repel/click burst where appropriate.
2. Use the UFO reference solely as a source for a separate cursor-driven text-physics interaction on a selected short text block (e.g. a manifesto/intro line), not as the UFO demo. Text should be pushed/scattered by pointer movement and spring back naturally. No UFO, beam, credits, burning, embers, stars or screen shake.
3. Use Henry's line-by-line entrance and marker/highlighter reveal for supporting copy. Do not copy notebook styling.
4. TechText may be used for one small secondary technical label if it does not compete with ParticleText. Do not put ParticleText and TechText on the same text.

Do not implement every mechanic in the hero at once. Keep the hierarchy readable and the primary message obvious. If the cursor-physics mechanic is too much for the hero, place it in a later editorial statement section instead.

## Navigation

Inspect the current Navbar and `references/menu.txt`. Keep navigation clear and usable. Borrow staggered panel/label choreography if it fits, but adapt to existing Framer Motion. Do not add GSAP just to copy the menu reference. Preserve keyboard navigation, focus states, escape-to-close and mobile menu usability.

## Engineering requirements

- Use the existing Framer Motion 12 dependency; do not add `motion` or GSAP just for the supplied components.
- Canvas effects must have semantic HTML equivalents and static fallbacks.
- Respect reduced motion; do not run continuous animation when reduced motion is requested.
- Use device/visibility gating for heavy effects. The base site must still work on mobile.
- Avoid state updates on every pointer frame; keep animation state in refs/canvas where appropriate.
- Clean up all observers, listeners, animation frames and canvas resources.
- Scope styles under a base-site root class to avoid unintended global effects on the protected 404 page.

## Work sequence

1. Inspect current layout, page, global styles, Navbar, HeroSection, HeroScene, MotionProvider, heavy-motion hook and data types.
2. Propose a concise implementation plan and identify files to touch.
3. Implement the design tokens and base typography.
4. Implement navigation and hero.
5. Run lint/typecheck/build commands available in the repository.
6. Test desktop and mobile widths and reduced-motion mode.
7. Verify protected files are unchanged with `git diff --exit-code -- src/app/not-found.tsx src/components/ui/dithered-404.tsx`.

Do not proceed to all lower sections in this prompt. Finish this stage, summarize the diff and wait for review before Prompt 02.
