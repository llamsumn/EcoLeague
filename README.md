# EcoLeague

A gamified sustainability app that turns eco-friendly actions into a competitive, rewarding experience. Built for university campuses, EcoLeague lets students earn points by completing green actions, compete in faction-based "Dorm Wars," and redeem rewards from sustainable brands.

<p align="center">
  <img src="docs/screenshots/login.jpeg" width="250" alt="Login Screen" />
  <img src="docs/screenshots/impact-dashboard.jpeg" width="250" alt="Impact Dashboard" />
  <img src="docs/screenshots/community.jpeg" width="250" alt="Community" />
</p>

---

## Features

### Authentication

Sign in with your campus email or create a new account with phone verification. JWT-based session management keeps you securely logged in.

<p align="center">
  <img src="docs/screenshots/login.jpeg" width="280" alt="Login" />
  <img src="docs/screenshots/signup.jpeg" width="280" alt="Sign Up" />
</p>

- Email and password login
- Account creation with name, username, email, phone, and country code
- Secure JWT cookie-based authentication

---

### Verify Tab — Scan & Earn

Scan QR stickers on recycling bins, cafe counters, and transit points to log eco-actions. Switch to "My QR" to display your personal code at eco-stations. Complete daily quests for bonus points.

<p align="center">
  <img src="docs/screenshots/verify-scan.jpeg" width="250" alt="Smart Scan" />
  <img src="docs/screenshots/verify-qr.jpeg" width="250" alt="My QR Code" />
  <img src="docs/screenshots/daily-quests.jpeg" width="250" alt="Daily Quests" />
</p>

- **Smart Scan** — Point your camera at QR eco-stickers to verify actions
- **My QR** — Show your personal QR code at eco-stations for identity verification
- **Identify Object** — AI-powered object recognition for recyclable items
- **Daily Quests** — Complete 3 rotating quests (e.g., recycle a bottle, donate clothing, attend a talk) for a +100 bonus reward

---

### Impact Tab — Track Your Progress

Your personal sustainability dashboard. View your tier, eco-points balance, earned badges, and a full history of recent actions.

<p align="center">
  <img src="docs/screenshots/impact-dashboard.jpeg" width="280" alt="Impact Dashboard" />
  <img src="docs/screenshots/recent-actions.jpeg" width="280" alt="Recent Actions" />
</p>

- **Profile Banner** — Name, current tier badge, and campus percentile ranking
- **Eco-Points** — Available points for spending and lifetime points earned
- **Badges** — Earned and in-progress badges (Login Streak, Bottles Recycled, Clothing Donated, Talks Attended, Bike Commuter, Meat-free Meals)
- **Tier Progress** — Visual progress bar showing your path from Silver to Gold to Diamond to Platinum
- **Recent Actions** — Timestamped log of all sustainability actions with points earned

---

### Community Tab — Compete & Connect

Compete in seasonal Dorm Wars between campus factions. See how your society stacks up in the overall standings and track your rank among friends.

<p align="center">
  <img src="docs/screenshots/community.jpeg" width="300" alt="Campus Wars & Leaderboard" />
</p>

- **Dorm War** — Live seasonal competition between campus societies (ThaiSoc, GymShark, GreenPark, ComSci)
- **Overall Standings** — Horizontal bar chart of faction points
- **Top Friends** — Ranked friends leaderboard with your position highlighted
- **Friend Profiles** — Tap into any friend to view their stats

---

### Shop Tab — Redeem Rewards

Spend your eco-points on real sustainable products from partnered brands. Browse by category and redeem directly from the app.

<p align="center">
  <img src="docs/screenshots/shop.jpeg" width="300" alt="EcoShop Rewards" />
</p>

- **Category Filters** — All, Home, Care, Tech, Fashion, Digital
- **Reward Cards** — Product image, brand name, and point cost with one-tap redeem
- **Limited Items** — Special limited-edition rewards marked with badges
- **Recent History** — Track your past redemptions and point spending

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React Native with [Expo](https://expo.dev) (SDK 55), [Expo Router](https://docs.expo.dev/router/introduction/) |
| **Backend** | Go ([Gin](https://github.com/gin-gonic/gin)) + MySQL ([GORM](https://gorm.io)) |
| **Auth** | JWT (HttpOnly cookies, bcrypt password hashing) |
| **Libraries** | Axios, React Query, Zustand, React Navigation, Expo Camera |

## Getting Started

### Prerequisites

- Node.js (v18+)
- [Expo CLI](https://docs.expo.dev/get-started/set-up-your-environment/)
- Go 1.25+ and MySQL (for the backend)

### Frontend

```bash
npm install
npx expo start --web
```

From the Expo CLI menu:
- Press **w** for web browser
- Press **i** for iOS Simulator (requires Xcode)
- Press **a** for Android Emulator (requires Android Studio)
- Scan the QR code with [Expo Go](https://expo.dev/go) on your device

### Backend

The app expects a backend running at `http://localhost:8080`. Clone and run the [backend repository](https://github.com/MohammadAdel-Alsoheil/SustainabilityApp-backend):

```bash
git clone https://github.com/MohammadAdel-Alsoheil/SustainabilityApp-backend.git
cd SustainabilityApp-backend
```

Create a `.env` file:

```env
DB_USER=your_mysql_user
DB_PASS=your_mysql_password
DB_NAME=sustainability_db
DB_HOST=127.0.0.1
DB_PORT=3306
SECRET=your_jwt_secret
```

Then run:

```bash
go run main.go
```

See [IMPACT_API_SPEC.md](IMPACT_API_SPEC.md) for detailed endpoint documentation.

## Project Structure

```
src/
  app/
    _layout.tsx          # Root layout
    login.tsx            # Login screen
    signup.tsx           # Signup screen
    index.tsx            # Entry redirect
    (tabs)/
      _layout.tsx        # Tab navigator (Verify, Impact, Community, Shop)
      index.tsx          # Verify tab — QR scanning & daily quests
      impact/            # Impact tab — profile, tiers, badges
      community/         # Community tab — leaderboards, wars, friends
      shop/              # Shop tab — rewards catalog
  components/            # Shared UI components
  constants/             # Theme and design tokens
  hooks/                 # Custom hooks (color scheme, theming)
docs/
  screenshots/           # App screenshots
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/auth/signup` | Create account |
| `POST` | `/auth/login` | Sign in (sets JWT cookie) |
| `POST` | `/auth/logout` | Sign out (clears cookie) |
| `GET` | `/users/me` | User profile & tier status |
| `GET` | `/users/me/badges` | User badges |
| `GET` | `/users/me/actions` | Recent actions |
| `POST` | `/activities` | Log an eco-action |
| `GET` | `/items` | Browse reward items |
| `POST` | `/verify-recycling` | AI recycling verification |
| `POST` | `/verify-bill` | AI bill verification |

## Tier System

| Tier | Minimum Lifetime Points | Color |
|------|------------------------|-------|
| Silver | 0 | ![#C0C0C0](https://placehold.co/12x12/C0C0C0/C0C0C0) |
| Gold | 5,000 | ![#EF9F27](https://placehold.co/12x12/EF9F27/EF9F27) |
| Diamond | 10,000 | ![#B9F2FF](https://placehold.co/12x12/B9F2FF/B9F2FF) |
| Platinum | 25,000 | ![#E5E4E2](https://placehold.co/12x12/E5E4E2/E5E4E2) |

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server |
| `npm run ios` | Start on iOS Simulator |
| `npm run android` | Start on Android Emulator |
| `npm run web` | Start in web browser |
| `npm run lint` | Run ESLint |

## EAS Build

This project uses [EAS Build](https://docs.expo.dev/build/introduction/) for native builds:

```bash
eas build --profile development    # Development build
eas build --profile production     # Production build
```
