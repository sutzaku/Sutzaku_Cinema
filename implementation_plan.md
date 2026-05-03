# 🎬 Sutzaku Cinema — Implementation Plan

A modern Netflix-style movie web app powered by TMDB API, with user auth, favorites, and a premium dark + neon green UI.

## Proposed Architecture

```mermaid
graph TB
    subgraph Frontend ["Frontend (React + Vite)"]
        A[Pages] --> B[Components]
        B --> C[TMDB Service]
        B --> D[Auth Service]
        B --> E[Favorites Service]
    end
    
    subgraph Backend ["Backend (Node.js + Express)"]
        F[Auth Routes] --> G[User Controller]
        H[Favorites Routes] --> I[Favorites Controller]
        G --> J[(MongoDB)]
        I --> J
    end
    
    C -->|TMDB API| K[themoviedb.org]
    D -->|REST API| F
    E -->|REST API| H
```

## User Review Required

> [!IMPORTANT]
> **Database Choice**: The PRD specifies MongoDB. Since this is a learning/portfolio project, I'll use MongoDB with **Mongoose** ODM. You'll need MongoDB running locally or a MongoDB Atlas (free tier) connection string. Should I proceed with **local MongoDB** or **MongoDB Atlas**?

> [!WARNING]
> **API Key Exposure**: The TMDB API calls will be made from the **frontend** directly (standard for TMDB). Your Read Access Token will be embedded in the frontend code. This is normal for TMDB but the token should not be committed to public repos. I'll put it in a `.env` file.

## Open Questions

1. **MongoDB connection**: Do you have MongoDB installed locally, or should I configure for MongoDB Atlas? If Atlas, please provide the connection string.
2. **Deployment**: Is this for local development only, or do you plan to deploy? This affects the backend URL configuration.

---

## Proposed Changes

### 1. Project Initialization

#### [NEW] Root package.json & monorepo setup
- Use a monorepo structure with `/client` (React + Vite) and `/server` (Express)
- Root `package.json` with scripts to run both concurrently

#### [NEW] client/ (React + Vite)
- Initialize with `npx -y create-vite@latest ./client -- --template react`
- Install dependencies: `react-router-dom`, `axios`

#### [NEW] server/ (Node.js + Express)
- Initialize with `npm init -y`
- Install: `express`, `mongoose`, `bcryptjs`, `jsonwebtoken`, `cors`, `dotenv`

---

### 2. Backend (server/)

#### [NEW] server/server.js
- Express app entry point
- CORS, JSON body parser, routes mounting
- MongoDB connection via Mongoose

#### [NEW] server/models/User.js
- Mongoose schema: `username`, `email`, `password` (hashed), `favorites` (array of TMDB movie IDs), `createdAt`
- Pre-save hook for password hashing with bcryptjs

#### [NEW] server/routes/auth.js
- `POST /api/auth/register` — create user
- `POST /api/auth/login` — login, return JWT
- `GET /api/auth/me` — get current user (protected)

#### [NEW] server/routes/favorites.js
- `GET /api/favorites` — get user's favorites (protected)
- `POST /api/favorites` — add movie ID to favorites (protected)
- `DELETE /api/favorites/:movieId` — remove from favorites (protected)

#### [NEW] server/middleware/auth.js
- JWT verification middleware
- Extracts user from token and attaches to `req.user`

#### [NEW] server/.env
- `MONGO_URI`, `JWT_SECRET`, `PORT`

---

### 3. Frontend (client/)

#### [NEW] client/src/services/tmdb.js
- TMDB API wrapper using axios with Read Access Token
- Methods: `getPopular()`, `getTrending()`, `getTopRated()`, `searchMovies(query)`, `getMovieDetails(id)`, `getMovieCredits(id)`, `getMovieVideos(id)`, `getSimilarMovies(id)`
- Image URL helper: `getImageUrl(path, size)`

#### [NEW] client/src/services/api.js
- Backend API wrapper for auth & favorites
- Methods: `register()`, `login()`, `getUser()`, `getFavorites()`, `addFavorite()`, `removeFavorite()`

#### [NEW] client/src/context/AuthContext.jsx
- React Context for auth state (user, token, login, logout, register)
- Persist token in localStorage

---

### 4. Frontend Pages

#### [NEW] client/src/pages/Home.jsx
- Hero banner with backdrop from a trending movie
- Horizontal scrollable rows: "Trending Now", "Popular Movies", "Top Rated"
- Netflix-style card layout with hover effects

#### [NEW] client/src/pages/Search.jsx
- Search input with debounced API calls
- Grid of search results
- Empty state & loading states

#### [NEW] client/src/pages/MovieDetail.jsx
- Full movie details: backdrop, poster, title, rating, genres, overview, release date
- Cast carousel
- Trailer embed (YouTube via TMDB videos endpoint)
- Similar movies row
- Favorite toggle button (if logged in)

#### [NEW] client/src/pages/Login.jsx
- Login form with email & password
- Link to register
- Glass-morphism card design

#### [NEW] client/src/pages/Register.jsx
- Register form with username, email, password
- Link to login
- Glass-morphism card design

#### [NEW] client/src/pages/Favorites.jsx
- Grid of favorited movies (fetched from backend, details from TMDB)
- Remove from favorites button
- Protected route (redirect to login if not authenticated)

#### [NEW] client/src/pages/Profile.jsx
- User info display (username, email, join date)
- Favorites count
- Logout button

---

### 5. Frontend Components

#### [NEW] client/src/components/Navbar.jsx
- Logo "Sutzaku Cinema" with neon green accent
- Navigation links: Home, Search, Favorites (if logged in)
- Auth buttons: Login/Register or Profile/Logout
- Sticky, glassmorphism background on scroll

#### [NEW] client/src/components/MovieCard.jsx
- Poster image with lazy loading
- Title, rating badge, year
- Hover: scale up, show overview snippet
- Click navigates to detail page

#### [NEW] client/src/components/MovieRow.jsx
- Horizontal scroll container with title
- Left/right scroll buttons
- Contains MovieCard components

#### [NEW] client/src/components/HeroBanner.jsx
- Full-width backdrop image
- Movie title, overview, rating
- "View Details" & "Add to Favorites" buttons
- Gradient overlay for text readability

#### [NEW] client/src/components/Footer.jsx
- Copyright, links, TMDB attribution

#### [NEW] client/src/components/Loading.jsx
- Animated spinner with brand colors
- Skeleton loading placeholders

#### [NEW] client/src/components/ProtectedRoute.jsx
- Wrapper that redirects to login if not authenticated

---

### 6. Styling & Design System

#### [NEW] client/src/index.css
- CSS custom properties (design tokens):
  - `--bg-primary: #0a0a0a`
  - `--bg-secondary: #141414`
  - `--bg-card: #1a1a2e`
  - `--accent-green: #00ff88`
  - `--accent-green-dim: #00cc6a`
  - `--text-primary: #ffffff`
  - `--text-secondary: #a0a0a0`
- Google Font: Inter
- Global resets, smooth scrolling
- Scrollbar styling
- Glassmorphism utility classes

#### Component-specific CSS modules
- Each component gets its own `.css` file for scoped styling
- Animations: fade-in, slide-up, scale-on-hover, shimmer loading

---

### 7. Routing & App Shell

#### [NEW] client/src/App.jsx
- React Router v6 setup
- AuthProvider wrapping
- Route definitions for all pages
- Navbar + Footer persistent layout

---

## Verification Plan

### Automated Tests
1. **Backend**: Test API endpoints with curl commands
   - Register user → Login → Get profile → Add favorite → List favorites → Remove favorite
2. **Frontend Build**: `npm run build` to verify no compilation errors

### Manual Verification
1. **Browser Test**: Navigate through all pages using the browser tool
   - Home page loads with movie rows
   - Search returns results
   - Movie detail page shows full info
   - Register → Login → Add favorites → View favorites
2. **Responsive**: Test mobile viewport (375px) vs desktop (1440px)
3. **Visual**: Verify dark theme + green neon accent styling matches Netflix-like aesthetic
