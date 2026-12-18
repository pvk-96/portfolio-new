# PROMPT 03 — Faithful Integration of Supplied Interaction Mechanics

Read the master brief and inspect every source file in `references/`. This stage refines the interaction layer of the base portfolio only. Do not build `/interactive`.

The user wants the supplied design/UI mechanics to be faithfully implemented, not superficially imitated. Read the actual source code and understand each component's behaviour, lifecycle, props, styles, accessibility and dependencies before adapting it.

## Required interaction review matrix

Create and maintain a table for every supplied reference with status: implemented, adapted, deferred or rejected. Explain why. Do not silently ignore references.

### Priority candidates

1. **Cursor-driven text physics** — `good-cursor-text-interaction-for-some-areas.txt`
   - Remove the UFO, beam, credits, burning, ember particles, stars, debris and screen shake entirely.
   - Preserve the underlying pointer force field, text displacement/scattering, spring return and damping behaviour.
   - Make it work on a carefully selected text block, with the original wording preserved as accessible DOM text.
   - It must not make text permanently unreadable or prevent selection/copying.
   - Add a reduced-motion/static mode and touch fallback.
2. **ParticleText** — `particle-text.txt`
   - Use the supplied gather/scatter/pointer-repel/click-burst behaviour only where it supports the hero.
   - Preserve the intended typography silhouette and responsive sizing.
   - Keep a semantic heading in the DOM and ensure screen readers receive the real text.
3. **TechText** — `tech-text.txt`
   - Use selectively for one short technical label or a small display treatment, not every heading.
   - Preserve pointer proximity, reveal and optional glyph drag behaviour only if it remains usable and discoverable.
4. **Henry highlighter/reveal** — `good-hero-for-pvk-net-in.txt`
   - Adapt the highlighter marker and line-by-line entrance mechanics.
   - Do not copy notebook aesthetic, fake handwriting, pencil cursor art or author-specific content.
5. **Timeline** — `timeline.txt`
   - Use real content, no placeholder links or demo assets.

### Secondary candidates

- `star-border.txt`: restrained moving border light on one CTA.
- `menu.txt`: staggered navigation motion adapted to Framer Motion, no GSAP requirement.
- `counter.txt`: only verified factual numbers.
- `swarm-cursor.txt`: optional subtle trail on desktop fine-pointer only; keep native cursor visible, cap particles conservatively, pause when offscreen, disable for reduced motion/touch.
- `dot.txt`: optional localized dot interaction; do not turn the entire page into a dot background.
- `foot-text.txt`: avoid RGB split/scanline/cyberpunk treatment; defer unless a very restrained use is justified.
- `bg.txt` (FluxLines) and `threads.txt`: mutually exclusive shader background options; default to neither unless a measured design need exists.
- `interactive-hero-with-good-cursor-effect.txt`: borrow only a useful spotlight/reveal idea; do not reproduce book carousel, author letter or ink-splash theme.
- `completely-animated-hero.txt`: borrow only specific scroll choreography if it can be implemented with the existing stack; do not copy wholesale or add GSAP.
- `single-photo-by-a-thread-hero.txt`: defer; do not add Rapier or a physics dependency for a decorative hanging card in the base phase.

## Technical adaptation rules

- Existing project uses Framer Motion. Adapt `motion/react` imports only where APIs are compatible; do not assume `motion/react` is available.
- Do not paste demo components unchanged if they assume shadcn/ui, `cn`, a different alias, external assets, extra fonts or uninstalled packages.
- Avoid adding GSAP, Rapier, or another animation framework unless there is a clear measured reason and the user approves the dependency.
- Reuse the existing CSS token system and scope component styles.
- Keep canvas effects isolated, lazily mounted and visibility-aware.
- Check high-DPI memory use, resize behaviour, font loading, cleanup and Safari/Firefox fallbacks where possible.
- Do not add a custom cursor that hides the system pointer.
- No inaccessible canvas-only content.

## Validation

For every implemented mechanic, verify:
- desktop mouse/trackpad interaction;
- keyboard access where applicable;
- touch/mobile fallback;
- reduced-motion fallback;
- no console errors or leaked animation loops;
- no overlap with text selection, links, buttons or forms;
- acceptable performance when multiple sections are present.

At the end, provide the full reference status matrix and identify anything deferred. Confirm the 404 files are byte-for-byte unchanged and `/interactive` has not been created or modified. Wait for user review before final release QA.
