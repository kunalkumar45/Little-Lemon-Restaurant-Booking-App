# Little Lemon – Table Booking App

A responsive React table-reservation app created for the Coursera Front-End Developer capstone peer-graded assignment.

## Features

- Restaurant landing page with menu highlights and booking section.
- Reservation form with name, email, phone, date, time, guest count, occasion and special requests.
- Date-dependent available time slots using the `fetchAPI` helper pattern.
- Client-side validation with clear field-level error messages.
- Accessible form labels, error descriptions, status announcements, a skip link, visible keyboard focus and keyboard-friendly native controls.
- Responsive layouts for desktop, tablet and mobile, with additional narrow-screen and tablet refinements.
- SEO description, author and robots metadata plus Open Graph and Twitter sharing metadata.
- Unit tests with Vitest and React Testing Library.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Run tests

```bash
npm run test:run
```

## Create production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  api/                 Booking API helpers
  components/          Header, Footer and BookingForm
  tests/               Component and helper unit tests
  utils/               Date helpers
  App.jsx              Main page and time reducer
  main.jsx             React entry point
  styles.css           Responsive styles
```

## Metadata note

Open Graph and Twitter title/description metadata are included in `index.html`. After deploying, add the real public website URL (`og:url`) and a publicly accessible social preview image (`og:image`) if your deployment provides those assets. Do not leave placeholder URLs in production metadata.

## Booking API note

The course exercise commonly provides `fetchAPI(date)` and `submitAPI(formData)` helpers. This repository includes local implementations in `src/api/bookingApi.js` so the project runs independently. If your course starter repository provides its own API helpers, replace these two local functions with the course-provided implementations and retain the form/reducer integration.

## GitHub submission

Create a new public GitHub repository, then run:

```bash
git init
git add .
git commit -m "Build Little Lemon table booking app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/little-lemon-booking.git
git push -u origin main
```

Replace the remote URL with your own repository URL before pushing.

## Notes for peer reviewers

This is a front-end demonstration. Booking requests are validated in the browser and are not persisted to a restaurant backend or sent to a real reservation system.
