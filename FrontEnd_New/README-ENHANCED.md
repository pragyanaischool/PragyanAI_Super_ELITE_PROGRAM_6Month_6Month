# PragyanAI Super ELITE – Enhanced Frontend

This is a separate enhanced copy of the `frontend` directory. The previous fixed frontend folder is not overwritten.

## Enhancements
- Active section navigation with a scroll progress indicator.
- Desktop Explore dropdown and responsive mobile navigation.
- Animated hero background accents and refined sticky navigation.
- Interactive FAQ accordion with WhatsApp contact CTA.
- Persistent quick-contact and Apply Now floating actions.
- Reduced-motion accessibility support.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Netlify
- Base directory: `frontend` (if this folder is copied into the repository as `frontend`)
- Build command: `npm run build`
- Publish directory: `dist`
- Node version: `20`

## Backend note
`BACKEND_BASE_URL` in `src/App.jsx` remains blank. The local information fallback and direct contact links work without a backend. To enable live AI chat and lead submission, set `BACKEND_BASE_URL` to the deployed API origin and ensure the API permits the website origin through CORS.
