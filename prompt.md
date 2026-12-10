D:\archana-kedia\Debbie’s Boxes · Portfolio.html  tis is the file where the code is there in html and you need to migrate it to next js


# MASTER PROMPT — PRECISION HTML TO NEXT.JS MIGRATION

Act as a senior frontend engineer, React architect, CSS animation specialist, and pixel-perfect website migration expert.

Your task is to migrate my existing HTML/CSS/JavaScript portfolio website into a properly structured **Next.js application**, preserving the original website as faithfully as technically possible.

This is a migration project, NOT a redesign project.

The original HTML file is the single source of truth. Your job is to reproduce the same website in Next.js, not to create a new interpretation of it.

## 1. FIRST: STUDY THE ORIGINAL HTML THOROUGHLY

Before writing or modifying any code:

1. Locate and read the complete original HTML file that I have provided.
2. Study its entire HTML structure.
3. Study every CSS declaration, including custom properties, transitions, transforms, animations, pseudo-elements, gradients, and media queries.
4. Study the JavaScript line by line.
5. Understand how the seven boxes are generated, positioned, rotated, picked up, opened, and replaced.
6. Understand how the mechanical claw moves and interacts with the boxes.
7. Understand the animation sequence and timing.
8. Understand the responsive behaviour on desktop and mobile.
9. Identify every visual element, interaction, and dependency.

Do not begin implementation after only looking at the HTML structure. Understand how all three layers—HTML, CSS, and JavaScript—work together.

If something in the original code is unclear, investigate it before making changes.

## 2. THE ORIGINAL WEBSITE: WHAT MUST BE PRESERVED

The original website is an interactive one-page portfolio called "Debbie’s Boxes · Portfolio".

Its central visual concept consists of:

- A cream/off-white background with a subtle radial gradient.
- A large, dark PORTFOLIO word behind the main objects.
- Seven three-dimensional cardboard boxes arranged in a carefully positioned pile.
- Orange and off-white box variations.
- Printed packaging-style typography and decorative details.
- A mechanical chrome claw hanging from the top.
- A threaded metallic rod, pink cable, central hub, and two animated prongs.
- An interactive mechanism in which the claw picks up a selected box.
- The selected box moves to the centre, scales up, and opens its two doors.
- Content is revealed inside the box.
- Selecting another section closes the current box and picks up the next one.

This unusual claw-machine interaction is the identity of the website. It must not be simplified or replaced.

### Preserve all seven boxes and their content

The original JavaScript defines seven sections in the `S` array. Preserve their exact order, text, styling, labels, and corresponding box content.

| Index | Section | Original content |
|---|---|---|
| 0 | Hello | DEBBIE / Hi, I’m Debbie. |
| 1 | Work | Selected work and the three listed projects |
| 2 | About | About me and the original description |
| 3 | Process | Talk, Sketch, Build & launch |
| 4 | Toolkit | Figma, Claude, React, CSS, Motion, Prototyping |
| 5 | What I Do | Interaction design, Motion design, Prototyping, UI / UX design |
| 6 | Contact | Original contact message and email link |

Do not rewrite, shorten, improve, replace, or invent portfolio content. Preserve the original wording, punctuation, labels, and links.

The same applies to the navigation labels:

- Work
- About
- Process
- Contact
- Let’s Talk

Preserve the original branding and text, even if some of it looks like placeholder content. Do not substitute your own branding or personal information.

## 3. VISUAL FIDELITY — HIGHEST PRIORITY

The Next.js implementation must visually match the original HTML as closely as possible.

Do not make creative design decisions that change the original appearance.

Preserve the following details:

### Layout and positioning
- The overall full-screen stage.
- The 1800px perspective.
- The radial background gradient.
- The position of the navigation.
- The large PORTFOLIO background typography.
- The seven individual box positions.
- Their depth, scale, and rotation.
- The central position of the selected box.
- The claw's position relative to the selected box.
- The bottom instruction pill.
- The metadata at the top-left.

### Typography
Preserve the original font choices and font fallbacks:

- Clash Display
- Bricolage Grotesque
- Cabinet Grotesque
- Instrument Serif
- The original system and Georgia fallbacks.

The original file imports Bricolage Grotesque and Instrument Serif from Google Fonts. Preserve those font imports and their weights. Do not silently replace the fonts with Inter, Arial, or another generic font.

If a font is unavailable, preserve the fallback chain rather than introducing a visually unrelated font.

### Colours and design tokens

Preserve the original CSS variables:

- `--ink: #1b1813`
- `--or: #ee6a2a`
- `--e: cubic-bezier(.55,0,.25,1)`

Also preserve the original background colours, side-face colours, gradients, texture overlays, shadows, metallic gradients, and decorative colours.

### 3D cardboard boxes

Reproduce the original box construction using CSS 3D transforms.

Each box must retain its individual:

- Top face
- Left face
- Right face
- Back face
- Inner wall
- Left door
- Right door
- Printed typography
- Tape decoration
- Coloured decorative blobs
- Star illustration
- Number tag
- Noise and texture effects

Do not replace the 3D CSS boxes with images, flat cards, SVG illustrations, or generic 3D models.

Preserve the original CSS geometry and transform calculations.

### Mechanical claw

The claw is a custom CSS/SVG construction, not a generic animation.

Preserve:

- Metallic rod
- Pink cable
- Hanging loop
- Chrome hub
- Two metallic prongs
- SVG gradients
- Prong rotation
- Open and closed claw states
- Relative positioning
- Movement and transitions

Do not replace it with an icon, emoji, image, or third-party animation.

## 4. ANIMATION AND INTERACTION — DO NOT SIMPLIFY

This is the most technically important part of the migration.

Study the original JavaScript animation engine and reproduce its behaviour.

The original implementation uses:

- `S`: section and box content data.
- `P`: individual box positioning and rotation data.
- `dims()`: responsive dimension calculations.
- `pile()`: positions and dimensions of boxes in the pile.
- `hold()`: positions and dimensions of the selected box.
- `setClaw()`: claw positioning and dimensions.
- `layout()`: recalculates the scene.
- `go()`: manages requested box selections and the animation queue.
- `run()`: executes the actual pickup, movement, opening, and closing sequence.

Preserve the underlying logic of these functions when translating them into React.

### Required animation sequence

When a user selects a box:

1. If another box is already open, close its doors.
2. Hide its internal content.
3. Return that box to its original position in the pile.
4. Move the claw towards the newly selected box.
5. Lower the claw.
6. Close the claw's prongs around the box.
7. Pick up the selected box.
8. Move it to the centre of the screen.
9. Scale it to the original selected-box dimensions.
10. Position the claw above it.
11. Open both box doors.
12. Reveal the correct section content.
13. Make the revealed content interactive and accessible.

The sequence must feel the same as the original website.

### Animation timing

Preserve the original timing and easing wherever possible, including:

- The 750ms claw movement.
- The 560ms lowering movement.
- The 240ms claw closing delay.
- The 950ms pickup and central movement.
- The 750ms door-opening/content reveal sequence.
- The original CSS transition durations and easing curves.

Do not replace these with generic Framer Motion animations or arbitrary transition timings.

### Navigation behaviour

All original interactions must work:

- Clicking Work opens box 1.
- Clicking About opens box 2.
- Clicking Process opens box 3.
- Clicking Contact opens box 6.
- Clicking Let’s Talk opens the original email link.
- Clicking any box opens that box.
- Clicking a different box transitions from the current box to the newly selected box.
- Pressing Escape returns to box 0.
- Clicking the logo retains its original link behaviour.
- The initial page automatically opens box 0 after the original delay.

### Animation queue

Pay particular attention to the original `go()` function and its queue.

The original website handles multiple navigation requests while animations are running.

Reproduce this behaviour reliably in React. Avoid race conditions, overlapping animations, stale state, and situations where the claw or box becomes stuck.

Use refs for mutable animation state where appropriate. React state should not unnecessarily trigger a full re-render of the entire 3D scene during every animation step.

## 5. NEXT.JS ARCHITECTURE

Use the existing Next.js project rather than creating another project.

Project folder: `Kedia-agency`.

First inspect the existing project:

- `package.json`
- Next.js version
- React version
- Existing `src` structure
- Existing App Router configuration
- Existing CSS files
- Existing dependencies

Do not overwrite working configuration or remove existing dependencies without a reason.

Use the Next.js App Router.

Recommended architecture:

```text
Kedia-agency/
│
├── public/
│   ├── fonts/
│   └── images/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   └── portfolio/
│   │       ├── Portfolio.tsx
│   │       ├── Navigation.tsx
│   │       ├── PortfolioStage.tsx
│   │       ├── Box.tsx
│   │       ├── BoxFace.tsx
│   │       ├── BoxDoors.tsx
│   │       ├── BoxContent.tsx
│   │       ├── Claw.tsx
│   │       └── ClawProngs.tsx
│   │
│   ├── data/
│   │   └── boxes.ts
│   │
│   └── lib/
│       ├── animation-controller.ts
│       └── layout-calculations.ts
│
└── package.json
```

This is a suggested structure, not a rigid requirement. If a slightly different structure is more maintainable, use your engineering judgement.

However, keep the implementation logically separated and easy to maintain.

### Component responsibilities

**Portfolio.tsx**
- Main client-side portfolio component.
- Owns the animation controller and selected-box state.
- Coordinates interactions between the boxes, navigation, and claw.

**Navigation.tsx**
- Original logo.
- Navigation buttons.
- Let’s Talk link.
- Correct navigation event handling.

**PortfolioStage.tsx**
- Full-screen stage.
- Background.
- PORTFOLIO typography.
- Metadata.
- Bottom instruction pill.
- Box scene.

**Box.tsx**
- Individual 3D box.
- Box dimensions and positioning.
- Rotation and hover behaviour.
- Box selection interaction.

**BoxFace.tsx**
- Box faces and packaging decorations.

**BoxDoors.tsx**
- Left and right doors.
- Opening and closing transforms.
- Door labels and decorative elements.

**BoxContent.tsx**
- Section heading.
- Section text.
- Lists, chips, and email link.
- Correct accessibility behaviour.

**Claw.tsx**
- Rod.
- Cable.
- Hanging loop.
- Hub.
- Claw positioning.

**ClawProngs.tsx**
- Original SVG prong construction.
- Metallic gradients.
- Open/closed rotation.

**boxes.ts**
- Typed data for all seven original sections.
- Preserve all original content and box configuration.

**animation-controller.ts**
- Animation sequence.
- Queue management.
- Box pickup and release.
- Claw movement.
- Door opening and closing.

**layout-calculations.ts**
- Responsive measurements.
- Box dimensions.
- Position calculations.
- Desktop/mobile scaling.

You may consolidate components if that improves the architecture, but do not create unnecessary abstractions.

## 6. REACT AND NEXT.JS IMPLEMENTATION RULES

The original website uses vanilla JavaScript and dynamically creates HTML elements.

Translate this properly into React.

Important requirements:

1. Use React components instead of manually generating box markup through `innerHTML`.
2. Use JSX for all seven boxes and their content.
3. Use TypeScript if the project is already configured for TypeScript.
4. Use appropriate interfaces/types for box data and animation states.
5. Use `useRef` for DOM references and mutable animation-controller values.
6. Use `useEffect` for initialisation, resize listeners, and keyboard listeners.
7. Clean up all event listeners and pending animation operations.
8. Avoid direct DOM manipulation when React can handle the same responsibility.
9. CSS custom properties may be updated through refs when necessary for smooth animation.
10. Avoid unnecessary React renders during animations.
11. Ensure client-side components are marked with `"use client"` where necessary.
12. Prevent hydration mismatches.
13. Do not access `window`, `document`, or `matchMedia` during server rendering.
14. Do not use `dangerouslySetInnerHTML` as a shortcut for the original content.
15. Preserve the original SVG markup and gradients.

Do not introduce unnecessary libraries.

The original implementation relies primarily on CSS, JavaScript, and SVG. Keep it that way.

Do not add Three.js, GSAP, Framer Motion, or another animation library unless you can demonstrate that the original behaviour genuinely cannot be reproduced faithfully without it.

Do not change the original animation system merely because another library is more familiar.

## 7. RESPONSIVE DESIGN

The original code contains a mobile-specific media query and responsive calculations inside `dims()`.

Preserve these behaviours.

Desktop:
- Original navigation positioning.
- Seven-box pile.
- Original box dimensions and depth.
- Original perspective.
- Original typography scaling.
- Original claw movement.

Mobile:
- Smaller boxes.
- Different box positioning.
- Mobile-specific scaling factor.
- Reduced navigation spacing.
- Smaller logo and metadata.
- Correctly positioned selected box.
- Correct claw alignment.
- No horizontal overflow.
- No clipping of important content.

Test the layout at these viewport sizes:

- 1920 × 1080
- 1440 × 900
- 1366 × 768
- 1024 × 768
- 768 × 1024
- 430 × 932
- 390 × 844
- 375 × 812

Do not simply scale down the desktop layout. Preserve the original mobile calculations and visual composition.

## 8. ACCESSIBILITY AND BROWSER BEHAVIOUR

Preserve the original accessibility features and improve them only where doing so does not alter the visual appearance.

Requirements:

- Semantic navigation.
- Keyboard-accessible box selection.
- Correct button labels.
- Visible focus states.
- Escape key behaviour.
- Accessible section headings.
- Correct handling of hidden/inactive content.
- Reduced-motion support.
- Functional email links.

The original uses `prefers-reduced-motion: reduce`. Preserve that support and ensure the animation controller also respects reduced-motion preferences.

Test in current Chrome and Firefox, and check Safari compatibility for CSS 3D transforms and custom CSS properties.

## 9. DO NOT MAKE THESE MISTAKES

These are strict instructions:

- Do not redesign the website.
- Do not modernise its appearance.
- Do not change the colour palette.
- Do not change the typography.
- Do not replace the 3D boxes with flat cards.
- Do not remove the claw.
- Do not simplify the animation sequence.
- Do not remove the SVG details.
- Do not replace the box doors with a fade-in card.
- Do not change the original content.
- Do not remove any of the seven boxes.
- Do not replace the original layout with a generic portfolio template.
- Do not add gradients, shadows, glass effects, or decorations that do not exist in the source.
- Do not arbitrarily change animation timings.
- Do not introduce new dependencies without justification.
- Do not leave placeholder components or incomplete functionality.
- Do not claim that the migration is complete if any original interaction is missing.

**Visual similarity is not enough. The objective is behavioural and visual fidelity to the original website.**

## 10. IMPLEMENTATION WORKFLOW — FOLLOW THIS ORDER

Work in controlled phases. Do not attempt to generate the entire application in one massive code-writing operation.

### Phase 1 — Project audit

Inspect the existing Next.js project and the complete original HTML file.

Report:
- Existing project structure.
- Framework and package versions.
- Original website architecture.
- Important CSS systems.
- Important JavaScript functions.
- Potential migration challenges.

Do not modify the project yet.

### Phase 2 — Migration plan

Prepare a component-by-component migration plan.

Map:
- Original HTML elements to React components.
- Original CSS sections to appropriate CSS modules or global CSS.
- Original JavaScript functions to the React animation controller.
- Original data arrays to typed data structures.
- Original event handlers to React event handling.

Identify which CSS declarations must remain global because they control the entire 3D scene.

Wait until the migration plan is clear before implementation.

### Phase 3 — Reproduce the static scene

Implement the complete visual scene first:

- Stage.
- Navigation.
- Background.
- Portfolio typography.
- All seven boxes.
- Box faces.
- Box doors.
- Decorations.
- Claw.
- Bottom instruction pill.

At this stage, focus on making the initial scene visually match the original.

Do not proceed by replacing difficult elements with temporary simplified versions.

### Phase 4 — Implement the animation engine

Migrate the original animation logic.

Implement:
- Dimension calculations.
- Pile positioning.
- Selected-box positioning.
- Claw positioning.
- Box pickup.
- Box release.
- Door opening.
- Door closing.
- Content visibility.
- Navigation handling.
- Animation queue.
- Initial box selection.
- Escape key.
- Resize handling.

Test each behaviour before proceeding.

### Phase 5 — Responsive implementation

Verify desktop and mobile layouts against the original HTML.

Adjust only the migration differences required to reproduce the original appearance.

### Phase 6 — Quality assurance

Run the application:

```bash
npm run dev
```

Fix all build errors, runtime errors, TypeScript errors, console errors, and hydration warnings.

Run the project's available lint/build checks.

If browser automation or screenshot tools are available, use them to compare the original HTML and Next.js implementation at identical viewport sizes.

Capture screenshots of:

1. Initial desktop scene.
2. Initial mobile scene.
3. Box 0 open.
4. Work box open.
5. About box open.
6. Process box open.
7. Toolkit box open.
8. What I Do box open.
9. Contact box open.
10. The transition between two boxes.

Compare:
- Positioning.
- Dimensions.
- Perspective.
- Typography.
- Colour.
- Box geometry.
- Door angles.
- Claw position.
- Shadows and textures.
- Animation timing.

If any differences exist, investigate their cause and correct them.

Do not rely only on visual inspection of the initial screen. Every section and interaction must be tested.

## 11. FINAL ACCEPTANCE CHECKLIST

The migration is complete only when all of these are satisfied:

- [ ] All seven boxes are present.
- [ ] All seven boxes have their original content.
- [ ] Original navigation works.
- [ ] Original logo behaviour is preserved.
- [ ] Let’s Talk link works.
- [ ] Box clicking works.
- [ ] Claw movement matches the original.
- [ ] Claw pickup and release work.
- [ ] Both box doors open correctly.
- [ ] Both doors close correctly.
- [ ] Correct content appears inside every box.
- [ ] Switching between boxes works.
- [ ] Animation queue handles rapid clicks.
- [ ] Escape key works.
- [ ] Initial box opens automatically.
- [ ] Resize calculations work.
- [ ] Mobile layout matches the original.
- [ ] Desktop layout matches the original.
- [ ] Reduced-motion behaviour works.
- [ ] No horizontal overflow.
- [ ] No hydration errors.
- [ ] No console errors.
- [ ] No missing assets or fonts.
- [ ] Production build succeeds.

## 12. HOW I WANT YOU TO WORK WITH ME

I want a careful, high-quality implementation, not a rushed code dump.

Follow these rules throughout the project:

1. Study before coding.
2. Explain the implementation approach briefly before each major phase.
3. Work with the existing project structure.
4. Create and modify actual project files, not just code snippets in your response.
5. Do not ask me to manually write code that you can write yourself.
6. Do not move to the next phase while the current phase has unresolved errors.
7. If you encounter a technical limitation, explain it and propose the closest faithful solution.
8. Never silently remove original functionality to make implementation easier.
9. Keep the code maintainable, properly organised, and production-ready.
10. After each phase, tell me what you completed and what remains.

If you have access to a browser, use it to inspect the original HTML and the running Next.js implementation side by side.

If you do not have browser access, tell me what you need from me to verify the visual result. Do not pretend that you have visually compared screenshots when you have not.

## YOUR FIRST TASK

Start with **Phase 1: Project Audit**.

Read the original HTML file completely and inspect my existing `Kedia-agency` Next.js project.

Do not start coding immediately.

First give me:
1. Your understanding of the original website.
2. A technical breakdown of its 3D box and claw animation system.
3. A clear migration architecture.
4. Any technical risks that could affect fidelity.
5. Your proposed implementation sequence.

Then proceed with the migration phase by phase.

**Final objective: The original HTML website should look, behave, animate, and respond to user interactions exactly as it did before, but run as a clean, maintainable, properly structured Next.js application.**