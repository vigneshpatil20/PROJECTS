# VibeTune

Mood-based music recommendations using HTML, CSS and JavaScript.

## Run locally
Open `frontend/index.html` with VS Code Live Server on localhost. No backend or API key is needed for the frontend. HTTPS also supports demo authentication.

## Features
- Keyword-based mood, energy, context and social analysis.
- Local catalogue of 60 songs; ranked recommendations and YouTube/Spotify search links (not embedded playback).
- Browser-local history, likes and skips.
- Demo signup, login and logout using salted PBKDF2 password hashes in localStorage.

## Limitations
This is a rule-based prototype, not a trained AI model. The catalogue is manually curated. Authentication is browser-only and bypassable; use test credentials, never real passwords. History is shared within the browser origin, not isolated by account. Clearing site data removes accounts and history. Use the same origin for signup and login. The legacy backend is not required.

## Manual checks
Register a test account, sign in with the same password, check logout, try an incorrect password, and request 5, 10, 15 and 20 songs. Check the external search links.
