# Deploy Notes

## Current Status
The app runs locally with Vite and is prepared for Firebase Hosting later.

## Before Deploying
- Ensure `.env` is set locally
- Build the project with `npm run build`
- Confirm Firestore rules are published
- Confirm Auth providers are enabled in Firebase

## Planned Hosting Path
Firebase Hosting

## Reminder
Because this is a React single-page app, hosting should rewrite all routes to `index.html`.