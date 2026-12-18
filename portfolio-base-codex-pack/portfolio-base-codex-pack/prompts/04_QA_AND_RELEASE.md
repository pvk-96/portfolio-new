# PROMPT 04 — Base Portfolio QA and Pre-Push Review

This is the final validation stage for the base portfolio at `/`. The user will review and push the base before any `/interactive` work begins.

## Scope guard

- Do not create or modify `/interactive`.
- Do not modify `src/app/not-found.tsx` or `src/components/ui/dithered-404.tsx`.
- Do not commit or push.
- Do not discard user changes.

## Required checks

1. `git status --short` and inspect the full diff.
2. Run the repository's lint command.
3. Run TypeScript checking (use the project's actual script or `npx tsc --noEmit` if appropriate).
4. Run the production build.
5. Run existing tests, if present; add focused tests for new interaction logic if practical.
6. Test homepage at desktop, tablet and mobile viewport sizes.
7. Test keyboard-only navigation and visible focus.
8. Test `prefers-reduced-motion: reduce`.
9. Test with touch/no-hover input.
10. Verify project modal, external links, resume download, contact submission states and GitHub data fallback.
11. Verify no horizontal overflow, broken images, layout shift, inaccessible controls or console errors.
12. Check SEO metadata and that existing OG image remains valid. Do not generate a new OG image until the visual identity is approved.
13. Check that expensive canvas/3D effects pause when offscreen or when the tab is hidden.
14. Check that all canvas text has an accessible semantic equivalent.
15. Confirm no new dependency was added without justification.

## Security items before production deployment

The previous source audit identified a serious legacy issue: `/api/content` exposes CMS data and permits unauthenticated writes, while the admin credential check is client-side. The roadmap CSV endpoint also needs SSRF review. Do not silently ignore these findings.

Do not perform a broad admin/CMS rewrite during visual QA. Instead:
- inspect whether `/admin` and `/api/content` remain reachable;
- prepare a separate minimal remediation plan (remove legacy admin/write API if not needed, or implement server-side authentication if it is needed);
- identify the roadmap endpoint's actual usage and recommend removing or hardening it;
- do not expose secrets in the client bundle.

Flag unresolved critical security findings as blockers to production deployment.

## Protected-file verification

Run:

```bash
git diff --exit-code -- src/app/not-found.tsx src/components/ui/dithered-404.tsx
```

Also compare their working-tree contents against the pre-implementation baseline if the repository had uncommitted changes when work began. Report exact status. A clean git diff alone does not prove a pre-existing modified file was untouched.

## Final report

Provide:
- concise design summary;
- changed files grouped by purpose;
- all reference components and their status/reasons;
- commands run and exact results;
- desktop/mobile/accessibility checks performed;
- known defects or limitations;
- security blockers and remediation plan;
- confirmation `/interactive` was not started;
- confirmation the 404 page remained untouched;
- confirmation no commit or push occurred.

Stop and wait for the user's review. Do not start workstation implementation.
