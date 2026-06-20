# 🚗 Apni Car

A React application that fetches live vehicle data from the **NHTSA REST API** and displays it in a beautiful, responsive UI.

## 🔥 Features

- **Live REST API integration** — NHTSA Vehicle API (`vpic.nhtsa.dot.gov`)
- **Search** by make or model in real-time
- **Filter** by fuel type (Gasoline, Electric, Hybrid, Diesel)
- **Sort** by price, year, or horsepower
- **Filter by brand** using quick-select badges
- **Stats bar** — live totals, average price, brand count
- **Car detail modal** — full specs, description, actions
- **Fully responsive** — mobile, tablet, desktop
- **Loading states** while API data is fetching

## 🛠 Tech Stack

- React 18
- CSS Modules (component-scoped styles)
- Custom hooks (`useCars`) for API logic
- `fetch` + `async/await` for REST API calls
- `useMemo` for performant filtering/sorting

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky nav with API status badge
│   ├── Hero.jsx            # Landing section
│   ├── StatsBar.jsx        # Summary metrics
│   ├── Filters.jsx         # Search, filter, sort controls
│   ├── CarCard.jsx         # Individual vehicle card
│   ├── CarGrid.jsx         # Responsive card grid
│   ├── CarModal.jsx        # Full specs modal
│   └── Loader.jsx          # Loading spinner
├── hooks/
│   └── useCars.js          # Custom hook — fetches API data
├── utils/
│   ├── api.js              # All NHTSA API functions
│   └── constants.js        # Makes, models, static data
├── App.js                  # Root component, state management
└── index.js                # Entry point
```

## 🚀 Run Locally

```bash
# Install dependencies
npm install

# Start dev server
npm start

# Build for production
npm run build
```

## 🌐 Deploy to Vercel

### Option 1 — GitHub (Recommended)
1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Vercel auto-detects React → click **Deploy**
5. Your live URL is ready in ~2 minutes ✅

### Option 2 — Vercel CLI
```bash
npm install -g vercel
vercel
# Follow the prompts → done!
```

## 🔌 API Used

**NHTSA vPIC API** — Free, no API key required

| Endpoint | Purpose |
|----------|---------|
| `GET /getallmakes` | Fetch all vehicle makes |
| `GET /getmodelsformakeyear/make/{make}/modelyear/{year}` | Get models for a make + year |
| `GET /GetVehicleTypesForMake/{make}` | Get vehicle types |

## 📝 Resume Description

> Developed a responsive React application leveraging dynamic REST APIs (NHTSA vPIC API) to retrieve and display comprehensive vehicle information. Implemented real-time search, multi-parameter filtering, and sorting using React hooks (useState, useMemo, useEffect). Structured with reusable components and CSS Modules for maintainable, scalable code.
