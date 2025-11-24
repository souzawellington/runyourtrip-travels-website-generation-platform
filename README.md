# Run Your Trip

A fast, mobile-friendly travel and tourism web app.

## Features
- Trip Planning (Maps, Itinerary, Flights, Hotels)
- Collaboration
- Content Creation (PDF/Video Export)
- Analytics

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, shadcn/ui, Wouter, TanStack Query
- **Backend**: Node.js, Express, Drizzle ORM, PostgreSQL (Neon)

## Setup

1. **Clone the repository**
2. **Install dependencies**
   ```bash
   npm install
   cd client && npm install
   cd ../server && npm install
   ```
3. **Environment Variables**
   Copy `.env.example` to `.env` and fill in the required values:
   - `DATABASE_URL`: Your Neon PostgreSQL connection string.
   - `GOOGLE_MAPS_API_KEY`: Your Google Maps API key.
   - `SESSION_SECRET`: A random string for session security.

4. **Database Setup**
   Push the schema to the database:
   ```bash
   cd server
   npm run db:push
   ```

5. **Run the Application**
   From the root directory:
   ```bash
   npm run dev
   ```
   This will start both the client (port 5173) and server (port 5000).

## Project Structure
- `client/`: Frontend application
- `server/`: Backend API
- `shared/`: Shared types and schemas
