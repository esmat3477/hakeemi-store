# Hakeemi General Store

Shop management and online ordering web app for a general store.

**Owner dashboard:** picture-based selling, customer orders, products with photos, buying stock, expenses, and profit/loss reports with graphs.
**Customer shop:** browse products, sign up with name + phone, order for pickup at the shop, pay cash or with HesabPay.

Dari and English. Prices in AFN.

## Run

```
npm start
```

- Node.js 18 or newer. No dependencies.
- Listens on `PORT` (default `3000`).
- Data is stored in `DATA_DIR` (default `./data`): `db.json` and product pictures in `images/`.
  Point `DATA_DIR` at persistent storage, and download a backup from Settings regularly.

## First start

Open the site and create the owner password. Customers use the same address to shop; the owner signs in at `/#owner`.
Optional: set `SETUP_CODE` so only someone with that code can create the owner password.

## Version 2.0.0

- Safer: max 5 open orders per customer, sign-up limit per address, products in open orders cannot be deleted, optional `SETUP_CODE`.
- Afghan phone numbers match in any format (+93 / 0093 / 07…).
- Backup reminder on the home screen when the last backup is older than 7 days.
- Sound + message for new orders; customers' "My orders" refreshes by itself.
- Fixes: empty units no longer show "pcs", centered picture placeholders, cleaner phone header, empty-chart state, larger restore files.
