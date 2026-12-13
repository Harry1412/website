# AGENTS.md

## Site
- Vite 6 + React 18 single-page site, using plain JavaScript/JSX. Entry: `src/main.jsx`; routing is hash-based in `src/App.jsx`.
- Routes: `#/`, `#/cv`, `#/gallery`, `#/surprise`, `#/hello`, and `#/lost`; unknown paths render the 404 page.
- Pages live in `src/pages/`, shared UI in `src/components/`, images in `src/images/`, and fixed data in `src/data/`.
- All styling is in `src/index.css`. There are no CSS modules, preprocessors, or utility frameworks.
- The `#/surprise` flow is riddle → Correct → Enter the game → the in-page Mr. Robot game. It must not launch the game automatically.

## Mr. Robot game
- `src/game/mrrobot/MrRobotGame.jsx` owns room state, movement, interaction, the matrix room transition, and the ending.
- `scenes.js` defines the six rooms in order, room geometry, puzzle configuration, and character dialogue.
- `puzzles.jsx` contains the six puzzle components: breakers, honeypot, elevator keypad, equation, clocks, and password cracker.
- `rooms.jsx` contains the SVG room artwork; `sprites.jsx` contains the player and character sprites.
- The game is in-page and uses a fixed 960×600 playfield scaled into the viewport. Mobile uses the on-screen D-pad and action button.
- Progress is in memory and resets on reload. Room changes show an 850ms `.mr-transition` matrix overlay; wait for it to disappear before interacting in automation.
- Solving a puzzle opens the exit and auto-closes the puzzle overlay after about 1.5s.

## Build
- Run commands from the repository root.
- Dev server: `npm run dev -- --host 127.0.0.1 --port 5199`
- Production build: `npm run build`
- Preview the build: `npm run preview`
- `dist/` is generated output; do not edit it directly.

## Browser testing
- There is no test runner or lint script in the repository. Verify changes with `npm run build` and ad hoc Playwright scripts using Chromium.
- For `#/surprise` automation, use the accepted answers in `SurprisePage.jsx`, then click **Enter the game** and **begin**.
- Desktop viewport: `1440x900`.
- Mobile viewports: `390x844` and `320x568`; also check landscape `844x390`.
- Check every route for console errors and horizontal page overflow.
- In the game, verify the full six-room route, puzzle controls at mobile widths, room transitions, door navigation, and the final `Bonsoir, friend` screen.
- For mobile performance, run Chromium with 4× CPU throttling and expect roughly 60fps.
