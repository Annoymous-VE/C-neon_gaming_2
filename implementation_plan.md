# NEXUS — Complete Website Redesign & Implementation Instructions

## 0. PRIMARY OBJECTIVE

Redesign the existing NEXUS website into a premium, immersive, futuristic gaming discovery experience.

The visual quality, interaction polish, animation fluidity and overall presentation should be comparable to high-quality websites such as Perplexity, Zentry and Axolot Games.

However, DO NOT copy their websites or layouts.

Take inspiration from:
- Perplexity: visual hierarchy, typography, clean layouts, spacing and refined interactions.
- Zentry: immersive gaming identity, cinematic storytelling and creative page transitions.
- Axolot Games: interactive elements, 3D depth and playful visual experiences.
- Cyberpunk 2077: futuristic gaming atmosphere, art direction and visual identity.

The final result should feel like a professionally designed gaming brand rather than a generic gaming template.

**Primary objective: Exceptional visual execution, intentional animations, cohesive design and functional interactions.**

Do not prioritize unnecessary features or backend functionality.

---

# 1. PROJECT CONTEXT

## Existing project

Website URL:
https://c-neongaming-theta.vercel.app/

Existing brand:
NEXUS // ARENA

The existing website is a client project.

The complete client requirement is only:

"A neon-themed site about gaming."

This requirement does NOT establish that the client wants:
- A gaming community platform.
- A gaming e-commerce store.
- An esports tournament-hosting platform.
- A multiplayer gaming platform.
- A gaming news portal.

Do not assume any of these is the sole purpose of the website.

## Product direction to follow

Position NEXUS as:

**A premium gaming discovery universe where visitors can explore games, discover gaming genres, experience featured gaming worlds and explore gaming culture.**

The website can showcase multiple aspects of gaming without implementing four separate products.

Use these four content pillars:

1. Game Discovery — Primary focus.
2. Gaming Events & Tournaments — Supporting content.
3. Gaming Culture & Community — Supporting content.
4. Gaming Gear & Setups — Optional content.

These are content categories, not separate applications.

### Important scope restrictions

DO NOT implement the following unless already present and genuinely necessary:

- User authentication.
- User profile management.
- Social networking functionality.
- Real-time chat.
- Shopping cart.
- Payment integration.
- Order management.
- Tournament registration backend.
- Tournament bracket management.
- Complex admin dashboards.

This is primarily a frontend experience and landing/discovery website.

Any supporting section should be presented as a showcase or content feature.

Do not invent statistics, testimonials, real tournaments, partnerships or company claims.

Use existing project content where possible. If content is missing, use clearly illustrative sample content rather than fabricated factual claims.

---

# 2. INITIAL REPOSITORY AND WEBSITE AUDIT

**DO NOT START CODING IMMEDIATELY.**

First understand what already exists.

## 2.1 Inspect the project

- [ ] Inspect the complete project structure at a high level.
- [ ] Identify the frontend framework.
- [ ] Identify the programming language.
- [ ] Identify the styling approach.
- [ ] Identify the current package manager.
- [ ] Inspect package.json and existing dependencies.
- [ ] Identify the routing system.
- [ ] Identify existing reusable components.
- [ ] Identify the current animation libraries.
- [ ] Identify the existing image and asset directories.
- [ ] Identify global styles, CSS variables and themes.
- [ ] Understand the component hierarchy.
- [ ] Identify the existing responsive implementation.
- [ ] Identify existing functional interactions.

Do not waste time inspecting irrelevant folders such as node_modules, build outputs or generated files unless required for debugging.

Prefer targeted inspection over reading every file.

## 2.2 Inspect the deployed website

Visit:

https://c-neongaming-theta.vercel.app/

Use the browser or screenshot tools available in the environment if they provide meaningful visual information.

Inspect:
- Current navigation.
- Hero section.
- Existing section order.
- Typography.
- Colors.
- Backgrounds.
- Gaming imagery.
- Card layouts.
- Spacing.
- Animations.
- Mobile responsiveness.
- Existing interactions.

Capture a baseline screenshot if the browser tools support it.

Compare the deployed experience with the current implementation in the repository.

The repository is the source of truth for code changes.

Do not assume that the existing website should be completely discarded.

## 2.3 Create an implementation audit

Before making changes, identify:

| Area | Current state | Required action |
|---|---|---|
| Navigation | Inspect | Retain / Modify / Replace |
| Hero | Inspect | Retain / Modify / Replace |
| Typography | Inspect | Improve |
| Color system | Inspect | Refine |
| Game sections | Inspect | Reorganize |
| Card layouts | Inspect | Improve |
| Animations | Inspect | Improve |
| Responsiveness | Inspect | Improve |
| Footer | Inspect | Improve |

Keep this audit concise.

Classify existing components into:
- KEEP: Already good and reusable.
- IMPROVE: Useful but visually or technically inadequate.
- REPLACE: Unsuitable for the intended experience.
- ADD: Missing functionality or sections.

Avoid rewriting components that already meet the requirements.

---

# 3. SKILLS AND TOOLS USAGE POLICY

This project requires design judgment, frontend development, animation implementation and visual testing.

Use available skills and tools selectively.

**Do not load or invoke every available skill or tool just because it exists.**

The objective is to obtain optimal implementation quality while minimizing unnecessary tool usage, token consumption, dependencies and development complexity.

## 3.1 Inspect available skills first

Identify the available skills in the development environment.

Use the most relevant ones only when they offer a clear advantage.

Potentially relevant skill categories:

| Skill category | When to use |
|---|---|
| Frontend development | Structuring and implementing reusable UI |
| UI/UX design | Improving visual hierarchy and layouts |
| Animation and motion design | Designing meaningful transitions |
| ReactBits integration | Selecting and integrating specific components |
| Accessibility | Checking keyboard and reduced-motion behavior |
| Frontend performance | Optimizing images, rendering and animations |
| Browser testing | Inspecting actual rendered output |

These are categories, not mandatory skill names.

If an appropriate skill is unavailable, do not waste time trying to locate or install unrelated alternatives.

## 3.2 Browser and research tools

Use browser tools when:
- Inspecting the deployed reference website.
- Verifying ReactBits component documentation.
- Checking actual visual output.
- Testing responsive layouts.
- Investigating a specific implementation issue.

Avoid repetitive internet searches for information already available in the repository or documentation.

Do not browse extensively for design inspiration once the direction is established.

## 3.3 ReactBits usage

Reference:

https://reactbits.dev/

ReactBits is a preferred source for selected UI and animation components.

Inspect the actual documentation and installation requirements of a component before using it.

Do not assume every component uses the same dependency or API.

Select only the components that improve the actual website.

## 3.4 Tool and token efficiency rules

Follow these rules:

- Inspect the repository before asking external tools questions.
- Read relevant files rather than entire directories.
- Batch related file inspections where practical.
- Do not repeatedly search for the same documentation.
- Do not load multiple skills that perform substantially the same task.
- Do not install a dependency without establishing its need.
- Do not use an advanced animation library when CSS or an existing dependency can achieve the result.
- Avoid unnecessary agents, repeated planning loops or excessive LLM calls.
- Do not generate multiple implementation alternatives unless a real architectural decision exists.
- Reuse existing project infrastructure whenever possible.
- Stop researching once sufficient evidence exists to make a sound implementation decision.

### Important principle

Use a tool, skill or dependency only when its expected benefit justifies its cost and complexity.

Do not sacrifice implementation quality to minimize token usage, but do not waste resources on unnecessary work either.

---

# 4. DESIGN IDENTITY AND DESIGN SYSTEM

## 4.1 Brand identity

Retain NEXUS as the primary brand.

Review the existing use of "ARENA".

If it makes the brand unnecessarily esports-specific, consider using:

NEXUS — Beyond Gaming

Do not change the brand name or logo without a clear reason.

The design should communicate:
- Futuristic.
- Immersive.
- Cinematic.
- Premium.
- Technologically advanced.
- Gaming-focused.

## 4.2 Color palette

Establish a centralized design token system.

Suggested starting values:

| Token | Color |
|---|---|
| Primary background | #05060B |
| Secondary background | #0B1020 |
| Elevated surface | #111525 |
| Neon purple | #965BFF |
| Electric cyan | #34D8FF |
| Neon pink | #EA48D5 |
| Primary text | #FFFFFF |
| Secondary text | #A6A6C3 |
| Muted text | #737991 |

These are starting references, not mandatory colors for every element.

### Color usage

- Mostly dark, restrained backgrounds.
- Gaming imagery provides much of the visual color.
- Purple and blue establish the visual identity.
- Pink is used selectively for accents.
- Glows are reserved for important interactions.
- Avoid putting a glowing border on every card.

Suggested visual balance:
- 80% dark surfaces.
- 15% imagery and atmospheric colors.
- 5% bright accents.

The exact balance can vary by section.

## 4.3 Typography

Suggested fonts:

- Space Grotesk: Main headings and section titles.
- Inter: Body text and UI.
- A monospaced font: Small technical labels, tags and metadata.

Avoid using Orbitron everywhere.

Use it selectively if it supports the existing brand.

Typography requirements:

- Large and expressive hero typography.
- Clear heading hierarchy.
- Consistent text sizes.
- Comfortable line height.
- Short supporting descriptions.
- Proper spacing between sections.
- Consistent label and button styles.

The overall design should feel modern and refined, not like an outdated sci-fi gaming template.

## 4.4 Spacing and layout

Establish consistent:
- Maximum content width.
- Section spacing.
- Horizontal page padding.
- Card radii.
- Grid gaps.
- Typography scales.
- Image aspect ratios.

Use negative space deliberately.

Avoid making every section equally dense.

---

# 5. NEW HOMEPAGE STRUCTURE

Use the following as the target information architecture.

Inspect the existing page before implementing it.

Reuse suitable existing sections and modify their positioning where appropriate.

## SECTION 1 — NAVIGATION

Create a refined, minimal navigation bar.

Suggested navigation:

- NEXUS logo.
- Discover.
- Games.
- Genres.
- Events.
- Gaming Culture.

Primary CTA:
Explore Games.

Requirements:

- Transparent or subtly blended background initially.
- Elegant dark glass treatment on scroll if appropriate.
- Animated active navigation indicator.
- Smooth hover transitions.
- Responsive mobile navigation.
- Clear keyboard navigation.
- Consistent alignment.

Avoid making the navbar oversized or overcrowded.

## SECTION 2 — CINEMATIC HERO

This is the highest-priority section.

Create a full-width cinematic gaming environment.

Visual direction:
- Futuristic gaming landscape.
- Sci-fi architectural structures.
- Atmospheric lighting.
- Character or world artwork.
- Deep black, purple and blue color palette.
- Subtle animated environmental elements.

Suggested headline:

"ENTER A WORLD BEYOND PLAY."

Suggested subtitle:

"Discover games. Explore new worlds. Find your next obsession."

Primary CTA:
Explore Games.

Secondary CTA:
Discover Worlds.

Include a prominent search field:

"Search games, genres or platforms..."

Optional popular categories:
- Action.
- RPG.
- Racing.
- Survival.
- Indie.

### Hero requirements

- Strong visual hierarchy.
- Large and bold headline.
- Smooth animated text introduction.
- Layered cinematic artwork.
- Subtle atmospheric motion.
- Gentle parallax where useful.
- Refined button interactions.
- Proper contrast between text and background.

Do not overwhelm the hero with too many floating elements.

Avoid using heavy 3D graphics if a high-quality image with restrained movement achieves the same outcome.

## SECTION 3 — EXPLORE GAMING GENRES

Create an interactive gaming category section.

Suggested categories:

1. Action & Adventure.
2. FPS & Shooting.
3. RPG & Fantasy.
4. Racing & Sports.
5. Survival & Horror.
6. Strategy & Simulation.
7. Indie Games.

Use an editorial or asymmetric grid.

Each category should have:
- Suitable artwork.
- Category title.
- Short description.
- Interaction or browsing action.

When a category is selected, it should filter or navigate to relevant games if the available game data supports it.

Avoid using seven identical generic cards.

## SECTION 4 — FEATURED GAMES

Create a curated gaming discovery area.

Use a visually varied composition:

- One dominant featured game.
- Several supporting game cards.
- High-quality artwork.
- Small genre labels.
- Game titles.
- Short descriptions.
- Supported platform information, where available.
- A details or explore action.

Interactions:
- Smooth image zoom.
- Subtle 3D card movement.
- Refined hover lighting.
- Animated arrow or button interactions.
- Clear focus states.

Game artwork is the most important visual asset in this section.

Do not use unrelated images simply to fill empty cards.

## SECTION 5 — CINEMATIC GAME SHOWCASE

Create an immersive full-width showcase for one featured game.

Use:
- Large visual artwork or video.
- Short descriptive copy.
- Game title.
- Genre/category.
- Explore action.

Suggested interaction:

As the user scrolls, the image expands from a contained rounded panel into a wider cinematic experience.

Text and visual elements can appear in stages.

This section should provide a visual break from the regular card-based content.

Do not turn the animation into scroll hijacking.

## SECTION 6 — GAMING CULTURE AND HIGHLIGHTS

Create a visually interesting bento layout.

Include three supporting content areas:

### Gaming News & Updates
A curated showcase of gaming-related updates.

### Events & Tournaments
Upcoming or featured gaming events, championships and competitive highlights.

### Creators & Community
Gaming personalities, creators and community stories.

These are showcase sections, not complete applications.

Use editorial layouts with different content sizes and image proportions.

Each section should have a clear hierarchy and a useful navigation action.

Do not fabricate current events or real statistics.

## SECTION 7 — OPTIONAL GAMING GEAR

Include this section only if it makes the homepage more complete.

Possible content:
- Gaming keyboards.
- Gaming mice.
- Headsets.
- Controllers.
- Gaming setups.
- Accessories.

Present them as editorial recommendations or featured products.

Do not implement an e-commerce system.

If existing project assets or meaningful product content are unavailable, omit this section.

## SECTION 8 — FINAL CTA

End with a strong cinematic section.

Suggested headline:

"YOUR NEXT ADVENTURE STARTS HERE."

Include one clear CTA:

Explore Games.

Use a restrained neon visual and a memorable background.

## SECTION 9 — FOOTER

Include:
- NEXUS identity.
- Main navigation.
- Relevant gaming categories.
- Social links, if available.
- Copyright information.
- Optional small design accents.

Keep it minimal and consistent with the rest of the website.

---

# 6. ANIMATION AND INTERACTION SYSTEM

Animations must be intentional.

The website should feel fluid without constantly moving.

Use existing animation infrastructure first.

If the project does not have an appropriate animation solution, evaluate Motion/Framer Motion or selected ReactBits components.

Do not add GSAP, Three.js and multiple animation libraries by default.

## 6.1 Hero animations

- Staggered headline reveal.
- Smooth subtitle introduction.
- Delayed CTA appearance.
- Subtle background lighting.
- Gentle environmental movement.
- Controlled parallax.
- Smooth transition into the next section.

## 6.2 Scroll animations

- Section fade and reveal.
- Slight upward movement.
- Staggered content appearance.
- Image expansion.
- Smooth transition between visual sections.

Animations must trigger appropriately and must not replay excessively.

## 6.3 Hover interactions

- Game cards: subtle 3D tilt or depth.
- Images: restrained scale animation.
- Buttons: glow or gradient transition.
- Navigation: smooth active indicator.
- Category cards: slight elevation or lighting.

Avoid strong rotation or exaggerated movement.

## 6.4 Functional interactions

All interactive elements must perform their advertised actions.

Implement:
- Search interaction.
- Genre filtering.
- Game browsing.
- Navigation.
- Card details actions.
- CTA scrolling or navigation.
- Mobile menu behavior.

Do not create decorative controls that look functional but do nothing.

## 6.5 Motion accessibility

- Respect prefers-reduced-motion.
- Avoid essential information being available only through animation.
- Ensure content remains visible if animation fails.
- Reduce parallax and complex effects on mobile.
- Do not use animations that make reading difficult.

---

# 7. REACTBITS COMPONENT SELECTION

Reference:

https://reactbits.dev/

Use ReactBits selectively.

These are recommended candidates, not mandatory installations.

Evaluate their current implementation, compatibility, dependencies and performance before adoption.

| Component | Intended placement | Priority |
|---|---|---|
| Aurora | Hero atmosphere | High |
| Split Text | Hero headline | High |
| Magic Bento | Gaming content grid | High |
| Tilted Card | Featured game cards | Medium |
| Scroll Expand | Cinematic game showcase | High |
| Animated Content | Section reveals | Medium |
| Pill Nav | Main navigation | Optional |

### Implementation instructions

- Inspect the component's actual current documentation.
- Check whether a TypeScript or JavaScript variant is appropriate.
- Check the existing project styling system.
- Review dependencies before installation.
- Reuse existing components whenever possible.
- Do not install a component simply because it looks impressive in its demo.
- Customize the component to match NEXUS.
- Keep its styling consistent with the central design system.
- Remove unused components and dependencies if introduced during experimentation.

### Components and effects to avoid overusing

Avoid placing too many of the following on one page:

- Hyperspeed.
- Liquid Chrome.
- Glitch Text.
- Pixel Blast.
- Strong cursor-following effects.
- Constantly moving particles.
- Heavy 3D environments.

Use specialized effects only where they serve the section's visual purpose.

### Selection rule

Before integrating any ReactBits component, answer:

1. What problem does this component solve?
2. Does it improve this particular section?
3. Is there already an equivalent in the project?
4. Is the performance cost acceptable?
5. Is it responsive and accessible?

Only proceed when there is a meaningful benefit.

---

# 8. IMAGE AND ASSET STRATEGY

Gaming websites are heavily dependent on visuals.

Prioritize:
- High-resolution game artwork.
- Cinematic environments.
- Character renders.
- Relevant gaming equipment imagery.
- Consistent art direction.

## Image requirements

- Establish consistent aspect ratios.
- Use appropriate object-fit behavior.
- Avoid stretched images.
- Avoid broken image links.
- Avoid random unrelated gaming stock images.
- Avoid excessive use of the same artwork.
- Optimize large assets.
- Prefer WebP or AVIF when practical.
- Lazy-load below-the-fold images.

Use existing assets first.

If additional imagery is necessary, use reliable sources and ensure that licensing and usage rights are appropriate.

Do not use an unreliable external image URL that may break later.

Do not generate dozens of assets when a smaller set of carefully chosen images can achieve the same result.

## Asset organization

Organize assets logically, such as:

- Hero.
- Featured Games.
- Genres.
- Events.
- Gaming Culture.
- Gear.

Follow the existing repository structure where possible.

---

# 9. TECHNICAL IMPLEMENTATION REQUIREMENTS

Preserve the existing project architecture.

Do not replace the framework or package manager.

## Code quality

- Reusable components.
- Clear component responsibilities.
- Maintainable styling.
- Centralized design tokens.
- No unnecessary abstraction.
- No huge single component for the whole homepage.
- No repeated copy-pasted styles.
- No unnecessary dependencies.
- No broken imports.
- No unused experimental components.

## Performance

- Optimize images.
- Avoid unnecessary rerenders.
- Use CSS transitions where sufficient.
- Avoid excessive animation calculations.
- Avoid unnecessary WebGL.
- Avoid large dependencies for small interactions.
- Lazy-load heavy content where appropriate.
- Keep the initial page load manageable.

## Responsiveness

The site must work on:

- Large desktop.
- Normal desktop.
- Laptop.
- Tablet.
- Mobile.

Do not simply shrink the desktop layout.

Adapt:
- Navigation.
- Hero composition.
- Headline sizes.
- Image positioning.
- Card grids.
- Bento layout.
- Content spacing.
- Interactive elements.

Check for horizontal overflow and overlapping elements.

---

# 10. IMPLEMENTATION WORKFLOW

Follow the stages in order.

Do not skip the audit.

## PHASE 1 — RECONNAISSANCE

- [ ] Inspect the repository.
- [ ] Inspect package.json.
- [ ] Inspect current architecture.
- [ ] Inspect the current deployed website.
- [ ] Identify existing reusable components.
- [ ] Identify current assets.
- [ ] Identify existing animation infrastructure.
- [ ] Capture a baseline screenshot if possible.
- [ ] Classify current components as KEEP, IMPROVE, REPLACE or ADD.

Deliver a concise internal implementation plan.

Do not create a huge planning document.

## PHASE 2 — DESIGN PLAN

- [ ] Establish the NEXUS product direction.
- [ ] Confirm the page information architecture.
- [ ] Establish the design tokens.
- [ ] Establish typography.
- [ ] Plan the main hero composition.
- [ ] Plan section layouts.
- [ ] Identify required imagery.
- [ ] Select only necessary animations.
- [ ] Identify necessary dependencies.

If a major implementation decision is genuinely ambiguous, ask a focused clarification before making an irreversible decision.

Do not ask about details that can be inferred from the repository or this specification.

If Antigravity supports `/grill-me`, it may be used for unresolved requirements. Do not conduct an unnecessary extended interview.

## PHASE 3 — IMPLEMENTATION

Recommended implementation order:

1. Design tokens and global styles.
2. Navigation.
3. Hero section.
4. Genre discovery.
5. Featured games.
6. Cinematic game showcase.
7. Gaming culture and highlights.
8. Optional gear section.
9. Final CTA.
10. Footer.

After implementing the core visual structure, add interactions and animations.

Do not attempt to complete all animations before the base layouts are stable.

## PHASE 4 — VISUAL REFINEMENT

- [ ] Compare the website with selected visual references.
- [ ] Check spacing and alignment.
- [ ] Refine typography.
- [ ] Improve image composition.
- [ ] Refine colors and glow intensity.
- [ ] Check section transitions.
- [ ] Fix repetitive visual patterns.
- [ ] Check mobile visual quality.
- [ ] Refine animation timing.
- [ ] Remove visual clutter.

This phase is important.

Do not consider the task finished simply because all sections have been implemented.

## PHASE 5 — TESTING

- [ ] Run the existing build command.
- [ ] Resolve compilation errors.
- [ ] Check browser console errors.
- [ ] Check missing imports.
- [ ] Check broken assets.
- [ ] Test navigation.
- [ ] Test search and genre filters.
- [ ] Test all CTAs.
- [ ] Test hover states.
- [ ] Test mobile navigation.
- [ ] Test responsive breakpoints.
- [ ] Test reduced-motion behavior.
- [ ] Check for horizontal scrolling.
- [ ] Check performance of animation-heavy sections.

Use the project's existing testing setup. Do not introduce a new testing framework merely for this redesign.

## PHASE 6 — FINAL REVIEW

- [ ] Compare the redesigned website with the baseline.
- [ ] Confirm that the design follows the intended gaming discovery direction.
- [ ] Confirm that the site feels visually cohesive.
- [ ] Confirm animations are purposeful.
- [ ] Confirm all interactive controls work.
- [ ] Confirm no unnecessary product functionality was introduced.
- [ ] Confirm no fake statistics or claims were added.
- [ ] Confirm no unnecessary dependencies remain.
- [ ] Verify the final production build.

---

# 11. ACCEPTANCE CRITERIA

The implementation is complete only when the following requirements are satisfied.

## Product direction

- [ ] NEXUS communicates a clear gaming discovery identity.
- [ ] Gaming remains the central subject throughout.
- [ ] Community, events and gear are supporting content.
- [ ] The website does not pretend to be a fully functional marketplace or esports management application.

## Visual quality

- [ ] Hero creates a strong first impression.
- [ ] Typography has a clear hierarchy.
- [ ] Color usage is consistent.
- [ ] Neon effects are restrained.
- [ ] Gaming artwork is high quality.
- [ ] Layouts are not repetitive.
- [ ] Sections have sufficient breathing room.
- [ ] The overall website feels like one cohesive product.

## Interactions

- [ ] Animations are smooth and purposeful.
- [ ] Navigation works.
- [ ] Search works with the available data.
- [ ] Category filters work.
- [ ] All CTAs perform their advertised actions.
- [ ] Hover and focus states are consistent.
- [ ] Mobile interactions work.

## Technical quality

- [ ] Existing architecture is preserved.
- [ ] Production build succeeds.
- [ ] No critical console errors remain.
- [ ] Images load properly.
- [ ] Responsive layouts work.
- [ ] Accessibility considerations are addressed.
- [ ] No unnecessary dependencies or tools were introduced.

---

# 12. FINAL INSTRUCTIONS TO THE CODING AGENT

Follow these principles throughout the implementation.

### Principle 1 — Quality over quantity

Do not add sections or features just to make the website longer.

A smaller number of exceptional sections is better than many mediocre sections.

### Principle 2 — Design before effects

First establish excellent layouts, spacing, typography and imagery.

Only then introduce animations.

Animations cannot compensate for poor design.

### Principle 3 — Preserve what already works

Do not rewrite existing functionality without a good reason.

Reuse and improve suitable components.

### Principle 4 — Be selective with tools

Use skills, ReactBits components and external dependencies only when they produce a meaningful benefit.

Avoid unnecessary tool calls, excessive research and dependency bloat.

### Principle 5 — Functional, not decorative

Every control that looks interactive must do something useful.

### Principle 6 — Do not overengineer

This is a gaming website redesign, not an attempt to build a complete gaming platform.

Do not introduce authentication, payments, backend services or complex application architecture without a clear requirement.

### Principle 7 — Visual QA is mandatory

Inspect the actual rendered website after implementation.

Do not rely exclusively on reading your own code to decide that the design is good.

### Principle 8 — Own the visual execution

Use creative judgment for layout, composition, typography and animation timing.

Do not reproduce a reference website pixel by pixel.

The result should have its own recognizable NEXUS identity.

---

# 13. FINAL DELIVERY REPORT

After implementation, provide a concise report containing:

1. **Existing website audit:** What was retained, modified, replaced and added.
2. **Design improvements:** Main visual changes.
3. **New sections:** What was implemented.
4. **Animations:** Which components and techniques were used and where.
5. **Tools and skills:** Which skills and tools were actually used, with a brief reason.
6. **Dependencies:** What was added or retained.
7. **Functionality:** Which interactions work.
8. **Testing:** Build, console and responsive test results.
9. **Remaining issues:** Anything incomplete or requiring attention.

Do not report an item as completed unless it has actually been implemented and verified.

**Final success condition:**

NEXUS should feel like a premium, immersive gaming discovery universe with the visual refinement of a high-end digital product, the atmosphere of a futuristic gaming experience and the interaction quality of a professionally engineered modern website.