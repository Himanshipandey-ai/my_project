# QuickRide Backend

Made with Node.js, Express and MongoDB (Mongoose).

## Run the project

Needs Node.js 20.19 or newer, and MongoDB running on your computer (or a free MongoDB Atlas database).

1. Copy `.env.example` and name the copy `.env`. Change `JWT_SECRET`. For Atlas, also change `MONGO_URI`.
2. Run:

```
npm install
npm run seed
npm run dev
```

`npm run seed` is needed only once. It adds these users, all with the password `demo123`:

- admin@quickride.test
- customer@quickride.test
- driver@quickride.test

They are for practice only. Do not use them on a live website.

## Connect the frontend

1. In the frontend's `.env`, set `VITE_USE_DEMO_DATA=false`.
2. Restart the frontend with `npm run dev`, and log in again.

On a Mac, port 5000 may be busy because of AirPlay. If so, change `PORT` in this `.env` and
`VITE_API_URL` in the frontend's `.env`.

## Folders

- `server.js` - starts the server and joins everything together
- `routes` - which address runs which function
- `controllers` - the functions that do the work
- `models` - what is saved in MongoDB
- `middleware` - checks the login and the role
- `utils` - the plans and the login token
- `config/db.js` - connects to MongoDB
- `seed.js` - adds the first users and vehicles

## How a request works

Example: a customer opens their dashboard.

1. React calls `GET /api/subscriptions/my` and sends the login token.
2. `routes/subscriptionRoutes.js` first runs `protect` (is the user logged in?) and `allowRole` (is it a customer?).
3. Then it runs `getMySubscriptions` in `controllers/subscriptionController.js`.
4. That function uses `models/Subscription.js` to read MongoDB, and sends the result back as JSON.

## APIs

All addresses start with `/api`.

| Who | Method and address |
|---|---|
| Everyone | `GET /plans`, `POST /auth/register`, `POST /auth/login` |
| Any logged-in user | `PUT /users/profile` |
| Customer | `POST /subscriptions`, `GET /subscriptions/my`, `GET /subscriptions/:id`, `PUT /subscriptions/:id`, `PATCH /subscriptions/:id/cancel` |
| Customer | `GET /payments/my`, `POST /payments/simulate` |
| Driver | `GET /drivers/me`, `GET /drivers/me/subscriptions` |
| Admin | `GET /admin/subscriptions`, `PUT /admin/subscriptions/:id/assign`, `GET /admin/payments`, `GET /admin/users` |
| Admin | `GET`, `POST /admin/drivers`, `PUT`, `DELETE /admin/drivers/:id` |
| Admin | `GET`, `POST /admin/vehicles`, `PUT`, `DELETE /admin/vehicles/:id` |

## Good to know

- Drivers added by the admin log in with the `DRIVER_PASSWORD` from `.env`.
- Payments are only simulated.
- A subscription stays "active" after its end date. Nothing ends it automatically.
