# Password Generator

Generate strong, random passwords entirely in your browser — nothing ever leaves your device.

[![Angular 20](https://img.shields.io/badge/Angular%2020-DD0031?style=flat-square&logo=angular&logoColor=white&labelColor=111)](https://angular.dev/) [![Modern Minimal design](https://img.shields.io/badge/Design%20Modern%20Minimal-6366f1?style=flat-square&labelColor=111)](https://github.com/parithosh-varma/password-generator) [![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white&labelColor=111)](https://www.netlify.com/) [![MIT](https://img.shields.io/badge/License%20MIT-3b82f6?style=flat-square&labelColor=111)](LICENSE)

<p align="center">
  <img src="https://avatars.githubusercontent.com/u/277201506?v=4&size=64" width="80" style="border-radius: 50%;" alt="Password Generator logo" />
</p>

🌐 **Live:** https://pw-gen-4851.netlify.app
📂 **Source:** https://github.com/parithosh-varma/password-generator

> This is the live demo of the tool: https://pw-gen-4851.netlify.app

## Core Features

- **Truly random** — uses the Web Crypto API (`crypto.getRandomValues`), not `Math.random()`
- **Length control** — 4 to 64 characters via slider
- **Character sets** — toggle uppercase, lowercase, digits and symbols independently
- **Strength meter** — 0–4 rating based on length and character variety
- **Copy to clipboard** — one click and it's ready to paste
- **Zero network** — generation happens 100% locally, no data sent anywhere
- **Light/dark mode** — theme toggle with persistence

## Tech Stack

- **Frontend:** Angular 20 (standalone components)
- **Styling:** Custom CSS with Modern Minimal design tokens
- **RNG:** Web Crypto API (cryptographically secure)
- **Hosting:** Netlify (SPA with `_redirects` fallback)
- **Monetization:** Google AdSense

## Getting Started

Prerequisites: Node.js 20+, npm.

```bash
git clone https://github.com/parithosh-varma/password-generator.git
cd password-generator
npm install
npm start          # dev server on http://localhost:4200
npm run build      # production build -> dist/password-generator/browser
```

## Project Architecture

```
src/
├── app/
│   ├── ad-slot.ts         # Reusable AdSense slot component
│   ├── ads-config.ts      # AD_CLIENT_ID wiring
│   ├── app.ts             # Shell: header, theme toggle, GitHub nav, footer
│   ├── app.html / app.css # Shell template + Modern Minimal styles
│   └── pages/
│       └── home.*         # The password generator UI
├── environments/          # adClient per environment
├── index.html             # AdSense + Google CMP consent scripts
└── main.ts
public/
├── ads.txt                # AdSense verification file
├── _redirects             # SPA fallback for Netlify
└── logo.png
```

## Contributing

Open an [issue](https://github.com/parithosh-varma/password-generator/issues) for bugs or feature requests, or submit a pull request.

## License

[MIT](LICENSE)