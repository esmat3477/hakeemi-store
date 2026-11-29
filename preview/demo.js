/* Preview-only: in-memory API with sample data. Not part of the deployed app. */
(function () {
  'use strict';
  const Core = window.StoreCore;
  const db = Core.emptyDb();
  const O = Core.ops;
  Object.assign(db.settings, { phone: '0700 000 000', hours: '7:00 – 20:00', hesabpayNumber: '0700 000 000' });

  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const pick = (a) => a[Math.floor(rnd() * a.length)];

  // ---- simple drawn product pictures ----
  function art(kind, c1, c2, bg, label) {
    const txt = (y, size) => `<text x="100" y="${y}" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${size}" fill="#fff" text-anchor="middle">${label}</text>`;
    const shapes = {
      sack: `<path d="M57 62Q48 46 70 40L130 40Q152 46 143 62L156 164Q157 178 141 178L59 178Q43 178 44 164Z" fill="${c1}" stroke="#0000001a" stroke-width="2"/><path d="M84 44Q100 30 116 44" stroke="#8b6b3d" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="46" y="102" width="108" height="34" fill="${c2}"/>${txt(125, 17)}`,
      bottle: `<rect x="87" y="26" width="26" height="16" rx="3" fill="${c2}"/><path d="M90 42h20v12q24 10 24 34v80q0 10-10 10h-48q-10 0-10-10v-80q0-24 24-34z" fill="${c1}"/><rect x="74" y="70" width="6" height="92" rx="3" fill="#ffffff55"/><rect x="66" y="106" width="68" height="40" rx="4" fill="${c2}"/>${txt(131, 15)}`,
      heap: `<path d="M44 122Q100 30 156 122Z" fill="${c1}"/><g fill="#00000018"><circle cx="90" cy="88" r="3"/><circle cx="110" cy="96" r="3"/><circle cx="98" cy="108" r="3"/><circle cx="120" cy="112" r="3"/><circle cx="78" cy="110" r="3"/></g><path d="M30 120h140q-8 52-70 54q-62-2-70-54z" fill="${c2}"/>${txt(152, 16)}`,
      eggs: `<rect x="24" y="72" width="152" height="92" rx="14" fill="${c2}"/>${[0, 1, 2].map((i) => [0, 1].map((j) => `<ellipse cx="${55 + i * 45}" cy="${99 + j * 38}" rx="17" ry="21" fill="${c1}"/><ellipse cx="${50 + i * 45}" cy="${92 + j * 38}" rx="5" ry="7" fill="#ffffff88"/>`).join('')).join('')}`,
      box: `<path d="M55 46l18-12h90l-18 12z" fill="${c1}"/><path d="M55 46l18-12h90l-18 12z" fill="#ffffff40"/><path d="M145 46l18-12v122l-18 12z" fill="${c1}"/><path d="M145 46l18-12v122l-18 12z" fill="#00000030"/><rect x="55" y="46" width="90" height="122" fill="${c1}"/><rect x="55" y="94" width="90" height="36" fill="${c2}"/>${txt(118, 15)}`,
      tube: `<path d="M38 82L150 72L150 128L38 118Z" fill="${c1}"/><rect x="28" y="80" width="12" height="40" rx="2" fill="${c2}"/><rect x="150" y="86" width="24" height="28" rx="4" fill="${c2}"/><path d="M60 96L140 90V110L60 104Z" fill="${c2}"/>`,
      soap: `<rect x="38" y="78" width="124" height="68" rx="30" fill="${c1}"/><rect x="58" y="96" width="84" height="32" rx="16" fill="#ffffff55"/>${txt(118, 15)}<circle cx="150" cy="66" r="10" fill="#ffffffcc" stroke="#00000014"/><circle cx="168" cy="50" r="6" fill="#ffffffcc" stroke="#00000014"/><circle cx="44" cy="62" r="7" fill="#ffffffcc" stroke="#00000014"/>`
    };
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="${bg}"/><ellipse cx="100" cy="180" rx="70" ry="8" fill="#0000000f"/>${shapes[kind]}</svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  const items = [
    ['Rice (Sela) 5 kg', 'Food', 'bag', 850, 980, 14, art('sack', '#f3ead3', '#15803d', '#ecfdf5', 'RICE')],
    ['Flour 20 kg', 'Food', 'bag', 1350, 1500, 8, art('sack', '#f8f6f0', '#1d4ed8', '#eff6ff', 'FLOUR')],
    ['Sugar', 'Food', 'kg', 75, 90, 30, art('heap', '#f8fafc', '#94a3b8', '#f1f5f9', 'SUGAR')],
    ['Cooking oil 5 L', 'Food', 'bottle', 720, 820, 10, art('bottle', '#facc15', '#b45309', '#fefce8', 'OIL')],
    ['Lentils', 'Food', 'kg', 95, 120, 18, art('heap', '#f97316', '#9a3412', '#fff7ed', 'DAL')],
    ['Eggs (tray of 30)', 'Food', 'tray', 270, 320, 12, art('eggs', '#fde7c8', '#a8a29e', '#fafaf9', '')],
    ['Green tea 500 g', 'Drinks', 'pack', 160, 210, 16, art('box', '#16a34a', '#14532d', '#f0fdf4', 'GREEN TEA')],
    ['Black tea 500 g', 'Drinks', 'pack', 180, 230, 12, art('box', '#b91c1c', '#111827', '#fef2f2', 'BLACK TEA')],
    ['Soft drink 1.5 L', 'Drinks', 'bottle', 45, 65, 40, art('bottle', '#7f1d1d', '#dc2626', '#fef2f2', 'COLA')],
    ['Washing powder 1 kg', 'Household', 'pack', 110, 140, 14, art('box', '#2563eb', '#f59e0b', '#eff6ff', 'WASH')],
    ['Soap bar', 'Household', 'pcs', 20, 30, 40, art('soap', '#f9a8d4', '#be185d', '#fdf2f8', 'SOAP')],
    ['Toothpaste', 'Personal care', 'pcs', 55, 75, 16, art('tube', '#e0f2fe', '#0284c7', '#f0f9ff', '')]
  ];
  const td = Core.today();
  const start = Core.addDays(td, -75);
  const products = items.map(([name, category, unit, buy, sell]) => O.addProduct(db, { name, category, unit, buyPrice: buy, sellPrice: sell, stock: 0 }));
  products.forEach((p, i) => { p.image = items[i][6]; });
  products.forEach((p, i) => O.addPurchase(db, { productId: p.id, qty: items[i][5] * 6, unitCost: items[i][3], date: start, supplier: 'Kabul wholesale' }));

  const people = [['Ahmad', '0700123456'], ['Mariam', '0799555210'], ['Karim', '0788420017'], ['Zahra', '0766301122']].map(([name, phone]) => O.addCustomer(db, { name, phone }));
  const pw = new Map(people.map((c) => [c.id, '1234']));

  function order(cust, lines, payment, when, status) {
    try {
      const o = O.placeOrder(db, cust, { items: lines.map(([i, q]) => ({ productId: products[i].id, qty: q })), payment });
      o.createdAt = o.updatedAt = new Date(when + 'T' + String(9 + Math.floor(rnd() * 9)).padStart(2, '0') + ':' + String(Math.floor(rnd() * 60)).padStart(2, '0') + ':00').toISOString();
      if (status !== 'new') O.setOrderStatus(db, o.id, { status, date: when });
      return o;
    } catch (_) { return null; }
  }

  for (let d = Core.addDays(start, 1); d <= td; d = Core.addDays(d, 1)) {
    const n = 22 + Math.floor(rnd() * 18);
    for (let k = 0; k < n; k++) {
      const p = products[Math.floor(rnd() * products.length)];
      const qty = p.unit === 'bag' || p.unit === 'tray' ? 1 : 1 + Math.floor(rnd() * 3);
      try { O.addSale(db, { productId: p.id, qty, date: d, payment: rnd() < 0.8 ? 'cash' : 'hesabpay' }); } catch (_) { /* out of stock */ }
    }
    if (rnd() < 0.3 && Core.daysBetween(d, td) > 1) {
      order(pick(people), [[Math.floor(rnd() * 12), 1], [Math.floor(rnd() * 12), 2]], rnd() < 0.5 ? 'cash' : 'hesabpay', d, rnd() < 0.9 ? 'done' : 'cancelled');
    }
    if (new Date(d + 'T00:00:00Z').getUTCDay() === 6 && Core.daysBetween(d, td) > 6) {
      products.forEach((p, i) => {
        if (p.stock < items[i][5] * 2) {
          const drift = 1 + (rnd() - 0.4) * 0.06;
          O.addPurchase(db, { productId: p.id, qty: items[i][5] * 4, unitCost: Math.round(items[i][3] * drift), date: d, supplier: pick(['Kabul wholesale', 'Mandawi traders', 'Herat supply']) });
        }
      });
    }
    const day = d.slice(8, 10);
    if (day === '01') {
      O.addExpense(db, { category: 'rent', amount: 18000, date: d, note: 'Shop rent' });
      O.addExpense(db, { category: 'salaries', amount: 15000, date: d, note: 'Shop assistant' });
    }
    if (day === '10') O.addExpense(db, { category: 'electricity', amount: 2400 + Math.round(rnd() * 600), date: d });
    if (day === '20') O.addExpense(db, { category: 'taxes', amount: 1500, date: d, note: 'Municipality fee' });
    if (rnd() < 0.18) O.addExpense(db, { category: 'transport', amount: 300 + Math.round(rnd() * 500), date: d, note: 'Delivery' });
    if (rnd() < 0.05) O.addExpense(db, { category: 'supplies', amount: 400 + Math.round(rnd() * 600), date: d, note: 'Bags & receipts' });
  }
  // open orders waiting for the owner
  order(people[2], [[0, 1], [3, 1], [8, 4]], 'cash', Core.addDays(td, -1), 'ready');
  order(people[0], [[1, 1], [2, 3], [7, 2]], 'cash', td, 'new');
  order(people[1], [[5, 1], [10, 4], [11, 2]], 'hesabpay', td, 'new');

  const json = (x) => JSON.parse(JSON.stringify(x));
  const err = (code, status) => { const e = new Error(code); e.status = status || 400; return e; };

  window.DemoAPI = {
    owner: true,
    customerId: null,
    async call(method, path, body) {
      await new Promise((r) => setTimeout(r, 40));
      const b = body ? json(body) : {};
      const me = db.customers.find((c) => c.id === this.customerId) || null;
      if (path === '/api/status') {
        return { setup: true, owner: this.owner, storeName: db.settings.storeName, customer: me ? { id: me.id, name: me.name, phone: me.phone } : null, newOrders: db.orders.filter((o) => o.status === 'new').length };
      }
      if (path === '/api/shop') return json(Core.shopData(db));
      if (path === '/api/login') { this.owner = true; return { ok: true }; }
      if (path === '/api/logout') { this.owner = false; return { ok: true }; }
      if (path === '/api/password') return { ok: true };
      if (path === '/api/c/signup') {
        if (String(b.password || '').length < 4) throw err('err_pin_short');
        const c = O.addCustomer(db, b); pw.set(c.id, String(b.password)); this.customerId = c.id;
        return { customer: { id: c.id, name: c.name, phone: c.phone } };
      }
      if (path === '/api/c/login') {
        const c = db.customers.find((x) => x.phone === Core.normPhone(b.phone));
        if (!c || pw.get(c.id) !== String(b.password || '')) throw err('err_wrong_login', 401);
        this.customerId = c.id;
        return { customer: { id: c.id, name: c.name, phone: c.phone } };
      }
      if (path.startsWith('/api/c/')) {
        if (!me) throw err('unauthorized', 401);
        if (path === '/api/c/logout') { this.customerId = null; return { ok: true }; }
        if (path === '/api/c/orders' && method === 'GET') return json({ orders: Core.customerOrders(db, me.id) });
        if (path === '/api/c/orders' && method === 'POST') {
          const order = O.placeOrder(db, me, b);
          return json({ order, orders: Core.customerOrders(db, me.id), shop: Core.shopData(db) });
        }
        const cm = /^\/api\/c\/orders\/([\w-]+)\/cancel$/.exec(path);
        if (cm) { O.customerCancel(db, me.id, cm[1]); return json({ orders: Core.customerOrders(db, me.id), shop: Core.shopData(db) }); }
        throw err('err_not_found', 404);
      }
      if (!this.owner) throw err('unauthorized', 401);
      if (path === '/api/backup') return json(Core.exportData(db));
      if (path === '/api/restore') { Core.restore(db, b); return json({ data: Core.publicData(db) }); }
      const isProductWrite = (method === 'POST' && path === '/api/products') || (method === 'PUT' && /^\/api\/products\/[\w-]+$/.test(path));
      const imageData = isProductWrite ? b.imageData : null;
      const drop = isProductWrite && b.removeImage;
      delete b.imageData; delete b.removeImage;
      const out = Core.route(db, method, path, b);
      if (!out) throw err('err_not_found', 404);
      if (isProductWrite) {
        const id = method === 'POST' ? db.products[db.products.length - 1].id : path.split('/').pop();
        const p = db.products.find((x) => x.id === id);
        if (p && imageData) p.image = imageData; else if (p && drop) p.image = '';
        return json({ data: Core.publicData(db) });
      }
      return json(out.body);
    }
  };
})();
