# Biprajit Paul — Engineering Portfolio

A premium, responsive, static personal portfolio for a Mechanical Engineer
(M.Tech, Thermal Science & Engineering, NIT Agartala). Pure HTML + CSS + vanilla JS.
No build step, no backend, no paid services. Deploys free on Netlify or GitHub Pages.

## What's inside

    biprajit-paul-portfolio/
      index.html                  Home / About / Projects / Experience / Skills / Education / Contact
      styles.css                  Design system + light/dark themes + responsive layout
      script.js                   Theme toggle, copy-email, nav, scroll-spy, lightbox, image fallbacks
      README.md                   This file
      projects/
        rcci.html                 RCCI engine CFD case study (ongoing)
        channel-flow.html         Channel flow & conjugate heat transfer case study
        edm-pmedm.html            EDM/PMEDM thermal FEA case study
        nozzle.html               Supplementary C-D nozzle coursework
      assets/
        images/                   Project figures, profile photo, social cover
        icons/                    Favicons
        docs/resume.pdf           Downloadable resume

## Preview on your computer

- Easiest: double-click index.html (opens in your browser).
- Better: install VS Code + the free "Live Server" extension, right-click
  index.html and choose "Open with Live Server".
- After replacing any file, hard-refresh the browser with Ctrl+F5 so cached
  CSS/JS is reloaded.

## Light / dark theme (how it works)

- Default = AUTO: the site follows your operating system's light/dark setting.
- The square button in the header cycles Auto -> Light -> Dark -> Auto.
  The icon shows the current mode (monitor = auto, sun = light, moon = dark).
- Your choice is saved in the browser (localStorage key "bp-theme") and is
  remembered on every page and every visit.
- To return to Auto, click until the monitor icon shows (or clear site data).
- Implementation: CSS light-dark() tokens + html[data-theme]; a tiny inline
  script in each page head applies the saved theme before first paint (no flash).
  Older browsers without light-dark() simply stay on the light theme.

## Email button: why it may "do nothing" on your laptop

The button uses a standard mailto: link. It asks the OPERATING SYSTEM to open
the default mail app. The website cannot force Outlook to open. If Windows has
no default email app registered, Chrome silently does nothing. Fix on Windows:

1. Windows Settings -> Apps -> Default apps -> Email -> choose Outlook (or Mail).
2. Chrome -> Settings -> Privacy and security -> Site settings ->
   Additional permissions -> Protocol handlers -> allow sites to ask to
   handle protocols.
3. Using Outlook on the WEB? Open outlook.office.com, and when Chrome asks
   "Open email links?", allow it. (Outlook Web settings -> Mail -> Customize
   actions also has a default email handler option.)

On phones, mailto: reliably opens Gmail / the default mail app, so the published
site works for mobile visitors. As a guaranteed fallback the Contact section now
includes a "Copy email" button (copies biprajitpaul5555@gmail.com to the
clipboard and shows "Copied!"), plus the full address is always visible.

## Resume and photo

- Replace assets/docs/resume.pdf with your official PDF (keep the same filename).
  Every "Download Resume" button points to it.
- Replace assets/images/profile-photo.jpg with a real portrait (same filename).

## Project images

All figures live in assets/images/ using the exact filenames referenced by the
HTML. If a file is missing, the page shows a designed "Project image coming
soon" placeholder instead of a broken icon. To use your own exports, drop the
PNG/JPG into assets/images/ with the exact name from the manifest below.

## Publish FREE on Netlify (drag and drop)

1. Sign in at app.netlify.com.
2. Add new site -> Deploy manually.
3. Drag the WHOLE biprajit-paul-portfolio folder onto the upload box.
4. You get a live URL like https://your-name.netlify.app.
5. Rename it: Site settings -> Change site name.
6. Update later by dragging the folder again (or connect a GitHub repo).

## Publish FREE on GitHub Pages (no Git commands)

1. github.com -> New repository -> name it e.g. "portfolio" -> Public -> Create.
2. Click "uploading an existing file" and drag ALL files/folders in. Commit.
3. Repo -> Settings -> Pages -> Build and deployment -> Deploy from a branch.
4. Branch: main, folder: / (root) -> Save.
5. After ~1 minute the site is live at https://USERNAME.github.io/portfolio/.
6. Update by re-uploading changed files through the web UI and committing.

## After deploying (optional polish)

- Social preview: in each HTML head, change og:image to the ABSOLUTE URL, e.g.
  https://your-name.netlify.app/assets/images/og-cover.png
- Fonts load from Google Fonts with full system fallbacks, so the site still
  looks correct offline.

## Image manifest (assets/images/)

    profile-photo.jpg                 Your portrait (replace placeholder)
    rcci-engine-geometry.png          RCCI report Fig 4.2
    rcci-sector-mesh.png              RCCI report Fig 4.3
    rcci-pressure-validation.png      RCCI report Fig 5.1
    rcci-pprr.png                     RCCI report Fig 5.4
    rcci-temperature-contour.png      RCCI report Fig 5.5
    rcci-equivalence-ratio.png        RCCI report Fig 5.6
    rcci-ch2o-contour.png             RCCI report Fig 5.7
    rcci-oh-contour.png               RCCI report Fig 5.8
    channel-geometries.png            Channel report Figs 2-5 (2x2 sheet)
    channel-meshes.png                Channel report Figs 7-10 (2x2 sheet)
    channel-velocity-contours.png     Channel report Figs 24,26,28,30 (2x2)
    channel-pressure-contours.png     Channel report Figs 33-36 (2x2)
    channel-temperature-contours.png  Channel report Figs 39,41,43,45 (2x2)
    channel-residual-convergence.png  Channel report Fig 12
    edm-model-geometry.png            EDM thesis Fig 3.1
    edm-mesh.png                      EDM thesis Fig 3.2
    edm-gaussian-heatflux.png         EDM thesis Fig 4.7
    edm-temperature-contours.png      EDM thesis Figs 4.1-4.4 (2x2)
    edm-mrr-comparison.png            EDM thesis Figs 4.15-4.16 (side by side)
    nozzle-geometry.png               Nozzle report Fig 1
    nozzle-dimensions.png             Nozzle report Fig 3
    nozzle-mesh.png                   Nozzle report Fig 4
    nozzle-pressure-contour.png       Nozzle report Fig 6
    nozzle-velocity-contour.png       OPTIONAL - add only after re-verifying
                                      peak velocity / Mach (Nozzle Fig 7)
    og-cover.png                      Social-share card

## Editing text and colours

- Open any .html in a text editor, search for the words, edit between tags, save,
  then Ctrl+F5 in the browser.
- All colours/spacing live in the :root{ ... } block at the top of styles.css.
  Each token has a light value and a light-dark(light, dark) pair.

## Accuracy notes (keep these honest)

- RCCI: only the baseline (Case 5) is validated; the other 8 cases are ongoing.
- EDM/PMEDM: the +30-60% MRR is a SIMULATION prediction, not experimental.
- Nozzle: peak velocity / Mach are intentionally NOT quoted (inconsistent in the
  source report); add them only after independent re-verification.
- Python is described only as an AI-assisted scripting aid, not a standalone skill.
- The seed-sowing minor project is intentionally omitted from this thermal/CAE portfolio.

## Troubleshooting

- Content touching screen edges on tablet? Make sure you replaced styles.css with
  the updated version (the old one zeroed the side padding in a media query).
- Theme not changing? Hard-refresh (Ctrl+F5); check the console for errors.
- Email button silent? See the mailto section above; use "Copy email".
- Images missing? Filenames are case-sensitive; match the manifest exactly.