<div align="center">

# ⚡ Marvel DC Hub

### Your Ultimate Superhero Cinematic Universe Explorer 🦸‍♂️🦸‍♀️

Explore **Marvel** and **DC** movies & series — with a built-in database that works instantly, **no API key or account required**. Add a free TMDB key anytime to unlock the full 1,000+ title catalog.

<br />

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-5-764ABC?style=for-the-badge)
![TMDB API](https://img.shields.io/badge/TMDB-API-01D277?style=for-the-badge&logo=themoviedatabase&logoColor=white)
![License](https://img.shields.io/badge/License-ISC-blue?style=for-the-badge)

[![Made for Marvel Fans](https://img.shields.io/badge/Made_for-Marvel_Fans-red)](https://github.com/Darshan488/marvel-dc-hub)
[![Made for DC Fans](https://img.shields.io/badge/Made_for-DC_Fans-blue)](https://github.com/Darshan488/marvel-dc-hub)

</div>

---

## 🎯 Features

| Feature | Description |
|---------|-------------|
| ⚡ **Zero-Setup Mode** | Works out of the box — 73 Marvel & DC titles with real posters, **no API key needed** |
| 🎬 **Full Universe Database** | Every Marvel & DC movie and series from TMDB (with optional API key) |
| 🔄 **Infinite Scroll** | Browse content endlessly without page reloads |
| ⚡ **Marvel ⇄ DC Toggle** | Switch the whole app theme between the two universes |
| 🔖 **Favorites** | Bookmark any title — saved on your device |
| 🔍 **Search** | Instant search across movies & series |
| 🎞️ **Trailers** | Watch official trailers directly from the detail pages (TMDB mode) |
| ⭐ **Ratings & Votes** | Scores with color-coded rating badges |
| 📱 **Fully Responsive** | Works on mobile, tablet, and desktop |
| 🎨 **Dark Theme** | Cinematic dark UI with universe-colored accents |

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **UI Library:** React 18 + TypeScript
- **Styling:** Tailwind CSS 4
- **State:** Zustand (persisted in localStorage)
- **Animations:** Framer Motion
- **Data:** Built-in local database (73 titles, works offline) + optional TMDB API
- **Icons:** Lucide React

---

## 📦 Prerequisites

- **Node.js** v18.17+ (v20+ recommended)
- **npm** v9+ (comes with Node.js)
- A free **TMDB API Key** — *optional*, only needed for the full catalog (see [Getting the API Key](#-getting-your-tmdb-api-key))

---

## 🚀 Setup & Run — All Major OS

> [!TIP]
> The commands are identical on all platforms — only the terminal differs.

> [!IMPORTANT]
> **No TMDB key? No problem.** Just skip step 4 — the app runs fully on its built-in database of 73 titles with real poster images. The API key only unlocks the larger TMDB catalog.

### 🐧 Linux (Ubuntu/Debian/Fedora/Arch)

```bash
# 1. Install Node.js (Ubuntu/Debian)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# 2. Clone & enter the project
git clone https://github.com/Darshan488/marvel-dc-hub.git
cd marvel-dc-hub

# 3. Install dependencies
npm install

# 4. (Optional) Add your TMDB key for the full catalog
cp .env.local.example .env.local
#   → edit .env.local and set: TMDB_API_KEY=your_key_here

# 5. Start the dev server
npm run dev

# 6. Open http://localhost:3000 in your browser
```

### 🍎 macOS

```bash
# 1. Install Node.js (via Homebrew — install Homebrew first: https://brew.sh)
brew install node

# 2. Clone & enter the project
git clone https://github.com/Darshan488/marvel-dc-hub.git
cd marvel-dc-hub

# 3. Install dependencies
npm install

# 4. (Optional) Add your TMDB key for the full catalog
cp .env.local.example .env.local
#   → edit .env.local and set: TMDB_API_KEY=your_key_here

# 5. Start the dev server
npm run dev

# 6. Open http://localhost:3000 in your browser
```

### 🪟 Windows (CMD or PowerShell)

```powershell
# 1. Install Node.js
#    → Download installer: https://nodejs.org/en/download (LTS version)
#    → Run the installer, keep default options

# 2. Clone & enter the project
git clone https://github.com/Darshan488/marvel-dc-hub.git
cd marvel-dc-hub

# 3. Install dependencies
npm install

# 4. (Optional) Add your TMDB key for the full catalog
copy .env.local.example .env.local
#   → edit .env.local and set: TMDB_API_KEY=your_key_here

# 5. Start the dev server
npm run dev

# 6. Open http://localhost:3000 in your browser
```

### 🚢 Docker (any OS with Docker installed)

```bash
docker build -t marvel-dc-hub .
docker run -p 3000:3000 marvel-dc-hub          # runs on built-in database — no key needed
# With TMDB key for the full catalog:
docker run -p 3000:3000 -e TMDB_API_KEY=your_key_here marvel-dc-hub
# Open http://localhost:3000
```

---

## 🔑 Getting Your TMDB API Key (Optional)

The app works instantly without a key, using its built-in database. To unlock the **full TMDB catalog** (1,000+ titles, trailers, cast):

1. Create a free account at [themoviedb.org](https://www.themoviedb.org/signup)
2. Go to **Settings → API** → click **Create**
3. Choose *Developer* → accept the terms → request a key
4. Copy the **API Key (v3 auth)** value
5. Paste it into your `.env.local`:

```env
TMDB_API_KEY=your_key_here
```

The app auto-detects the key: present → full TMDB catalog; missing → built-in database. No other changes needed.

> ⚠️ **Never commit your real `.env.local` to GitHub.** The `.gitignore` already excludes it.

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (hot reload) |
| `npm run build` | Create an optimized production build |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |

---

## 📁 Project Structure

```
marvel-dc-hub/
├── public/
│   └── posters/                # 73 locally-hosted poster images
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/                # Server-side API routes (TMDB + local fallback)
│   │   │   ├── movies/         #   GET /api/movies?universe=marvel&page=1
│   │   │   ├── series/         #   GET /api/series?universe=dc&page=1
│   │   │   ├── search/         #   GET /api/search?q=iron+man
│   │   │   └── trending/       #   GET /api/trending?type=movie
│   │   ├── movies/             # Movies list + [id] detail page
│   │   ├── series/             # Series list + [id] detail page
│   │   ├── search/             # Search page
│   │   ├── favorites/          # Favorites page
│   │   ├── layout.tsx          # Root layout (header/footer/metadata)
│   │   ├── page.tsx            # Home page
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── layout/             # Header, Footer
│   │   ├── movies/             # MediaCard, MediaGrid, DetailHero
│   │   └── ui/                 # Button, Card, Modal, Badge, Input
│   ├── lib/
│   │   ├── api/tmdb.ts         # TMDB API client & helpers
│   │   ├── data/library.ts     # Built-in database (73 titles, local posters)
│   │   ├── hooks/              # Infinite scroll, debounce, media queries
│   │   ├── store/              # Zustand stores (theme, filters, favorites)
│   │   └── utils/helpers.ts    # Formatting & utility functions
│   └── types/                  # TypeScript interfaces
├── .env.local.example          # Env template (copy to .env.local)
├── Dockerfile                  # Standalone production image
├── next.config.js
├── tailwind.config.ts
└── package.json
```

---

## 🔌 API Routes (Server-Side)

> The app fetches via these routes so your TMDB key stays secret on the server. **Without a key, they serve the built-in database automatically** (note the `source` field in responses: `local` or `tmdb`).

| Route | Query Params | Description |
|-------|-------------|-------------|
| `GET /api/movies` | `universe=marvel\|dc`, `page`, `sort` | List of movies |
| `GET /api/series` | `universe=marvel\|dc`, `page`, `sort` | List of series |
| `GET /api/search` | `q`, `page` | Search movies & series |
| `GET /api/trending` | `type=all\|movie\|tv`, `time=day\|week` | Trending titles (TMDB key required) |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/awesome`
3. Commit your changes: `git commit -m "Add awesome feature"`
4. Push: `git push origin feature/awesome`
5. Open a Pull Request 🚀

---

## ❤️ Support

If you like this project, give it a ⭐ star! It helps a lot.

[![Star this repo](https://img.shields.io/github/stars/Darshan488/marvel-dc-hub?style=social)](https://github.com/Darshan488/marvel-dc-hub)

---

## ⚠️ Disclaimer

This project is **not affiliated** with Marvel Entertainment, LLC or DC Comics. All movie/series data is provided by [The Movie Database (TMDB)](https://www.themoviedb.org/). TMDB is a trademark of their respective owners. This project is for educational purposes only.

---

<div align="center">

**Made with ❤️ by [Darshan488](https://github.com/Darshan488)**

*"With great power comes great responsibility" — Uncle Ben*

</div>
