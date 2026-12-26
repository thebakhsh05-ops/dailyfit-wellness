# DailyFit & Wellness

A React, Vite and Tailwind CSS wellness app with six standalone calculator routes, educational guides and informational pages.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Deploy to GitHub Pages

The `Deploy to GitHub Pages` workflow publishes the production build when changes are pushed to `main`. It uses the `/dailyfit-wellness/` project-site base path and copies the app shell to `404.html` so calculator routes continue to load on refresh. Enable GitHub Pages with the GitHub Actions source in repository settings before the first deployment.

## Routes

- `/calorie-calculator`
- `/macro-calculator`
- `/water-calculator`
- `/ideal-weight-calculator`
- `/bmi-calculator`
- `/sleep-calculator`
- `/about`, `/contact`, `/privacy`, `/disclaimer`

Calculator values are handled in the browser. Contact delivery and advertising are not configured in this starter project. Review the privacy and contact pages before launch, and connect a real inbox or contact service.

## Creator photo

Place Nabi Bakhsh Shahani's image at `public/nabi-bakhsh-shahani.jpg` to show it on the home and About pages. Until then, the profile displays an initials fallback.
