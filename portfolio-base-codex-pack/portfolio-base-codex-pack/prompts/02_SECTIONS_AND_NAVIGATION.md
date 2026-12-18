# PROMPT 02 — Editorial Sections, Projects, Timeline and Responsive Polish

Read the master brief. This prompt assumes Prompt 01 has been reviewed and accepted. Continue working only on `/`.

## Objective

Bring the remaining base-site sections into the same visual system established by the new hero and navigation. Keep content factual and reuse the existing data model.

## Sections to review and redesign

- About
- Experience
- Projects
- Certifications
- Education
- Skills
- Contact
- Footer

Do not add sections merely to fill space. Establish a clear narrative and intentional rhythm between sections. Use editorial grid changes, whitespace, typography and meaningful transitions rather than repeating the same card layout everywhere.

## Supplied UI references

- `references/timeline.txt`: adapt the selectable timeline mechanic for Experience or Education. Replace all generic content, sample imagery and `href="#"` placeholders with verified portfolio content. Ensure keyboard navigation, active-state semantics, mobile usability and no empty/broken states.
- `references/star-border.txt`: use the animated border treatment for one primary CTA at most. Adapt colours to the base palette; do not create a glowing neon border. Preserve visible focus and reduced-motion fallback.
- `references/counter.txt`: use only when the existing data contains genuine verified numerical facts. If no meaningful numbers exist, do not use the counter.
- `references/dot.txt`: optional local section background effect only if it supports the composition. It must not reduce text contrast.
- `references/bg.txt` and `references/threads.txt`: alternatives, not a bundle. Prefer no shader background unless there is a clear design need. Never use both simultaneously.

## Functional preservation

Preserve and verify:
- project details/modal interactions;
- repository and external links;
- resume download;
- contact form submission and error/success states;
- GitHub heatmap if still part of the approved content;
- existing roadmap route and content (do not redesign unrelated route in this stage);
- metadata, canonical URL, Open Graph/Twitter metadata, JSON-LD, robots and sitemap.

Do not invent project metrics or achievements. RAJA must remain marked as in development/not publicly released. Linux System Health must not be presented as a fictional or unbuilt project.

## Motion and accessibility

- Use Framer Motion already in the project.
- Use a coherent motion vocabulary: consistent easing, durations and stagger values.
- Avoid animating every card identically; use section-specific choreography.
- Respect reduced motion and preserve static content.
- All controls must be keyboard accessible and have focus indicators.
- Ensure responsive layout works at narrow widths; no hover-only information.

## Completion

Run lint/typecheck/build and relevant interaction checks. Verify mobile and desktop. Confirm the two protected 404 files remain unchanged. Do not create or modify `/interactive`. Summarize files changed and wait for review before Prompt 03.
