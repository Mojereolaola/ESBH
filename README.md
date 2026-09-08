# EOLA STARR BEAUTY HOME (ESBH) Web App
A React + Vite web app for **EOLA STARR BEAUTY HOME**, a beauty and grooming business. 
It lets clients sign in, browse products and services, book appointments, and manage a simple shopping cart.

# Features
**Authentication** — email/password sign-up and login via Firebase Authentication
**Product catalog** — lip products, wigs, and other beauty items with pricing
**Service listing** — makeup, lashes, nails, barbing, braiding, wig installation, facials, massage, and pedicure
**Booking form** — book an appointment for a chosen service, date, and time
**Cart** — add/remove products, view items under "Orders"
**Profile** — view and edit basic user info (name, email, role)

## Tech Stack
- [React 19](https://react.dev/)
- [Vite](https://vitejs.dev/) — dev server and build tool
- [React Router 7](https://reactrouter.com/) — client-side routing
- [Firebase Authentication](https://firebase.google.com/docs/auth) — user sign-up/login
- ESLint — linting

# Project Structure
```
ESBH/
├── esbh-webapp/              # the actual application (run commands from here)
│   ├── public/
│   │   └── images/           # product photos used in the catalog
│   ├── src/
│   │   ├── assets/
│   │   ├── pages/
│   │   │   ├── Login.jsx     # sign in / sign up screen
│   │   │   ├── Dashboard.jsx # main app: home, products, services, booking, orders, profile
│   │   │   ├── Home.jsx
│   │   │   └── About.jsx
│   │   ├── App.jsx           # route definitions
│   │   ├── firebase.js       # Firebase config & auth instance
│   │   ├── main.jsx          # app entry point
│   │   └── index.css / App.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── package.json
```
# Getting Started
## Prerequisites
- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (comes with Node.js)

## Installation
```bash
cd ESBH/esbh-webapp
npm install
```
## Run the dev server
```bash
npm run dev
```
This starts Vite's dev server (by default at `http://localhost:5173`) with hot module reloading.

## Build for production
```bash
npm run build
```
Output goes to `esbh-webapp/dist/`.

## Preview the production build
```bash
npm run preview
```
## Lint
```bash
npm run lint
```

# Firebase Setup
Authentication is powered by Firebase. The app currently points to a project called `esbh-webapp`, 
configured in `src/firebase.js`. Firebase web config values (API key, auth domain, etc.) 
are meant to be public identifiers rather than secrets, but if you fork this project you should:
1. Create your own project in the [Firebase Console](https://console.firebase.google.com/).
2. Enable **Email/Password** sign-in under Authentication.
3. Replace the `firebaseConfig` object in `src/firebase.js` with your own project's values.
4. Consider moving these values into environment variables (e.g. a `.env` file read via `import.meta.env`) instead of hardcoding them, and add `.env` to `.gitignore`.

# Routes
| Path         | Page       | Description                          |
|--------------|-----------|---------------------------------------|
| `/`          | Login     | Sign in or create an account          |
| `/dashboard` | Dashboard | Main app (products, services, booking, orders, profile) |
 
# Known Limitations / Roadmap
- Cart and bookings are stored only in local component state — they reset on page refresh and aren't saved to a database.
- Product/service data is hardcoded in `Dashboard.jsx` rather than loaded from a backend or CMS.
- No payment integration yet.
- `Home.jsx` and `About.jsx` exist as standalone components but aren't currently wired into the router.
- No automated tests yet.

Author
Mojereola Ojogbede-Adeniyi | Tech & Creative Enthusiast
