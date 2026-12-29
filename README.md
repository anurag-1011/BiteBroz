# BiteBroz

A food ordering web app. Customers sign up, browse and search restaurants, fill a cart and place a cash-on-delivery order.

**Stack:** React 18, Redux Toolkit, React Router and Tailwind CSS, built with Parcel. Node.js, Express and MongoDB (Mongoose) on the server, with JWT login.

## Run it locally

You need Node.js 20.19 or later and a MongoDB database, local or on Atlas.

```bash
# 1. API, on http://localhost:5000
cd eatzy-backend
npm install
cp .env.example .env      # then fill in MONGO_URI and JWT_SECRET
npm run seed              # loads sample restaurants, deleting any already in that database
npm start

# 2. Website, on http://localhost:1234 (in a second terminal, from the project root)
npm install
npm start
```

To build the website for an API hosted elsewhere, set its address first: `API_URL=https://your-api.example.com npm run build`.

## Tests

`npm test` runs the API tests. They need no database.

## API

| Method | Path | Login | What it does |
|---|---|---|---|
| POST | `/api/auth/signup` | | Create an account; returns a token |
| POST | `/api/auth/login` | | Log in; returns a token |
| GET | `/api/auth/me` | yes | The logged-in user |
| GET | `/api/restaurants` | | List, with `page`, `limit`, `sortBy`, `sortOrder` |
| GET | `/api/restaurants/search?query=` | | Search by name or cuisine |
| GET | `/api/restaurants/filter?minRating=` | | Filter by rating |
| GET | `/api/restaurants/:id` | | One restaurant with its menu |
| GET, POST, DELETE | `/api/cart` | yes | Read, add to or empty the cart |
| PUT, DELETE | `/api/cart/:menuItemId` | yes | Change a quantity or remove an item |
| POST | `/api/orders/checkout` | yes | Turn the cart into an order |
| GET | `/api/orders` | yes | Past orders |

Send the token as `Authorization: Bearer <token>`.

## Not built yet

- Online payment. Orders are cash on delivery.
- The delivery address picked in the cart is not saved with the order.
- The contact form and the support chat are screens only; nothing is sent.

## Credits

A four-member university project, based on [Tastio](https://github.com/shikhayadavv/Tastio---A-Food-Ordering-App) by Shikha Yadav.
