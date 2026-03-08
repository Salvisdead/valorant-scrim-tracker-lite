# Valorant Scrim Tracker (Lite)

A React + Firebase dashboard for tracking Valorant scrim results, players, and team performance.  
Built as a practical portfolio project to demonstrate authentication, Firestore CRUD, filtering, and basic stat aggregation.

## Features

- Email/password authentication with Firebase Auth
- Google sign-in support
- Create and load a single-owner team
- Add scrim matches with:
  - date
  - map
  - opponent
  - score
  - notes
- View saved matches
- Dashboard stats:
  - total matches
  - wins
  - losses
  - win rate
- Map win rate breakdown
- Last 10 results
- Filters:
  - by map
  - by opponent
  - by date range
- Add and view players
- Firestore security rules for team-scoped data access

## Tech Stack

- React
- Vite
- Firebase Auth
- Cloud Firestore
- JavaScript
- CSS

## Project Structure

```text
src/
  components/
    MatchFilters.jsx
    MatchForm.jsx
    MatchList.jsx
    PlayerManager.jsx
  contexts/
    AuthContext.jsx
  firebase/
    auth.js
    config.js
    firestore.js
  hooks/
    useAuth.js
  lib/
    stats.js
  pages/
    DashboardPage.jsx
    LoginPage.jsx
    TeamSetupPage.jsx
  App.jsx
  App.css
  index.css
  main.jsx