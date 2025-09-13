# Mindful Campus

Modern web app to support student mental health on campus. It includes anonymous onboarding, screening tools, counselor booking, a peer-support forum (mocked), and an admin analytics dashboard (mocked). Frontend is built with React 18 + Vite + Tailwind; a lightweight Express API powers demo endpoints.

## 🚀 What’s built so far

- **Anonymous Registration** (`/anonymous-registration`)
  - Privacy-first copy, two-step flow with success state
  - Stores a mock anonymous ID in-memory; navigates to student dashboard
  - Inputs: display name, institution, age group, gender, year of study, preferred language
  - Validations: presence checks; display name length; required policy checkboxes (terms + privacy)
  - Persistence: saves `mindfulCampusUser` and `currentLanguage` to `localStorage`
  - Components: `PrivacyAssurance`, `RegistrationForm`, `AnonymousIdDisplay`

- **Student Dashboard** (`/student-dashboard`)
  - Welcome header, quick actions (AI companion placeholder, crisis support overlay)
  - Upcoming appointments (mock), privacy reminder, curated wellness resources
  - Crisis overlay lists call-to-action emergency contacts with a dial action
  - Components: `WelcomeHeader`, `QuickActionCards`, `UpcomingAppointments`, `PrivacyReminder`, `WellnessResources`, `AICompanionButton`

- **Psychological Screening** (`/psychological-screening`)
  - Tool selector (PHQ‑9, GAD‑7) with culturally contextualized questions
  - Walkthrough flow: introduction → screening → results; local scoring logic
  - Maintains per-question state; auto-advances after selection; computes total score on completion
  - Components: `ScreeningSelector`, `ScreeningIntroduction`, `ScreeningQuestion`, `ScreeningResults`
  - SEO: uses `react-helmet` for page title and meta description

- **Counselor Booking** (`/counselor-booking`)
  - Browse and filter counselors; pick date; pick slot; confirm booking
  - Reads counselors and available slots from the API; creates a booking via API
  - Filters: language, specialization, appointment type, availability
  - Steps: browse (filter + list) → calendar (date + slot) → confirm → success
  - Data flow:
    - GET `/api/counselors` to list counselors
    - GET `/api/counselors/:id/slots?date=YYYY-MM-DD` for generated slot options
    - POST `/api/bookings` with `{ userId, counselorId, date, slotId }`
  - Components: `BookingFilters`, `CounselorCard`, `AppointmentCalendar`, `BookingConfirmation`, `EmergencySupport`

- **Peer Support Forum** (`/peer-support-forum`)
  - Mocked threads, filtering, search, create-post modal and simple interactions
  - Interactions: upvote toggle, report stub, create post (prepends thread to list)
  - Components: `ForumHeader`, `ThreadList`, `CreatePostModal`, `ForumStats`

- **Admin Analytics Dashboard** (`/admin-analytics-dashboard` and `/`)
  - Mocked KPIs, trend charts, campus heatmap placeholder, intervention suggestions
  - Report export stub and filter panel
  - Tabs: Overview, Trends, Campus Map, Interventions, Reports
  - Components: `MetricsCard`, `TrendChart`, `CampusHeatmap`, `FilterPanel`, `InterventionRecommendations`, `ExportReports`

- **API Docs**
  - Swagger UI available at `/api/docs`

## 🧱 Architecture

- **Frontend**: React 18, React Router v6, TailwindCSS (+ typography/forms/animate), Lucide icons
  - Dev server: `vite` at `http://localhost:4028`
  - API calls use relative paths like `/api/...` via Vite proxy
- **Backend**: Express with Helmet, CORS, Compression, Pino HTTP logging, Rate limiting, Zod validation, Swagger
  - Dev server: `node server/index.js` at `http://localhost:4000`
  - In-memory data (no database) for demo: counselors, bookings, users

Vite dev server proxies `^/api` to the Express server, so the frontend can call `/api/...` during development without CORS headaches.

## 🧭 Routes & navigation

- `/` → Admin Analytics Dashboard (default landing)
- `/anonymous-registration` → Anonymous onboarding flow
- `/student-dashboard` → Student home with quick actions and resources
- `/psychological-screening` → Screening tool selector and assessments
- `/counselor-booking` → Browse counselors, pick slot, confirm booking
- `/peer-support-forum` → Mock community forum experience
- `*` → `NotFound`

## 📡 API Endpoints (demo)

- `POST /api/auth/anonymous`
  - Creates an in-memory anonymous user `{ id, displayName }`

- `GET /api/counselors`
  - Optional query: `q`, `page`, `pageSize`
  - Returns `{ items, total, page, pageSize }`

- `GET /api/counselors/:id/slots?date=YYYY-MM-DD`
  - Returns a generated list of slots for the date

- `POST /api/bookings`
  - Body: `{ userId, counselorId, date: 'YYYY-MM-DD', slotId }`
  - Validated via Zod; on success returns `{ id, ... }`

- `GET /api/users/:userId/bookings`
  - Returns bookings for a user

- `GET /api/docs`
  - Swagger UI (minimal spec)

Note: all API data is ephemeral and resets on server restart.

## 💾 Data & persistence (demo)

- Frontend
  - Registration saves `mindfulCampusUser` (JSON) and `currentLanguage` to `localStorage`.
  - Booking currently reads `sessionStorage.anon_user` to populate `userId` for POST `/api/bookings`.
    - Because the registration flow writes to `localStorage` (not `sessionStorage`), bookings will fail validation unless you create/set an anonymous user in `sessionStorage` or adapt the code.

- Backend
  - Keeps all data in memory: `state.users`, `state.counselors`, `state.bookings`.
  - Resets on each server restart.

### Quick tip: simulate an anonymous user for booking

Option A — via API and DevTools:

1) Create a user
```bash
curl -X POST http://localhost:4000/api/auth/anonymous
```
Copy the JSON response (e.g., `{ "id": "anon_1234abcd", "displayName": "Anonymous User" }`).

2) In the browser DevTools Console (on any app page):
```js
sessionStorage.setItem('anon_user', JSON.stringify({ id: 'anon_1234abcd', displayName: 'Anonymous User' }));
```
Now proceed to Counselor Booking and complete a booking.

Option B — temporary code tweak:
- Update `src/utils/api.js` or the booking page to use the localStorage key written by registration, or set `anon_user` at registration success.

## 📁 Project structure

```
mindful_campus/
├── server/
│   └── index.js               # Express API (demo data, swagger)
├── src/
│   ├── components/            # UI primitives and layout wrappers
│   ├── pages/
│   │   ├── anonymous-registration/
│   │   ├── student-dashboard/
│   │   ├── psychological-screening/
│   │   ├── counselor-booking/
│   │   ├── peer-support-forum/
│   │   └── admin-analytics-dashboard/
│   ├── utils/
│   │   └── api.js             # Fetch helpers calling /api via Vite proxy
│   ├── styles/                # Tailwind and base CSS
│   ├── App.jsx
│   ├── Routes.jsx             # Route map
│   └── index.jsx              # Entrypoint
├── vite.config.mjs            # Vite config + /api proxy
├── tailwind.config.js         # Design tokens & plugins
├── index.html
└── package.json
```

## 📋 Prerequisites

- Node.js 18+
- npm 9+

## 🛠️ Setup & scripts

Install dependencies:

   ```bash
   npm install
   ```
   
Run frontend only (Vite at 4028):

   ```bash
   npm start
```

Run API only (Express at 4000):

```bash
npm run server
```

Run both concurrently (recommended for dev):

```bash
npm run dev
```

Build production assets (output to `build/`):

```bash
npm run build
```

Preview production build locally:

```bash
npm run serve
```

## ⚙️ Environment variables

This project does not require third‑party keys or secrets. Defaults work out-of-the-box for local development.

Required
- None for local dev

Optional (Backend)
- `PORT` — Port for Express API (default: `4000`)
- `NODE_ENV` — `development` or `production` (helps some platforms optimize)

How to set environment variables
- Windows PowerShell:
  ```powershell
  $env:PORT=5000; npm run server
  ```
- macOS/Linux:
  ```bash
  PORT=5000 npm run server
  ```

Frontend API base URL
- During development, the frontend uses relative paths (`/api/...`) and Vite proxies them to `http://localhost:4000` (see `vite.config.mjs`). No frontend env is needed.
- For production, deploy the API behind the same domain or a reverse proxy path `/api`. If you must host API on a different origin, you can adapt `src/utils/api.js` to prepend a base URL and optionally read from a `VITE_API_BASE_URL` variable.

Swagger
- Available at `http://localhost:4000/api/docs` when the API server is running.

## 🎛️ UI components & styling

- Reusable primitives under `src/components/ui`:
  - `Button`, `Input`, `Select`, `Checkbox`, `Header`, `Sidebar`, `Skeleton`, `Spinner`, `EmptyState`
- Layout helpers under `src/components/layout`:
  - `Page`, `PageHeader`, `Section`, `Card`
- Animation & transitions:
  - `RouteTransition` provides smooth page transitions; Tailwind custom keyframes (`breathe`, `fade-in`, etc.)
- Design tokens (`tailwind.config.js`):
  - Color CSS variables: `primary`, `secondary`, `accent`, `success`, `warning`, `error`, `background`, `foreground` and more
  - Typography families: `Poppins`, `Inter`, `Nunito Sans`, `JetBrains Mono`
  - Spacing, radii (`gentle`, `soft`, `minimal`), shadows (`soft-*`, `glow`), gradients
  - Plugins: `@tailwindcss/typography`, `@tailwindcss/forms`, `tailwindcss-animate`

## ♿ Accessibility & SEO

- Uses semantic elements and accessible labels in core components
- Modals/overlays use `aria-modal` and `role="dialog"` where applicable
- Screening page sets SEO-friendly title and description via `react-helmet`

## 🔒 Notes on privacy & data

- The app is designed with privacy-first copy and flows. The demo API stores data in memory only for illustration and contains no PII beyond mock payloads.
- Replace demo storage with a persistent database and institutional auth for real deployments.

## 🧪 Testing

Testing dependencies are present in `package.json`, but test suites are not authored yet. Add tests (Jest + React Testing Library) as you implement real data flows.

## 🧭 Deployment tips

- Host the API (Node/Express) on a service that provides `PORT` (Render, Railway, Fly.io, Heroku). The server reads `process.env.PORT || 4000`.
- Serve the built frontend (`build/`) from any static host (Netlify, Vercel, S3+CloudFront, Nginx). Prefer deploying the API behind the same domain and path `/api` so the relative fetches keep working.
