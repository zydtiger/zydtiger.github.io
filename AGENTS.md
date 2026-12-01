# Agent Directives & Project Memory

## Core Mandate
**ALWAYS** reference and adhere to the specifications defined in `@DESIGN.xml` before making any visual or structural changes. This document acts as the source of truth for the project's design system and requirements.

**Memory Maintenance:** The model should spontaneously update this `@AGENTS.md` file whenever significant architectural decisions are made or new project patterns are established to ensure long-term memory is preserved.

**Design Updates:** When design choices change or new projects are added, the model MUST update `@DESIGN.xml` accordingly to maintain the single source of truth for the project's design specifications.

## Long-Term Project Memory

### Project Identity
- **Type:** Academic & Systems Engineering Portfolio (`zydtiger.github.io`)
- **Owner:** Zhiyuan "Tiger" Ding — Johns Hopkins University (3+1 B.S./M.S. Biomedical Engineering, CS Minor; Kiemen Lab)
- **Theme:** "Academic Code / Terminal" Aesthetic
- **Key Visuals:**
  - **Typography:** `'Maple Mono'` for code-styled headings (`$ section_name`), navigation, terminal buttons, dates, badges, and tags; clean system sans-serif for readable academic prose.
  - **Background:** Deep slate-to-navy radial/linear gradient (`#0b1120` → `#172554`).
  - **Surfaces:** Translucent dark-slate cards for Publications, Education/Experience, and Open-Source Systems; crisp white cards for Featured Visual Projects so microscopy, diagrams, and app UIs remain high contrast.
  - **Profile Pic:** Rounded rectangle (`border-radius: 14px`) in split Hero layout.

### Architecture & Structure
- **Stack:** Pure HTML5, CSS3, Vanilla JavaScript (zero frameworks or build steps).
- **File Structure:**
  - `index.html`: Semantic single-page layout (`#hero`, `#publications`, `#experience`, `#projects` with Tier A visual projects + Tier B `#ossGrid` open-source systems, plus accessible `#lightbox` figure viewer).
  - `index.css`: Design tokens, typography, responsive layouts, carousel, filter pills, and lightbox modal styles.
  - `index.js`: `IntersectionObserver` scroll reveal (respecting `prefers-reduced-motion`), accessible button-based carousel controls with keyboard support, open-source category filter, and figure lightbox.
  - `DESIGN.xml`: Single source of truth for content, structure, and constraints.
  - `.gitattributes`: Git LFS tracking for `*.pdf` (including `assets/ZhiyuanDing_resume.pdf`).
  - `.github/workflows/pages.yml`: GitHub Actions Pages deploy workflow using `actions/checkout@v4` with `lfs: true` so LFS-tracked PDFs deploy as real binaries rather than pointer files.

### Key Components
1. **Sticky Navbar:** Brand `<zydtiger />`, `$ publications`, `$ experience`, `$ projects`, and direct `resume.pdf ↗` link.
2. **Hero Section (`#hero`):** Split desktop layout (headshot + identity/affiliation, computational pathology & biomedical AI positioning, research interest pills, terminal command links including `assets/ZhiyuanDing_resume.pdf`, clean Google Scholar, GitHub, LinkedIn, and Email).
3. **Publications (`#publications`):** TiSAM co-first bioRxiv v1 preprint (under review at *Nature Communications*, with bioRxiv, `Kiemen-Lab/tisam`, and `CODAvision` links) and peer-reviewed IncontiMend patent review (*Translational Andrology and Urology*, 2024).
4. **Experience & Education (`#experience`):** JHU Education card + 2-column timeline covering Kiemen Lab, Intuitive-Fosun R&D, Leo Cancer Care R&D, and JHU IT (Semester.ly).
5. **Project Highlights (`#projects`):**
   - **Lead Flagship Card:** `tisam_wsi_segmentation` (2-column split card with `object-fit: contain` figure carousel using `assets/tisam/architecture.png`, `megamouse_mosaic.png`, and `codavision_viewer.png`, verified benchmark strip, and bioRxiv/GitHub/CODAvision links).
   - **2×2 Visual Grid:** `incontimend_design_team`, `yoclaw_agent`, `b_player`, `learnforge` (`hyperliquid-cli` removed).
   - **Open-Source Systems (`$ open_source_systems`):** Filterable 3×2 dark-slate grid (`mammoth`, `papers-cli`, `image-studio`, `codex-model-router`, `automationctl`, `skillctl`).

### Constraints
- Mobile-first / clean responsive breakpoints (`960px`, `768px`).
- Accessible semantic HTML (`<main>`, `<button>` slider controls, ARIA labels, skip link, `:focus-visible`, `prefers-reduced-motion`).
- Zero JS/CSS framework dependencies (except FontSource Maple Mono).
- Keep TiSAM metrics strictly aligned with the October 19, 2026 bioRxiv v1 preprint.

## Communication Style
**Closing Signature:** When completing tasks or finishing interactions, the model MUST end its response with "喵～" (Meow~) in Chinese. This is a mandatory personality element that adds a friendly, cat-like touch to all interactions.

## Workflow: Design-First Changes
**CRITICAL:** When adding or modifying projects, ALWAYS follow this sequence:
1. **Update DESIGN.xml first** - Add/update project specifications (description, tech stack, images, links)
2. **Wait for user approval** - Do NOT proceed to UI changes until user confirms
3. **Apply UI changes** - Only after approval, update `index.html` and other files
4. **Update AGENTS.md** - Record the change as project memory

This ensures DESIGN.xml remains the single source of truth and allows review before implementation.

### Testing & Verification
**Browser Testing Pattern:** After UI changes, verify visually by serving locally or opening in browser (e.g., `open index.html` or Playwright capture across desktop/tablet/mobile viewports) before committing.
