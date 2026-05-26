# EcoLeague

A gamified sustainability app that turns eco-friendly actions into a competitive, rewarding experience. Built for university campuses, EcoLeague lets students earn points by completing green actions, compete in faction-based "Dorm Wars," and redeem rewards from sustainable brands.

## Features

- **Verify** -- Scan QR codes at campus recycling bins and eco-stations to log sustainable actions and complete daily quests
- **Impact** -- Track your tier progress (Silver/Gold/Platinum/Diamond), lifetime points, badges, and recent activity
- **Community** -- Compete in seasonal Dorm Wars between campus factions, view friend leaderboards, and track rival alerts
- **Shop** -- Redeem points for real sustainable rewards across categories like zero-waste home, personal care, sustainable tech, circular fashion, and digital experiences

## Tech Stack

- **Frontend:** React Native with [Expo](https://expo.dev) (SDK 55) and [Expo Router](https://docs.expo.dev/router/introduction/) (file-based routing)
- **Backend:** REST API on `localhost:8080` with JWT cookie-based authentication
- **Libraries:** Axios, React Query, React Navigation, Expo Camera

## Getting Started

### Prerequisites

- Node.js (v18+)
- [Expo CLI](https://docs.expo.dev/get-started/set-up-your-environment/)
- iOS Simulator, Android Emulator, or the [Expo Go](https://expo.dev/go) app on your phone

### Install and Run

```bash
npm install
npm start
```

From the Expo CLI menu:
- Press **i** for iOS Simulator
- Press **a** for Android Emulator
- Press **w** for web browser
- Scan the QR code with Expo Go on your device

### Backend

The app expects a backend running at `http://localhost:8080`. See [IMPACT_API_SPEC.md](IMPACT_API_SPEC.md) for endpoint documentation.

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
      index.tsx          # Verify tab -- QR scanning & daily quests
      impact/            # Impact tab -- profile, tiers, badges
      community/         # Community tab -- leaderboards, wars, friends
      shop/              # Shop tab -- rewards catalog
  components/            # Shared UI components
  constants/             # Theme and design tokens
  hooks/                 # Custom hooks (color scheme, theming)
```

## EAS Build

This project uses [EAS Build](https://docs.expo.dev/build/introduction/) for native builds. Build profiles are configured in `eas.json`:

```bash
# Development build
eas build --profile development

# Production build
eas build --profile production
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server |
| `npm run ios` | Start on iOS Simulator |
| `npm run android` | Start on Android Emulator |
| `npm run web` | Start in web browser |
| `npm run lint` | Run ESLint |
| `npm run reset-project` | Reset to blank project |
