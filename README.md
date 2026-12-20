# PerfectZone – Premium RO Water Purifier Website & Admin Dashboard

A complete, production-ready dual-application ecosystem for **PerfectZone** (RO Water Purifiers & Water Treatment Solutions), built with **React + Vite + Tailwind CSS + Framer Motion** and powered by **Firebase Authentication & Cloud Firestore**.

## Architecture

```
perfectzone/
├── website/          # Public-facing RO water purifier website (port 5173)
├── dashboard/        # Protected SaaS Admin Dashboard (port 5174)
└── firebase/         # Firestore security rules & composite indexes
```

- Both applications share the same Firebase project and Cloud Firestore database.
- **No Firebase Storage** is used: all product, category, service, blog, testimonial, and hero images use validated external image URLs with live previews and graceful fallbacks.
- Changes made in the Admin Dashboard reflect in real time on the public website via Firestore `onSnapshot` listeners.

## Setup Instructions

### 1. Firebase Project Setup
1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Authentication → Email/Password** sign-in.
3. Create **Cloud Firestore** database.
4. Deploy `firebase/firestore.rules` and `firebase/firestore.indexes.json` using the Firebase CLI or paste them into the Firebase Console.
5. Create an admin user in **Authentication → Users** (copy the user's `uid`).
6. In Firestore, create a document at `admins/{uid}`:
   ```json
   {
     "name": "Super Admin",
     "email": "admin@perfectzone.com",
     "role": "super_admin",
     "isActive": true
   }
   ```

### 2. Configure Environment Variables
Update `website/.env` and `dashboard/.env` with your Firebase Web App credentials:
```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

### 3. Run Locally
```bash
# Terminal 1 - Public Website
cd website
npm install
npm run dev

# Terminal 2 - Admin Dashboard
cd dashboard
npm install
npm run dev
```

### 4. Seed Initial Demo Data (Optional)
Log into the Admin Dashboard and click **"Seed Demo Data"** from the Dashboard Overview (when collections are empty) to populate sample categories, RO purifiers, services, testimonials, blogs, and website settings.

## Production Build
```bash
cd website && npm run build
cd dashboard && npm run build
```
