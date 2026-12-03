# Ronny's Cakes & Pastries backend

## Setup
1. Install Node.js.
2. Open a VS Code terminal in this project and run `cd backend`.
3. Run `npm install`.
4. Copy `.env.example` to a new file named `.env`.
5. Replace the sample MONGODB_URI with your real MongoDB Atlas connection string.
6. Run `npm run dev`.
7. Visit `http://localhost:5000/api/health`. It should show `status: ok` and `database: connected`.

The website is served at `http://localhost:5000`.

## API
- `GET /api/health` — backend and database status.
- `POST /api/orders` — saves an order in MongoDB.
- `GET /api/orders` — lists recent orders; protect this endpoint before public deployment.
