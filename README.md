# Student Academic Dashboard

A multi-page website that gives a student one place to see grades, courses,
class times and deadlines. It is plain HTML, CSS and JavaScript: no build
step and no libraries.

## Pages
- **Overview** - next three deadlines, GPA by term (SVG chart), attendance bars, key stats.
- **Courses** - a card per course with grade, instructor, credits and weekly class times.
- **Grades** - score table and a what-if selector that recalculates the term GPA.
- **Schedule** - Monday to Friday view of classes, labs and tutorials.
- **Tasks** - checklist with progress bar, All/Open/Done filter and an add-task form.

## Files
- `index.html` - page shell: sidebar menu, content area, links to CSS and JS.
- `css/style.css` - all styling: colour variables, light/dark mode, layout, responsive rules (bottom tab bar on phones).
- `js/menu.js` - menu logic: highlights the active menu link and re-renders when the URL hash changes.
- `js/app.js` - sample data (courses, terms, tasks), the template for each page, GPA calculation, chart drawing and task interactions.

## How it works
Navigation uses URL hashes (`#overview`, `#courses`, `#grades`, `#schedule`,
`#tasks`). `menu.js` listens for hash changes and calls `render()` in
`app.js`, which fills the content area with the matching page.

## Running it
Unzip and open `index.html` in a browser. The Bricolage Grotesque font loads
from Google Fonts; offline, a system font is used instead.

## Customising
- Edit the `courses`, `terms` and `tasks` arrays at the top of `js/app.js`.
- Change colours in the `:root` variables at the top of `css/style.css`.
- Add a page: add a link in the `<nav>` of `index.html` and a function with the same name in the `pages` object in `js/app.js`.
- Note: tasks you add or tick off are kept in memory only and reset on reload.

## Package contents
- `index.html` - complete working page with the CSS and JavaScript built in. Open this one.
- `css/style.css` - the same styles as separate file, for editing.
- `js/menu.js` - the same menu code as separate file.
- `js/app.js` - the same app code as separate file.
