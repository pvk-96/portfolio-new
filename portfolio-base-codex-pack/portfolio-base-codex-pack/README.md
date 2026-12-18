# Portfolio Base Remaster — Codex Pack

This pack is for implementing **only the normal/base portfolio at `/`** in the existing `pvk-96/portfolio-new` working tree.

It includes:
- `prompts/00_MASTER_BRIEF.md` — full project constraints and design intent.
- `prompts/01_FOUNDATION_AND_HERO.md` — first implementation pass.
- `prompts/02_SECTIONS_AND_NAVIGATION.md` — content sections and navigation.
- `prompts/03_INTERACTION_COMPONENTS.md` — faithful adaptation of supplied UI/animation references.
- `prompts/04_QA_AND_RELEASE.md` — testing and pre-push audit.
- `references/` — the exact component source/reference files supplied in the conversation.
- `context/` — original project brief and prior source audit.

## How to use

1. Extract this pack somewhere inside your local portfolio repository, for example `./codex-remaster-pack/`.
2. Open the repository root in Codex.
3. Read `prompts/00_MASTER_BRIEF.md` first.
4. Run prompts `01` through `04` sequentially. Review each diff and run the app between stages.
5. Keep this pack outside `src/`; it is design/reference material, not production code.

Do not ask Codex to implement all reference components at once. Some are alternatives, some overlap, and some require dependencies that the project does not currently have. The prompts require Codex to implement the selected mechanics faithfully and document anything deferred or rejected.

**Protected files:** `src/app/not-found.tsx` and `src/components/ui/dithered-404.tsx`. They must remain byte-for-byte unchanged. The `/interactive` experience is explicitly out of scope until the base site is completed and pushed by the user.
