# Siham Desta — Personal Portfolio

A responsive, single-page personal portfolio for **Siham Desta**, Junior Software Developer and
Software Engineering student. The visual direction (colors, typography, glass cards, gradients,
layout and animations) follows the reference portfolio it was modeled on, built here with plain
HTML, CSS and JavaScript — no frameworks, no build step, no dependencies.

## Running the website locally

1. Open the folder in your file manager.
2. Double-click `index.html` — it opens and works directly in any modern browser.

Optional, with a local server (recommended while editing):

```powershell
# From this folder, run one of:
python -m http.server 8080
# or, if Node.js is installed:
npx serve .
```

Then visit `http://localhost:8080`.

To publish: drag this folder into <https://app.netlify.com/drop>, or commit it to GitHub and
deploy with GitHub Pages / Netlify / Vercel. No configuration is required.

## File structure

```
index.html                 All sections: hero, about, skills, projects, education,
                           services, contact, footer
css/style.css              Design system, layout, animations, responsive rules
js/main.js                 CONFIG, PROJECTS data, rendering and all behavior
assets/img/avatar.svg      Hero avatar placeholder (replace with your photo)
assets/img/project-*.svg   Project card cover placeholders
assets/cv/...pdf           Placeholder CV behind the "Download CV" button
```

## Where to edit your content

| What                          | Where                                                        |
| ----------------------------- | ------------------------------------------------------------ |
| Email, GitHub / LinkedIn URLs | `js/main.js` → `CONFIG`                                      |
| Projects (title, description, tech, image, GitHub repo, live demo) | `js/main.js` → `PROJECTS` |
| Hero, About, Skills, Education, Experience, Services text | `index.html`, section by section              |
| Skill names / levels          | `index.html` (skills section) and `data-level` values        |
| Colors / fonts                | `css/style.css` → `:root` tokens                            |
| Your photo                    | Replace `assets/img/avatar.svg` (keep the filename, or update the path in `index.html`) |
| Project screenshots           | Replace `assets/img/project-1.svg` … `project-6.svg`, or set each project's `image` path |
| CV file                        | Replace `assets/cv/Siham_Desta_CV.pdf`                        |

### Marked placeholders

Items wrapped in dashed borders or `[brackets]` are editable placeholders, including your
university name, city, previous education, and any internship/role entries. The project cards
are templates: fill in real details in `PROJECTS`, and note that the GitHub-repo and live-demo
buttons only appear once you provide real URLs — the site never ships fake links.

## Built-in functionality

- Responsive navigation with an active-link indicator and a right-side mobile drawer.
- Smooth scrolling and a scroll-progress bar.
- Dark mode by default with a persisted light-mode toggle.
- Animated particle background, scroll-reveal animations, animated skill bars and stat counters.
- Project category filter (All / Frontend / Backend).
- Contact form with client-side validation that opens the visitor's email app with a
  pre-filled message addressed to `siham1433.2401@gmail.com`.
- Clickable `mailto:` email links in the About, Contact and Footer sections.
