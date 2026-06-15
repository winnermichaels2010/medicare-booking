# Medicare Booking

A modern web application for booking hospital appointments online. Built with React, Vite, Firebase, and Tailwind CSS.

## Features

- **Patient Booking** — Easily book hospital appointments by selecting available time slots
- **User Dashboard** — View and manage your appointments, cancel bookings
- **Admin Dashboard** — View all appointments and users, approve/cancel/complete appointments
- **Admin Authentication** — Login via admin email/password or enter an admin access code
- **Admin Code Management** — Change the admin access code from within the dashboard
- **Contact Form** — Send messages to the support team (saved to Firestore)
- **Notifications** — Real-time notifications for new bookings (admin-only view)
- **Dark/Light Mode** — Toggle between dark and light themes
- **Responsive Design** — Works on desktop and mobile devices

## Tech Stack

- **Frontend:** React 18, React Router v7, Vite
- **Styling:** Tailwind CSS v4, MUI icons, React Icons, Heroicons
- **Backend:** Firebase Auth, Firestore Database
- **Authentication:** Google OAuth, Email/Password (admin)

## Project Structure

```
src/
├── components/       # Reusable UI components (Navbar, Footer, ProtectedRoute)
├── context/          # React contexts (Auth, Theme, Notification)
├── firebase/         # Firebase configuration & initialization
├── pages/            # Page components (Home, About, Contact, Login, Dashboard, etc.)
├── App.jsx           # Main app with routing
├── App.css           # App-level styles (delegated to Tailwind)
├── index.css         # Tailwind imports & global styles
└── main.jsx          # Entry point
```

## Getting Started

### Prerequisites

- Node.js 18+
- A Firebase project with Authentication and Firestore enabled

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root with your Firebase config:
   ```
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Firestore Setup

Create the following collections in your Firebase console:

- `users` — User profiles (auto-created on sign-up)
- `appointments` — Patient appointment records
- `availableSlots` — Available time slots with `booked` (boolean), `date`, `time` fields
- `notifications` — Booking notifications (auto-created)
- `contactMessages` — Contact form submissions (auto-created)
- `settings` — App settings (e.g., `adminCode` document with a `code` field)

### Default Admin Credentials

- **Admin Email:** `headhead@gmail.com`
- **Default Admin Code:** `#--2236?//`