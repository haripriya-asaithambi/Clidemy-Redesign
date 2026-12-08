# CliDemy homepage redesign

A responsive React + TypeScript + Vite homepage concept for the CliDemy assignment. The interface uses original CSS illustrations and iconography; it does not depend on remote character art or third-party image URLs.

## Research notes and content accuracy

The existing official homepage (`https://clidemy.com/`) was reviewed before building. The redesign uses information visible on that site:

- CliDemy describes itself as a visual online platform for children to explore climate science and sustainability.
- The homepage introduces Riya as a guide and mentions animated stories with Dr. Root.
- Its featured learning worlds are **Microbes Forest**, **Solar City**, and **EV Street**.
- The site describes story-led/gamified learning, interactive 30-second quizzes, and short videos (the Shorts section says 60 seconds or less).
- The current homepage describes Microbes Forest topics including food waste, biogas, wastewater, toxins and oil spills; Solar City includes solar power and agrivoltaics; EV Street includes electric vehicles and batteries.
- The official story page is linked for parent/teacher context: `https://clidemy.com/story/`.
- The contact email `hello@clidemy.com` appears on the official story page.

**Age-range note:** the assignment brief asks for a design suitable for ages 3–8. The official CliDemy story page currently identifies its initial school-child focus as ages 6–12. To avoid misrepresenting the brand's published age positioning, the homepage uses age-friendly visual design without displaying an age claim. Confirm the intended age range with the assignment contact before presenting this as an official brand statement.

**Episode-count note:** the current homepage's realm labels and “Watch All” labels are not fully consistent for Solar City and EV Street. The redesign intentionally omits episode counts rather than repeating potentially conflicting numbers.

All learning-world cards open an in-page detail panel, and the panel links to the official CliDemy homepage. External calls to action use the official story page or the CliDemy YouTube channel (`https://www.youtube.com/@CliDemy`). The redesign is an independent assignment concept and is not the official CliDemy website.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Install and run locally

```bash
npm install
npm run dev
```

Vite prints a local address (normally `http://localhost:5173`). Open it in a browser.

## Type-check and production build

```bash
npm run typecheck
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Deploy with GitHub Pages

1. Create a GitHub repository and push the project files.
2. In GitHub, open **Settings → Pages** and set the source to **GitHub Actions**.
3. Add the workflow below as `.github/workflows/deploy.yml` (or use the included workflow).
4. Push to the `main` branch. GitHub Actions will build and publish the `dist/` folder.
5. Copy the published URL from the Pages settings after the workflow succeeds.

A deployment URL is not included because this project has not been deployed from this environment.

## Project structure

```text
Clidemy_Redesign/
├── public/
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

## Accessibility and interaction

- Semantic page landmarks and labelled navigation.
- Keyboard-visible focus styles.
- Responsive mobile menu with `aria-expanded` and accessible labels.
- Learning-world cards open a keyboard-operable detail dialog via buttons.
- Reduced-motion preferences are respected.
- No forms or child-data collection are included.
- External links open in a new tab with `rel="noreferrer"`.

## Notes

Google Fonts are loaded from Google Fonts when internet access is available; the page has generic sans-serif fallbacks. All illustrations are CSS-built and emoji-based, so there are no broken remote image dependencies.
