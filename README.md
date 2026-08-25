# SCHALOM Construction & Real Estate Company — Website

A full-stack website for SCHALOM: property listings, construction project
showcases, an admin dashboard, and a public contact/enquiry system.

**Stack:** React + Vite + Tailwind CSS (frontend) · Node.js + Express + MongoDB (backend) · Cloudinary (images) · JWT auth with HTTP-only cookies.

```
schalom/
├── client/     React/Vite/Tailwind frontend
└── server/     Express/MongoDB API
```

---

## 1. Prerequisites

- Node.js 18+
- A MongoDB database — [MongoDB Atlas](https://www.mongodb.com/atlas) free tier works well
- A [Cloudinary](https://cloudinary.com) account (free tier) for image storage
- (Optional) SMTP credentials for email notifications on new enquiries

## 2. Backend setup

```bash
cd server
cp .env.example .env
# edit .env with your real MongoDB URI, JWT secret, Cloudinary keys, etc.
npm install
npm run seed      # creates demo properties/projects/services/testimonials
npm run dev        # starts the API on http://localhost:5000
```

`npm run seed` also creates the **first admin account**, using the
`ADMIN_EMAIL` / `ADMIN_PASSWORD` values from your `.env` (defaults to
`admin@schalom.com` / `ChangeMe123!` — change this immediately after first
login). You can also skip seeding and create the first account directly
through the website at `/admin/register`, which is only open until an
account already exists.

To wipe all data: `npm run seed:destroy`

## 3. Frontend setup

```bash
cd client
cp .env.example .env
# edit .env with your API URL and WhatsApp number
npm install
npm run dev         # starts the site on http://localhost:5173
```

## 4. Environment variables

### `server/.env`
| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Long random string used to sign auth tokens |
| `CLIENT_URL` | Frontend origin, used for CORS |
| `CONTACT_EMAIL` / `CONTACT_PHONE` / `WHATSAPP_NUMBER` | Company contact details (fill in later) |
| `CLOUDINARY_*` | Cloudinary credentials for image upload |
| `MAIL_*` | SMTP credentials for enquiry email notifications (optional) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Used only by the seed script to create the first admin |

### `client/.env`
| Variable | Description |
|---|---|
| `VITE_API_URL` | URL of the API, e.g. `http://localhost:5000/api` |
| `VITE_WHATSAPP_NUMBER` | International format, digits only (e.g. `237600000000`) |
| `VITE_CONTACT_EMAIL` / `VITE_CONTACT_PHONE` | Shown in the footer/contact page |

**Never commit either `.env` file.**

## 5. Admin dashboard

Visit `/admin/login` (or `/admin/register` for first-time setup) to sign in.
From the dashboard you can manage:

- Properties (create/edit/delete, publish/unpublish, multi-image upload)
- Projects (create/edit/delete, image upload, status)
- Services (create/edit/delete, active/inactive)
- Testimonials (create/edit/delete, approve before they go live)
- Enquiries (view, filter, update status, delete)

Registration is intentionally locked down: `/admin/register` only allows an
open sign-up when **no account exists yet**. After that, creating another
account requires being logged in as an existing admin — the dashboard is
never publicly self-serve.

## 6. Content & placeholders

Per the project brief, no fabricated company facts (years of experience,
project counts, awards, certifications, etc.) were invented. Everywhere
this kind of content is needed, the site uses clearly marked placeholder
text (e.g. `[Placeholder — replace with SCHALOM's official ...]`) that you
should replace with real, verified information via the admin dashboard or
by editing the relevant page component. Seed data (demo properties/
projects/testimonials) is flagged with `isDemo` / `isSample` in the
database and should be deleted or replaced before launch.

## 7. Deployment

**Frontend** → Vercel or Netlify
- Build command: `npm run build` (from `client/`)
- Output directory: `dist`
- Set `VITE_API_URL` to your deployed API's URL

**Backend** → Render, Railway, or any Node-compatible host
- Start command: `npm start` (from `server/`)
- Set all variables from `server/.env.example`
- Set `CLIENT_URL` to your deployed frontend's URL

**Database** → MongoDB Atlas (whitelist your backend host's IP, or allow all for platforms with dynamic IPs)

Make sure, after deployment:
- CORS works (`CLIENT_URL` on the backend matches your live frontend URL)
- No `localhost` URLs remain hardcoded anywhere
- Cloudinary-hosted images continue to load (they're served from Cloudinary's CDN, not your server, so this should work automatically)

## 8. API reference (summary)

```
GET    /api/health

POST   /api/auth/register     (open only if no accounts exist; otherwise admin-only)
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me
PUT    /api/auth/password

GET    /api/properties            ?search=&propertyType=&transactionType=&status=&sort=&page=&limit=
GET    /api/properties/featured
GET    /api/properties/:slug
POST   /api/properties            (admin/editor)
PUT    /api/properties/:id        (admin/editor)
PATCH  /api/properties/:id/publish (admin/editor)
DELETE /api/properties/:id        (admin)

GET    /api/projects  |  /api/projects/featured  |  /api/projects/:slug
POST/PUT/DELETE /api/projects[...]  (admin/editor, admin for delete)

GET    /api/services  |  /api/services/:slug
POST/PUT/DELETE /api/services[...]

GET    /api/testimonials
POST/PUT/DELETE /api/testimonials[...]

POST   /api/enquiries             (public, rate-limited)
GET    /api/enquiries             (admin/editor)
PATCH  /api/enquiries/:id         (admin/editor)
DELETE /api/enquiries/:id         (admin)

POST   /api/uploads               (admin/editor, multipart "images")
DELETE /api/uploads/:publicId     (admin/editor)

GET    /api/dashboard/stats       (admin/editor)
```

All admin-only routes require the `token` HTTP-only cookie set at login.

## 9. Security notes

- Passwords hashed with bcrypt; JWT stored in an HTTP-only, `SameSite=Strict` cookie
- Rate limiting on the general API, auth endpoints, and public enquiry submissions
- Input sanitization against NoSQL injection and XSS (`express-mongo-sanitize`, `xss-clean`, `hpp`)
- `helmet` for secure HTTP headers
- Stack traces are only ever returned when `NODE_ENV=development`

## 10. What's left to plug in

- Real company profile, mission/vision, and "why choose us" copy on the About page
- Real contact details in `server/.env` and `client/.env`
- Real properties/projects/testimonials via the admin dashboard (then remove the demo data)
- Cloudinary and MongoDB Atlas credentials
- Company social media links in the footer
