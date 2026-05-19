# VanLife React App

VanLife is a React application built with Vite that models a van rental experience. It includes public van listings, host dashboard pages, and Firebase-backed van data access.

# Live 
Link - https://vanlife-6j4l.onrender.com/

## Project structure

- `src` / root JSX files: main app entry and routing
- `components/`: shared layout and UI components
- `pages/`: route pages for public views and host-management views
- `api.js`: Firebase Firestore data access functions
- `utils.js`: helper and auth utility functions
- `vite.config.js`: Vite configuration

## Requirements

- Node.js 18 or later
- npm 10 or later

## Setup

```bash
npm install
npm start
```

Then open: `http://localhost:5173`

## Build

```bash
npm run build
```

## Notes

- `react-router-dom` handles routing and nested host routes
- `firebase` is used for Firestore data fetching in `api.js`
- `react-icons` provides icon components such as `BsStarFill`
- `miragejs` is available for local mock API behavior if used

## Git

Ignore generated files by using the included `.gitignore` file.
