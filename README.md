# Academic Reference

A Persian-first postgraduate software-engineering reference site with 42 questions, 6 sessions, and 4 courses.

## Home experience

The landing page keeps all four course tabs visible. Desktop and tablet use one row; phones use a compact two-column grid.

Only one 3D hardback book is shown at a time. Selecting a course raises its book from below while turning it from the spine to the front cover. The entrance combines a spring-settled lift, a soft blur-to-sharp reveal, a course-colored luminous halo, subtle orbiting light and a one-time cover shimmer. Selecting another course repeats the transition for the new book.

The shelf arrows, shelf base and rail, detached back panel, and the on-cover “open” prompt have been removed. The book retains its front cover, spine, page block, and top/bottom edges for a joined hardback appearance.

The existing full-screen course detail sheet and its cover-origin opening animation are preserved unchanged. It shows the course description, session count, question count, and a card for every session. Each session card opens its question list, and each question card opens the dedicated answer page.

## Navigation

1. `/` — four-course bookshelf.
2. `/course/:courseId` — the course's session menu.
3. `/topic/:topicId` — question cards for one session.
4. `/question/:id` — full answer, analysis method, and references.

## Course and session counts

| Course | Sessions | Questions |
|---|---:|---:|
| Cyber-Physical Systems | 1 | 7 |
| Research Methods | 1 | 1 |
| Big Data | 2 | 9 |
| Social Networks | 2 | 25 |
| **Total** | **6** | **42** |

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

See `README_FA.md` for the Persian guide, sources, and the complete academic content structure.


### Final visual identity and study mode

- The supplied reference image defines the palette: Night Bordeaux, Coffee Bean, Rosy Granite, Alabaster Grey and Mauve Shadow
- The four course tabs remain in one desktop-style row at every viewport; long mobile labels wrap to two lines without moving a course to a second row
- Decorative connector dots on the cover and spine have been removed while the hardback structure remains intact
- A mirror-like reflection sweeps across the book cover automatically at regular intervals and continues on the cover in the course detail view
- Session and answer routes also receive a recurring reflected-light treatment, glass hero panels and course-aware backgrounds
- Each course has its own palette arrangement and background treatment, carried through to its session and answer routes
- Dark study mode uses deeper Coffee Bean and Mauve Shadow surfaces with Alabaster text while retaining each course's accent identity
- Session, question, answer and reference surfaces use translucent glass layers, fine borders and coordinated shadows
- Repeating motion effects respect the operating system's reduced-motion preference


### Default theme behavior

- Night mode is selected by default on the first launch of this revision
- The user's later theme choice is persisted in browser storage
- The theme is applied before the app loads to avoid a brief white flash
- Day mode uses a muted Rosy Granite and Mauve Shadow palette with Coffee Bean text and Alabaster accents instead of plain white surfaces
- Glass cards and reading surfaces retain the same coordinated palette in day mode

### Night mode default in this revision

- On the first launch of this revision, night mode is applied once even if the previous revision had saved day mode.
- After that first launch, the user's manual choice between night and day is persisted across visits.


### Question-page motion and premium controls

- Session pages reveal with a circular expansion originating from the selected session card
- Individual answer pages use the same circular reveal from the selected question card
- Question cards enter alternately from the right and left as they scroll into view
- Scroll reveals respect the operating system's reduced-motion preference
- Back-to-question-list and print/PDF actions use course-aware glass styling
- Session-page actions and the floating back-to-top control have been refined

### Course selector, pointer and book typography refinements
- Removed the two session-hero actions for a cleaner page
- The custom pointer initializes at the actual pointer location and no longer flies in from an old position
- The pointer ring stays centered as it expands on hover
- Hover no longer moves the book hit target beneath the pointer
- Spine, cover and selected-course titles now use consistent Vazirmatn typography

### Final book interaction and dark-theme refinements
- The back-to-top control is circular and no longer displays the word “بالا”
- The 3D book enlarges smoothly on desktop hover without changing the button hit area
- The custom cursor and its tracking code are removed; the native system pointer is restored
- Dark mode is applied as the default on the first load after this update; subsequent manual theme choices remain persistent

### STUDY portal clarity on tablet and mobile
- Fixed the legacy responsive rule that reduced the session hero graphic to 30% opacity below 850px
- Restored full opacity and normal in-flow positioning for the STUDY portal on tablet and mobile
- Disabled the small-screen backdrop blur on the portal to prevent a hazy overlay while preserving its glow and orbit effects

### Unified circular reveal for sessions across all courses
- Session links in the home-page book detail sheet now pass their click origin to the session route
- Opening sessions in CPS, Research Methods, Big Data, and Social Networks from the home page uses the same origin-aware circular reveal
- The existing transition from each standalone course page remains intact and consistent
