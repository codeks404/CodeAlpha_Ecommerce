# Markette — CodeAlpha Task 1: Simple E-commerce Store

A full-stack e-commerce store built for the CodeAlpha Full Stack Development internship.

**Stack:** React (frontend) · Express.js + Node.js (backend) · MongoDB (database) · JWT (auth)

**Features:**
- Product listing page with category filters and search
- Product detail page
- Shopping cart (persisted in browser storage)
- User registration & login (passwords hashed, JWT-protected routes)
- Order processing with server-side price/stock verification
- Order history page

---

## 1. Prerequisites

Install these on your computer first:
- [Node.js](https://nodejs.org/) (v18 or newer) — includes `npm`
- A MongoDB database. Easiest option: a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) cluster (no local install needed)

---

## 2. Get a MongoDB connection string

1. Sign up at MongoDB Atlas and create a free (M0) cluster.
2. Under **Database Access**, create a database user with a username and password.
3. Under **Network Access**, add your current IP (or `0.0.0.0/0` to allow access from anywhere — fine for a student project).
4. Click **Connect → Drivers**, and copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<username>` and `<password>` with your real credentials, and add a database name before the `?`, e.g. `.../codealpha_ecommerce?retryWrites=...`

---

## 3. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder (copy `.env.example` and rename it to `.env`), then fill it in:

```
MONGO_URI=mongodb+srv://yourUser:yourPassword@yourcluster.mongodb.net/codealpha_ecommerce?retryWrites=true&w=majority
JWT_SECRET=any_long_random_string_you_make_up
PORT=5000
```

Seed the database with sample products:

```bash
npm run seed
```

Start the backend server:

```bash
npm run dev
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
```

Leave this running in its own terminal window.

---

## 4. Frontend setup

Open a **new terminal window** (keep the backend running):

```bash
cd frontend
npm install
```

(Optional) If your backend runs on a different URL than `http://localhost:5000`, copy `.env.example` to `.env` and update `REACT_APP_API_URL`.

Start the frontend:

```bash
npm start
```

This opens `http://localhost:3000` in your browser — your store is live.

---

## 5. Try it out

1. Browse products on the home page, filter by category, or search.
2. Click a product to see its detail page, choose a quantity, and add to cart.
3. Open the cart, click **Checkout**.
4. You'll be asked to sign up / log in (create any test account).
5. Fill in a shipping address and place the order.
6. View it under **My Orders**.

---

## 6. Project structure

```
CodeAlpha_Ecommerce/
├── backend/
│   ├── config/db.js          # MongoDB connection
│   ├── models/                # User, Product, Order schemas
│   ├── routes/                # auth, products, orders endpoints
│   ├── middleware/authMiddleware.js  # JWT route protection
│   ├── seed.js                # sample product data
│   └── server.js              # app entry point
└── frontend/
    └── src/
        ├── api/api.js          # fetch wrapper for backend calls
        ├── context/            # Auth & Cart state (React Context)
        ├── components/         # Header, Footer, ProtectedRoute
        └── pages/               # Home, ProductDetail, Cart, Checkout, Orders, Login, Register
```

---

## 7. Submitting for CodeAlpha

1. Create a GitHub repo named `CodeAlpha_Ecommerce` and push this code.
   ```bash
   git init
   git add .
   git commit -m "Initial commit - CodeAlpha E-commerce Store"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
   **Important:** make sure `.env` is in `.gitignore` (already set up) so you don't leak your database password.
2. Record a short video walking through the app (browse → cart → checkout → order history) and post it on LinkedIn tagging @CodeAlpha, with the GitHub link.
3. Submit through the form shared in your WhatsApp group.

---

## 8. Possible next steps (optional, for a stronger submission)

- Deploy the backend (Render or Railway) and frontend (Vercel or Netlify) so you can share a live link, not just code.
- Add an admin page to add/edit products through the UI instead of the seed script.
- Add product reviews or ratings.
