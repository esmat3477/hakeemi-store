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
