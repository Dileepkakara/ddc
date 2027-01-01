# DOUBLE DIGIT

Static, responsive website for DOUBLE DIGIT. No build step is required.

## Project structure

- `index.html` is the GitHub Pages entry point.
- `assets/css/style.css` contains styling and responsive layouts.
- `assets/js/script.js` contains navigation, theme, content, and animation behavior.
- `assets/images/` contains the original logo files and image placeholders.
- `assets/fonts/` and `assets/icons/` are available for local assets.

## Preview locally

From the project root, start a static HTTP server:

```powershell
py -m http.server 8000
```

Then open <http://localhost:8000/>. If the Python launcher is unavailable, use any static file server; no project dependencies need to be installed.

The Manrope font is loaded from Google Fonts when online. System fonts are used as a fallback.

## Deploy with GitHub Pages

1. Push the project files to the repository's `main` branch.
2. In GitHub, open **Settings > Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose branch **main** and folder **/(root)**, then save.

GitHub Pages serves `index.html` directly from the repository root. Asset URLs are relative (for example, `assets/css/style.css`), so they also work at the project URL `https://dileepkakara.github.io/ddc/`. No workflow, package installation, or build command is required.

## Themes

The site supports light and dark themes. The selected theme is saved in `localStorage`; first-time visitors use their system color preference.

## Business enquiries

The homepage enquiry form validates its fields and prepares a draft addressed to `contact@doibledigit.in` in the visitor's email application. There is no backend or delivery confirmation; visitors must review and send the draft themselves. To submit enquiries directly from the site, configure a real form or email service before deployment.
