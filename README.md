# Pavan HA — Personal Developer Portfolio

Modern, high-contrast **Red, White, Blue & Black** personal developer portfolio built with **React**, **Vite**, and **Tailwind CSS v4**.

Live URL: https://pavanitsme.github.io/pavan-ha-portfolio/

## Run Locally

> Requires Node.js (v18+ recommended) and npm.

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Connect Contact Form to Excel / Google Sheets

To store visitor details (`Timestamp`, `Name`, `Email`, `Message`) automatically in a spreadsheet (downloadable/syncable as Excel `.xlsx`):

1. Create a new sheet at [sheets.new](https://sheets.new) with Row 1 headers: `Timestamp`, `Name`, `Email`, `Message`.
2. Go to **Extensions → Apps Script** and paste the code from `excel-integration/google-apps-script.js`.
3. Click **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`) and copy the Web App URL.
4. Set `EXCEL_WEBHOOK_URL` in `src/data/portfolioData.js` (or set `VITE_EXCEL_WEBHOOK_URL` in `.env`), then rebuild and deploy.

Until a webhook URL is connected, the Contact form validates inputs and lets visitors export an Excel-ready `.csv` row or dispatch via email.

## Project Structure

- `src/data/portfolioData.js` — Centralized portfolio content, education history, skills, social links, and `EXCEL_WEBHOOK_URL`
- `src/assets/` — Project showcase visuals (`project-fyre.jpg`, `project-brain-tumor.jpg`)
- `src/components/` — Modular sections (`Navbar`, `Hero`, `About`, `Education`, `Skills`, `Projects`, `ProjectModal`, `Journey`, `Socials`, `Contact`, `Footer`)
- `src/hooks/useReveal.js` — IntersectionObserver scroll-reveal hook with `prefers-reduced-motion` support
- `excel-integration/google-apps-script.js` — Ready-to-deploy spreadsheet webhook script
