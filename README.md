
<<<<<<< HEAD
# Anurag Portfolio
Click here to visit my portfolio
https://anuragprofiledev.vercel.app/

A premium, animated, full-stack portfolio for a final-year B.Tech CSE (AI) student —
built like a real Saas product, not a template. Dark glassmorphism theme, cinematic
scroll animations, and a full JWT-secured admin dashboard with CRUD for every piece
of content.

```
anurag-portfolio/
├── frontend/     React 19 + Vite + Tailwind v4 + Framer Motion + GSAP-ready + Lenis
└── backend/       Node + Express + MongoDB (Mongoose) + JWT + Cloudinary + Nodemailer
```

## Stack actually used

**Frontend:** React 19, Vite, Tailwind CSS v4, React Router 7, Framer Motion, Lenis
(smooth scroll), React Icons + Lucide, Axios, React Hook Form, React Hot Toast.

**Backend:** Express, MongoDB Atlas via Mongoose, JWT auth (httpOnly cookie + bearer
token), bcryptjs, cookie-parser, Multer (in-memory) → Cloudinary, Nodemailer,
express-validator.

**GSAP** is installed and ready to use for any timeline-based animation you want to
add on top of what's already built with Framer Motion/Lenis.

---

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Fill in `.env`:
- `MONGO_URI` — from MongoDB Atlas (Database → Connect → Drivers)
- `JWT_SECRET` — any long random string
- `ADMIN_INVITE_CODE` — a secret code you'll type once when registering your admin
  account at `/register` (this keeps registration from being open to the public)
- `CLOUDINARY_*` — from your Cloudinary dashboard (used for every image/file upload)
- `SMTP_*` and `CONTACT_RECEIVER_EMAIL` — for contact-form notifications and password
  reset emails. With Gmail, generate an **App Password** rather than using your real
  password. If you skip this, the site still works — emails are just skipped with a
  console warning instead of failing the request.

```bash
npm run dev
```

Runs at `http://localhost:5000`. Health check: `GET /api/health`.

## 2. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:5000/api
npm run dev
```

Runs at `http://localhost:5173`.

## 3. Create your admin account

Visit `/register`, fill in your details, and enter the `ADMIN_INVITE_CODE` you set in
the backend `.env`. After that, log in at `/login` and manage everything from
`/admin`.

## 4. Add your content

Everything on the public site — Projects, Skills, Experience, Education,
Certificates, Gallery, Resume — is added live from `/admin`, no code changes or
redeploys needed. The homepage and Projects page show a sensible fallback until you
add real data.

---

## Database collections

`User`, `Project`, `Skill`, `Experience`, `Education`, `Certificate`, `Message`,
`Gallery`, `Resume` — one Mongoose model each, all under `backend/models/`.

## Deployment notes

- **Backend**: Render, Railway, or any Node host. Set all `.env` vars in your host's
  dashboard. MongoDB Atlas and Cloudinary are already cloud services, so no persistent
  disk is needed on the server itself.
- **Frontend**: Vercel or Netlify. Set `VITE_API_URL` to your deployed backend's URL.
- Update `CLIENT_URL` in the backend `.env` to your deployed frontend's URL (needed
  for CORS and the password-reset email link).
- Use HTTPS in production — the auth cookie is `secure` automatically when
  `NODE_ENV=production`.

---

## Honest notes on scope (please read)

This was requested as a very large spec (3D hero, music player, 9 CRUD collections,
full auth flow, etc.). I built all of it functionally, with two deliberate scope
calls to keep things stable and genuinely working rather than fragile or fase:

- **3D hero (React Three Fiber)**: left out. `@react-three/fiber` currently has peer
  dependency conflicts with React 19 that made installs fail outright. The hero uses
  a canvas-based particle field + CSS gradients/floating animation instead, which
  looks premium without that risk. If you want a real 3D scene, install
  `@react-three/fiber@beta` (their React 19-compatible track) once it stabilizes.
- **Music toggle**: not built — it wasn't clear what audio you'd want playing, and a
  stub toggle with no real audio felt worse than omitting it. Easy to add: an
  `<audio>` element + a toggle button in the navbar.
- **Light mode**: the theme toggle and `ThemeContext` work, but only the dark palette
  has full styling since the spec's entire design language (colors, glass, mesh
  background) is dark-only. Toggling currently just flips a class; add light-mode
  Tailwind variants if you want it fully functional.
- **Gallery/video fields on Projects**: the model and detail page support a
  `gallery` (screenshot array) and `videoUrl`, but the admin form only manages the
  cover image today. You can add these via a direct API call (Postman) or extend
  `ManageProjects.jsx`'s field list with a multi-file upload if needed.

Everything else in your spec — every page, the full admin CRUD, JWT auth including
forgot/reset password, Cloudinary uploads, Nodemailer contact form, all the motion
primitives (fade/slide/scale/blur/stagger/parallax/cursor glow/counters/typing) — is
built and wired end-to-end.
=======
# myPortfolio
This is my portfolio, designed specifically for a technical role and built using modern technologies. For the frontend, I utilized React, Tailwind CSS, and DOM v7. For the backend, I used Node.js with Express and MongoDB Atlas with Mongoose. Additionally, I integrated JWT, bcryptjs, and cookie-parser to ensure enhanced security,
>>>>>>> b2daf271ad39aacab7ffe130dfb07aced0d3b719
