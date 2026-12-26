# DailyFit & Wellness

A React, Vite and Tailwind CSS wellness app with six standalone calculator routes, educational guides and informational pages.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Deploy to Vercel

Import `thebakhsh05-ops/dailyfit-wellness` in Vercel. The project uses Vite's default build command (`npm run build`) and output directory (`dist`). `vercel.json` rewrites direct calculator routes to the SPA entry point. Connect the `main` branch for automatic deploys on future pushes.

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
