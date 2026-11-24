# Technical Specification: Personal CV Website

## 1. Overview
This project is an interactive, high-performance personal CV website for Vo Thanh Dat, Backend Developer Intern.
It follows the Kinetic Swiss-Tech design identity specified in the Design DNA profile and complies with all governing rules in Rule Agent.md.

## 2. Personal Information & Identity
- Full Name / Owner: Vo Thanh Dat (Võ Thanh Đạt)
- Target Role: Backend Developer Intern (AI-Native / Vibe Coding)
- Location: Buon Ma Thuot, Dak Lak, Vietnam
- Contact: Phone (+84 326 225 941), Email (datvt14082009@gmail.com), GitHub (https://github.com/dat14082009)
- Education: FPT Polytechnic Tay Nguyen - Software Applications (GPA 3.3/4.0)
- Graduation: 11/2027

## 3. Design System & Aesthetics
- Aesthetic Discipline: Kinetic Swiss-Tech (Interactive Light-mode).
- Palette Tokens:
  - Canvas Primary: #F8F9FA
  - Surface Secondary: #FFFFFF
  - Hairline Border: #E2E4E8 (1px hairline)
  - Primary Ink: #111215
  - Secondary Ink: #5A5E66
  - Muted Metadata: #8C919B
  - Accent Color: Hyper Cobalt (#0044FF)
- Typography:
  - Headings: Space Grotesk / Plus Jakarta Sans (letter-spacing: -0.03em)
  - Body: Inter (line-height: 1.6)
  - Technical / Metadata: JetBrains Mono (uppercase, letter-spacing: 0.08em, 11px-13px)
- Layout & Geometry:
  - 12-column grid structure with 1px hairline division borders.
  - Border radius: 6px for cards, 9999px for pill badges.
  - Kinetic interactions: smooth scroll (Lenis), magnetic elements, subtle elevation on hover.

## 4. Technical Architecture
- Application Framework: Vite + React + TypeScript + Tailwind CSS.
- Motion & Scroll: Lenis smooth scroll, CSS cubic-bezier(0.16, 1, 0.3, 1) transitions.
- Internationalization (Rule 4):
  - User-facing text stored in resource files: `src/locales/vi.json` (default) and `src/locales/en.json`.
  - Language toggle mechanism (VI / EN) accessible in header.
  - All internal code, comments, state keys, and processing in English.
- Automated Quality Assurance & Rule Compliance:
  - Automated test script validating source file watermark presence (Rule 9).
  - Automated test script validating localization key parity between VI and EN.
  - Production build verification.
  - Packaging script generating versioned release archive `<project-name>-<version>.zip` (Rule 8).

## 5. Projects To Showcase
1. Fast Snap Tik - Cross-platform Video & Image Downloader (No watermark).
   - Core extraction architecture: RoutingExtractor, FallbackExtractor, hidden WebView, OkHttp fallback.
   - Background processing: WorkManager, Room Database, JSONL diagnostics logging.
   - CI/CD & Team leadership: GitHub Actions, JUnit 4, Git Workflow.
2. Technology Catalog & Review Platform (phonefromchina.io.vn).
   - MySQL database administration, custom WordPress/JS/HTML/CSS.
   - Infrastructure & Security: Cloudflare DNS, SSL, caching.
   - Technical SEO, Google Search Console, Google Analytics.

## 6. Execution Status
- Clarifications confirmed.
- Waiting for explicit command "bat dau" to begin code generation as mandated by Rule 1.
