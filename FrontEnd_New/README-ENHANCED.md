# PragyanAI Super ELITE – Marketing Edition

This is a separate marketing-focused edition copied from the enhanced frontend. It adds admissions storytelling, student transformation, trainer profile and interactive audience-specific messaging. The earlier frontend folders are not overwritten.

## Enhancements
- Active section navigation with a scroll progress indicator and compact Explore menu.
- Dedicated “Why PragyanAI” differentiation section.
- Interactive six-stage student transformation journey.
- Interactive six-way learning methodology selector.
- Trainer profile for Dr. Sateesh Ambesange, including industry experience and documented teaching engagements.
- “Beyond Placement” section with interactive Student / Parent / Employer messaging.
- Clear qualification that papers, patents, startup launches, products and jobs are not guaranteed outcomes.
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
- Base directory: `PragyanAI_SUPER_ELITE_MARKETING_EDITION` (or the renamed folder you place in your repository)
- Build command: `npm run build`
- Publish directory: `dist`
- Node version: `20`

## Backend note
`BACKEND_BASE_URL` in `src/App.jsx` remains blank. The local information fallback and direct contact links work without a backend. To enable live AI chat and lead submission, set `BACKEND_BASE_URL` to the deployed API origin and ensure the API permits the website origin through CORS.

## Important content notes
- Trainer highlights reflect profile information and the uploaded program documents, including JNTU Hyderabad and E&ICT Academy, IIT Guwahati engagements.
- No trainer portrait was supplied; the profile uses a designed initials monogram rather than an invented photograph.
- Salary and placement outcomes are not guaranteed. Review all fee, salary and eligibility details before publishing.
