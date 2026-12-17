# Bead & Bloom — Bracelet Inventory Management System

A private CRUD web application for managing handmade beaded bracelet records. Developed by **Sara Ahmad**, **BSCS**, **Qarshi University**. **Roll No: 24L-BSCS-0033**.

## Features

- Separate administrator login and logout; no public registration.
- 10 product fields: product code, product name, category, description, price, quantity, material, color, size, and status. The created date is system-generated metadata. Each product also has one image.
- Add, view, edit and delete product records.
- Product thumbnails open in a larger popup; add/edit forms include image selection and preview.
- Browser-side image resizing to JPEG under 500 KB; server checks MIME signature and size. Images are stored as PostgreSQL `BYTEA` data.
- Search, sorting, pagination, status filter, summary cards, CSV export, print and dark mode.
- Every API route that reads or changes protected data validates the signed session cookie.
- Parameterised Neon SQL queries, server-side field validation and escaped text rendering.

## Technology

HTML, Bootstrap 5, jQuery, jQuery DataTables, Vercel serverless Node.js functions and Neon PostgreSQL. No third-party runtime APIs are used. Front-end library files are copied into `public/vendor` by the `postinstall` script after installing dependencies; the pages load them locally and do not use CDN links. No custom stylesheet is used.

## 1. Requirements

- Node.js 20 or later and npm
- A Neon PostgreSQL database
- A Vercel account and Vercel CLI (installed by the project dependencies)

## 2. Install locally

```bash
npm install
```

The `postinstall` script copies Bootstrap CSS/JS, jQuery and DataTables files into `public/vendor`. Keep this folder in the project when submitting/deploying. If your network blocks npm, the vendor files cannot be fetched until npm access is available.

## 3. Create the database

1. Create a project and database at Neon.
2. Open the Neon SQL Editor.
3. Paste the complete contents of `sql/schema.sql` and run it.
4. The SQL file creates the `admins` and `products` tables, indexes, four sample bracelet records and a small placeholder JPG for each sample.

**SQL Editor:** In Neon, you can normally run the entire schema file at once; the statements are separated with semicolons. If your SQL editor reports a multi-statement restriction, run each statement separately in order. Do not skip the table creation statements.

## 4. Configure environment variables

Copy `.env.example` to `.env` and set:

```env
DATABASE_URL=your-Neon-connection-string
SESSION_SECRET=your-random-secret-at-least-32-characters-long
```

Generate a strong session secret, for example:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Do not commit `.env` or share your database connection string. `SESSION_SECRET` must be at least 32 characters. The session cookie is HttpOnly and SameSite=Lax; Secure is enabled in production. It expires after eight hours.

## 5. Create the admin account

There is intentionally no sign-up page. After configuring `.env`, run:

```bash
node --env-file=.env scripts/create-admin.js
```

Enter the admin email and a strong password when prompted. The script hashes the password with bcrypt (12 rounds) and stores only the hash. Running it again for the same email updates that admin's password.

## 6. Run locally

```bash
npx vercel dev
```

Open the local URL printed by Vercel. The login page is `/login.html`. Sign in with the admin account created above.

## 7. Deploy to Vercel

1. Push this project to a private or public GitHub repository (never include `.env`).
2. Import the repository in Vercel.
3. In **Project Settings → Environment Variables**, add `DATABASE_URL` and `SESSION_SECRET` for Production (and Preview/Development if needed).
4. Deploy. Open the deployment URL and visit `/login.html`.
5. If you need to create the production admin, run `node --env-file=.env scripts/create-admin.js` locally using the production Neon `DATABASE_URL` as an environment variable. Do not put the password in source code.

## 8. Redeploy after changes

Commit and push your changes to the connected Git branch. Vercel automatically builds a new deployment. You can also run:

```bash
npx vercel --prod
```

Confirm the environment variables are set for the target environment before redeploying.

## 9. Project structure

```text
api/                 Vercel API routes (login, logout, session, CRUD, image)
lib/                 Database, authentication and validation helpers
public/index.html    Main inventory table/dashboard
public/login.html   Separate login page
public/assets/       Local page scripts and placeholder JPG
public/vendor/       Local Bootstrap, jQuery and DataTables files (populated by npm install)
scripts/             Vendor copy and secure admin creation scripts
sql/schema.sql       Tables, indexes, sample records and placeholder image data
```

## 10. Testing report

The project source was reviewed for the requested route and UI flows, but this environment did not have network access to install npm packages or connect to a Neon database. Therefore a live end-to-end run was **not possible here**. The following need to be tested after setup:

- Login with a valid admin and rejection of an invalid password
- Logout and rejection of protected API requests after logout
- Add a bracelet with an image, including a too-large/unsupported image rejection
- View, edit and delete a record
- Thumbnail and enlarged image popup
- Search, sort, pagination, status filter, CSV download, print and dark mode
- Vercel production deployment with Secure cookies and configured environment variables

Do not report these as passed until you have run them against your own Neon database and Vercel deployment.
