<p align="center">
  <img src="public/res/logo/logo_agreg-v2.png" alt="AGReg logo" width="180">
</p>

<h1 align="center">AGReg — Personal Portfolio</h1>

Personal website showcasing projects, experience, and technologies. The interface is built with vanilla HTML, CSS, and JavaScript; project, skills, and contact content is loaded from JSON files.

## Website

[www.agreg.es](https://www.agreg.es/)

## Features

- Bilingual interface in Spanish and English.
- Light and dark themes.
- Profile, projects, skills, and contact sections.
- Filterable project catalog and a separate section for previous projects.
- Lightweight Node.js HTTP server for serving static assets and the legacy projects page.

## Tech stack

- **Frontend:** HTML, CSS, and JavaScript.
- **Server:** Node.js with the built-in `http`, `fs`, and `path` modules.
- **Dependencies:** Express and `serve` are listed in `package.json`.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm start
```

The server listens on port `3000` by default. To use a different port, set the `PORT` environment variable. Then open `http://localhost:3000`.

The `/legacy/` route serves the previous version of the portfolio.

## Project structure

```text
public/
  css/       Stylesheets
  data/      JSON content for projects, skills, and contact details
  js/        Interface logic, themes, and internationalization
  res/       Images, icons, and fonts
  legacy/    Previous portfolio
index.js    HTTP server
```
