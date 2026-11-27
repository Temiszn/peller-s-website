# PELLER — Beyond the Screen

Responsive, dependency-free HTML/CSS/JavaScript concept for management review. Five navigable sections: Home, About, What I Do, What's Next and Contact. Uses CSS motion, pointer parallax, reveal animations, responsive navigation and an accessible preview-only enquiry form.

## Open in VS Code
1. Extract the ZIP.
2. Open the `peller-universe` folder in VS Code (File > Open Folder).
3. Open `index.html` directly in a browser, or use the VS Code Live Server extension. Alternatively run `python3 -m http.server 8000` in the project terminal and visit http://localhost:8000.

No npm install or build step is needed. Google Fonts are loaded remotely when available; local system fallbacks work offline.

## Customize
- `index.html`: section copy, navigation and image references.
- `style.css`: CSS variables at the top control colour and typography; responsive rules are near the bottom.
- `app.js`: menu, scroll reveals, pointer parallax and preview contact handler.
- `assets/portrait.svg`: original abstract placeholder, not an actual photo. Replace both references in index.html with management-approved photography (transparent WebP/PNG for hero recommended).

## Before publishing
Confirm the brand palette, wordmark, biography, activity descriptions and rights to all photos. Replace the placeholder portrait and add approved social links, confirmed upcoming events and actual management contact details. Connect the contact form to a secure backend with validation and spam prevention; the included form never sends or stores data. Add privacy information, metadata and social sharing artwork. The concept does not include a CMS, WebGL/Three.js, real-time streaming status, or separate HTML pages; sections are anchor-linked on one page. Do not publish as an official site without approval.

## V2 upgrade
Back up your existing folder. Copy all files from this ZIP into the existing peller-universe folder, replacing matching files. No dependencies or build step. New features: intro, full-screen menu, scroll progress, story chapter tabs, horizontally scrollable media gallery with modal player, announcement slots and copyable preview enquiry. The gallery uses placeholders until approved media is supplied; set mediaSources in app.js to local video paths. The enquiry does not send or store data. Biography and events remain placeholders. Google Fonts is optional (fallback fonts work offline).
