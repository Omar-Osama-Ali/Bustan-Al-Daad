# بُستان الضّاد 3D — Rebuild Foundation

A clean, modular rebuild of the Arabic-language garden game. This is an independently deployable first playable version, not a patch to the original monolithic HTML.

## Run locally

Because the game uses browser ES modules and Three.js from a CDN, serve this directory over HTTP (do not open `index.html` using `file://`). For example:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploy

Upload the contents of this folder to the new hosting repository. Configure the hosting root to serve `index.html`. Before production, replace every `YOUR-NEW-DOMAIN.example` occurrence in `index.html`, `public/robots.txt`, and `public/sitemap.xml` with the actual HTTPS domain. If hosting under a repository subpath, update root-relative paths in `index.html`, `robots.txt`, `sitemap.xml`, and `site.webmanifest` accordingly.

## Controls

- Desktop: `W A S D` or arrow keys to move; hold `Shift` to run; drag the 3D view to rotate the camera.
- Mobile: use the on-screen directional pad; drag the 3D view to rotate.
- Select a landmark in the side panel or walk close to its 3D structure and press the interaction button.

## Project structure

- `index.html` — semantic Arabic RTL shell and SEO metadata.
- `src/main.js` — application flow, question interactions, rewards, dialogs.
- `src/world/garden.js` — procedural Three.js garden and player controls.
- `src/data/questions.js` — separated educational starter content.
- `src/core/state.js` — local progress persistence and tree stages.
- `src/styles.css` — responsive interface and accessibility states.
- `public/` — favicon, web manifest, robots and sitemap.

## Privacy and persistence

No registration, analytics, external API, or personal-data collection is implemented. Progress is stored in localStorage on the current browser/device. Clearing browser data or switching devices removes access to that local progress. This first version does not include cloud sync or a public leaderboard.

## Educational content policy

The starter bank is intentionally small. It uses basic language concepts and a limited set of literary/linguistic facts. Expand it only after Arabic subject-matter review. Do not treat unverified historical or etymological claims in the legacy project as authoritative.

## Known limitations / next development stage

- Three.js is loaded from jsDelivr; the first load requires an internet connection. Pin and self-host the dependency for an offline-capable production release.
- The 3D world currently uses procedural low-poly geometry rather than custom character/environment models, detailed textures, or authored animation clips.
- Only four activity locations and a small starter set of multiple-choice questions are implemented. Matching, ordering, writing, listening, and reading passages are deferred.
- Tree progression is based on correct answers, but skill-specific root/branch/fruit mapping is deferred.
- Magazine page challenges, publication links, teacher tools, player profiles, cloud sync, and leaderboard are deferred pending approved content and privacy decisions.
- Sound toggle is a placeholder control; there is no audio playback in this build.
- Automated browser, device matrix, accessibility audit, and real-device performance profiling remain to be run.

## Domain configuration

The actual new domain has not been supplied. The placeholder is deliberate; do not deploy publicly with it unchanged.
