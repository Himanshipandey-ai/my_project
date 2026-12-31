# QuickRide Frontend

Made with React, Vite and React Router.

## Run the project

Needs Node.js 22.22 or newer.

```
npm install
npm run dev
```

The site starts with sample data, so no backend is needed. Log in with any password:

- customer@quickride.test
- driver@quickride.test
- admin@quickride.test

The sample data and prices are made up. Changes are lost when you refresh the page.

## Folders

- `src/pages` - one file per page
- `src/components` - parts used by the pages (navbar, footer, popup, plan cards, admin tabs)
- `src/services/api.js` - all backend calls
- `src/services/demoData.js` - the sample data
- `src/utils/format.js` - shows money and dates
- `src/config.js` - page links and settings
- `src/styles/style.css` - all styles

## Connect the backend

1. In `.env`, set `VITE_API_URL` to your backend address and `VITE_USE_DEMO_DATA` to `false`.
2. Restart `npm run dev`. The backend must allow requests from the frontend (CORS).
3. Every function in `src/services/api.js` already has its real backend call. Change the paths
   there if yours are different.

What the backend should return:

- Always JSON, with the same field names as in `demoData.js`.
- Login and register: `{ token, user }`. Later requests send `Authorization: Bearer <token>`.
- Errors: status 400 or higher and `{ message: "..." }`.
- An empty `driverId` or `vehicleId` means "not assigned".

The backend must check user roles, and only save the fields a user is allowed to change.
