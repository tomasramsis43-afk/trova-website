# Trova org — website

Promotional website for Trova Hospital, Trova Training Center, Trova ERP, Trova Water and Trova IPTV.

Static site, no build step. To run locally:

```bash
npx serve .        # or: python3 -m http.server
```

Product pages (`hospital.html`, `training.html`, `erp.html`, `water.html`, `iptv.html`) are generated from `js/content.js` and `js/details.js`.
After changing product text, run `node tools/build-pages.mjs` and commit the result.

Tests: `npm test` (needs Playwright).

Contact details (WhatsApp number, email) live in `js/config.js`.
