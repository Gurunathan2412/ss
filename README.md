
# PrintPro - Printing Business MVP (React + Firebase)

This repository contains a ready-to-run React front-end MVP for a printing business with:
- Services pages, portfolio, and modern layout
- Booking / Enquiry form with optional file upload
- Admin dashboard (password protected) to view orders and update status
- Email notification integration placeholders (EmailJS)
- Firebase Firestore & Storage integration placeholders

## What you must configure (free options)

1. **Firebase (Free tier)**
   - Create a Firebase project: https://console.firebase.google.com/
   - Enable **Firestore** (Native mode) and **Storage**.
   - Copy your Firebase config and paste into `src/firebase.js` replacing the `REPLACE_ME` fields.

2. **EmailJS (optional, free tier)**
   - Sign up at https://www.emailjs.com/ (free tier).
   - Create a service and email template.
   - Replace `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, and `EMAILJS_USER_ID` placeholders in:
     - `src/pages/Booking.jsx` and `src/pages/Admin.jsx`
   - EmailJS is optional — the app will still save orders to Firestore without it.

3. **Admin Password**
   - For this simple MVP the admin password is read from environment `VITE_ADMIN_PASS`.
   - During local dev create a `.env` file at project root:
     ```
     VITE_ADMIN_PASS=yourpasswordhere
     ```
   - Or update the default password in `src/pages/Admin.jsx` (not recommended).

## How to run locally

Requirements: Node 18+ recommended.

```bash
# install
npm install

# run dev server
npm run dev

# build
npm run build
```

## Free deployment suggestions

- **Frontend**: Deploy the `build` folder on Netlify or Vercel (both have free tiers).
- **Firebase**: Keep Firestore & Storage on Firebase free tier (careful with rules).
- **Notes**: Before public deployment, secure Firestore rules and admin authentication.

## Files included
- `index.html`, `vite.config.js`, `package.json`
- `src/` React source code (App, pages, firebase helper, styles)
- `README.md`

---

If you want, I can:
- Convert this to a plain HTML/CSS/JS version (no Firebase) for quicker publishing.
- Add a simple Node.js backend (free hosting options like Render) instead of Firebase.
- Replace admin password with Google Sign-In (requires OAuth setup).

# ss
