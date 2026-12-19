# Rakwana Wild — Nature & Wildlife Tours Website

A static website (HTML, CSS, JavaScript). There's no build step, so it runs on GitHub Pages as it is.

## Pages
- `index.html` — Home
- `experiences.html` — Filterable experiences (category, difficulty, month, wildlife focus, day/night, family)
- `destinations.html` — Rakwana zones, interactive map (Leaflet), all-island destinations
- `calendar.html` — "Sri Lanka has no off-season" wildlife calendar + seasonal collections
- `team.html` — Naturalists: Uvin Pitigala, Janith Madushan, Waruni Thisera, Ayumi Wikramasinghe
- `plan.html` — Practical info & FAQ
- `contact.html` — Enquiry form

## Editing content
Almost all content lives in **`js/data.js`**: business details, activities, team, calendar, destinations, map pins and site notices.
Anything shown as `[ ... ]` (highlighted on the site) is a placeholder to fill in.

- **Business name:** change `SITE.name` (currently a working name).
- **Hero photo:** add `images/hero.jpg`.
- **Team photos:** put images in `images/` and set `photo: "images/uvin.jpg"` etc.
- **Park/weather notice:** add an entry to `NOTICES`.
- **Enquiry form:** opens the visitor's email app once `SITE.email` is set. Connect Formspree or a backend later.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.

## Publish on GitHub Pages
Repository → Settings → Pages → Source: *Deploy from a branch* → `main` / root.

`MASTER_PROMPT.md` has the full brief for future features (trip builder, species guide, blog, multilingual, payments).
