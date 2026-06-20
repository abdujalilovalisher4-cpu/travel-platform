# TravelBee - Travel Booking Platform

A modern, production-ready travel booking platform for airport transfers and travel services.

## Tech Stack

### Frontend
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **State:** React Context + Hooks
- **Icons:** Lucide React

### Backend
- **Runtime:** Node.js + Express
- **Database:** In-Memory (Map-based)
- **Cache:** Redis (optional)
- **Auth:** JWT + Appwrite (optional)
- **Payments:** Stripe (mock mode by default)

## Getting Started

### Prerequisites

- Node.js 20.9+
- npm, yarn, or pnpm

### Backend Setup

```bash
# Navigate to backend directory
cd server

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

The backend starts on `http://localhost:3000`.

### Frontend Setup

```bash
# Navigate to frontend directory
cd travel-platform

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

The frontend starts on `http://localhost:3001`.

## Project Structure

```
travel-platform/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Home page (hero + search + sections)
│   ├── globals.css         # Global styles + Tailwind theme
│   ├── login/              # Login page
│   ├── register/           # Register page
│   ├── my-trips/           # My trips page (protected)
│   └── booking/success/    # Booking success page
├── components/
│   ├── ui/                 # Reusable UI primitives
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── Skeleton.tsx
│   │   ├── Spinner.tsx
│   │   ├── Toast.tsx
│   │   ├── Badge.tsx
│   │   ├── EmptyState.tsx
│   │   └── ErrorBoundary.tsx
│   ├── layout/             # Layout components
│   │   ├── Navbar.tsx      # Sticky responsive navbar
│   │   └── Footer.tsx      # Professional footer
│   ├── home/               # Home page sections
│   │   ├── HeroSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── DestinationsSection.tsx
│   │   └── CTASection.tsx
│   ├── search/             # Search components
│   │   ├── SearchForm.tsx
│   │   ├── SearchResults.tsx
│   │   └── ResultCard.tsx
│   ├── booking/            # Booking flow
│   │   └── BookingModal.tsx
│   └── auth/               # Auth components
│       └── ProtectedRoute.tsx
├── context/
│   ├── AuthContext.tsx      # Auth state management
│   └── ToastContext.tsx     # Toast notification system
├── hooks/
│   ├── useAuth.ts           # Auth context hook
│   └── useToast.ts          # Toast context hook
├── lib/
│   └── api.ts               # API client (all endpoints)
├── types/
│   └── index.ts             # TypeScript interfaces
└── .env.example            # Environment variables template
```

## Features

- **Modern UI:** Clean, professional design with animations and transitions
- **Responsive:** Mobile-first design with hamburger menu navigation
- **Auth:** Login/register with JWT, protected routes
- **Search:** Airport transfer search with real-time results
- **Booking:** Multi-step booking modal with form validation
- **Trips:** View, manage, and cancel bookings
- **Error Handling:** Global error boundary, toast notifications, loading states
- **Skeletons:** Loading skeletons for better UX

## Deployment

### Frontend (Vercel)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your code to a GitHub repository
2. Import the project in Vercel
3. Set environment variable:
   - `NEXT_PUBLIC_API_URL` = Your backend URL (e.g., `https://your-app.railway.app`)
4. Deploy

### Backend (Railway)

1. Push backend code to a GitHub repository
2. Import in Railway
3. Set environment variables:
   - `PORT` = `3000`
   - `JWT_SECRET` = A random secure string
   - `FRONTEND_URL` = Your frontend URL
   - `REDIS_HOST` = (optional) Redis host
   - `REDIS_PORT` = (optional) Redis port
4. Deploy

### Backend (Render)

1. Create a new Web Service in Render
2. Connect your GitHub repository
3. Set:
   - Build Command: `npm install`
   - Start Command: `node server.js`
4. Add environment variables (same as Railway above)
5. Deploy

## Environment Variables

### Frontend (`NEXT_PUBLIC_API_URL`)
- **Required:** Yes
- **Default:** `http://localhost:3000`
- **Description:** Backend API URL

### Backend
See [server/.env.example](server/.env.example) for all backend environment variables.

## License

MIT
