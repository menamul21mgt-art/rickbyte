# RICKBYTE demo storefront

A responsive static storefront starter for GitHub Pages.

## Run locally
Open `index.html` in a browser.

## Publish with GitHub Pages
1. Create a GitHub repository named `rickbyte-website`.
2. Upload `index.html`, `style.css`, and `script.js` to the repository root.
3. Open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Wait for GitHub to publish the site. The URL will appear in the Pages section.

## Important limitations
This is a frontend demo. Cart contents are saved in the browser using localStorage. The checkout form does not create a real order or collect/send personal information. There is no database, admin dashboard, login, courier connection, or payment integration. Before accepting real customers, connect a secure backend/database and a Bangladesh-supported payment gateway (for example, through the provider's official integration). Never put secret API keys in frontend files.
