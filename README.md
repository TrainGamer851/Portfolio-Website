# Glen Adrian Bautista — Personal Portfolio

Personal portfolio based on the [ACM UCR portfolio template](https://github.com/acm-ucr/portfolio-template).

## Local development

Install Node.js and run:

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Edit the content

- `src/data/portfolio.ts`: profile, skills, projects, experience, education, and social links.
- `src/components/`: section layouts.
- `src/app/globals.css`: cyber theme palettes, typography, and responsive styles.
- `src/components/ThemePicker.tsx`: color theme selection and persistence.
- `src/components/BinaryRain.tsx`: reduced-motion-aware binary background.
- `src/components/home/profile.png`: portrait from the original Personal-Website.

Add verified repository/demo links to projects as they become available. The site does not currently include a downloadable resume or project photographs.

## Build

```bash
npm run format
npm run eslint
npm run build
```

The static export is generated in `out/`. The existing GitHub Actions workflow publishes from the `main` branch. Test your changes on `dev` and merge into `main` when ready.
