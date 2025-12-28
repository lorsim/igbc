# IGBC Green Homes – Feasibility Assessment Tool

Interactive tool to evaluate IGBC Green Homes Certification feasibility by assessing credits across categories, capturing Yes/Maybe/No decisions with notes, and generating a downloadable PDF report.

## Tech Stack

### Frontend: 
React, TypeScript, Vite, TailwindCSS, React Router, @react-pdf/renderer

### Backend: 
Node.js, Express,Typescript, MongoDB, Zod

## Setup
### Backend
```
cd backend
npm install
npm run dev
```
### Frontend
```
cd frontend
npm install
npm run dev
```
### Create frontend/.env:
```
VITE_API_BASE_URL=http://localhost:4000
```

## Features

- Preloaded IGBC categories and credits
- Category-wise assessment
- Yes / Maybe / No selection with notes
- Save assessments
- Downloadable feasibility PDF

## PDF Export
PDF is generated on the frontend using @react-pdf/renderer.

The PDF includes:

- All categories
- All credits (including mandatory requirements)
- Per-credit points
- Yes / Maybe / No selection
- Notes

## API Endpoints
```
GET  /api/categories
GET  /api/credits
GET  /api/credits?categoryKey=SD
POST /api/assessments
GET  /api/assessments/:id
```

## Notes
Untouched credits default to NO

