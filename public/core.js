/* Hakeemi General Store — shared business logic (used by the server and the browser). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.StoreCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---------- helpers ----------
  function UserError(code, params) {
    const e = new Error(code);
    e.status = 400;
    if (params) e.params = params;
    return e;
  }
  const r2 = (n) => Math.round((Number(n) || 0) * 100) / 100;
  const pad = (n) => String(n).padStart(2, '0');
  function uid() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }
  function text(v, max) {
    return String(v == null ? '' : v).trim().slice(0, max || 120);
  }
  function num(v, opts) {
    opts = opts || {};
    if (v === '' || v == null) v = opts.def != null ? opts.def : 0;
    const n = Number(v);
    if (!Number.isFinite(n) || n < (opts.min != null ? opts.min : 0)) throw UserError('err_number');
    return r2(n);
  }
  function n0(v) {
    const n = Number(v);
    return Number.isFinite(n) ? r2(n) : 0;
  }
  function today() {
    const d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function isDate(s) {
    return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s + 'T00:00:00Z'));
  }
  function date(v) {
    const s = text(v, 10);
    return isDate(s) ? s : today();
  }
  function addDays(s, n) {
    const d = new Date(s + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  }
  function daysBetween(a, b) {
    return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5);
  }
  function nextMonth(ym) {
    let y = Number(ym.slice(0, 4)), m = Number(ym.slice(5, 7)) + 1;
    if (m > 12) { m = 1; y++; }
    return y + '-' + pad(m);
  }

  function emptyDb() {
    return {
      version: 1,
      settings: {
        storeName: 'Hakeemi General Store', currency: 'AFN', lowStock: 5,
        phone: '', address: 'Saricha Road, Anaba, Panjshir', hours: '', hesabpayLink: '', hesabpayNumber: '', ordersOpen: true,
        mapUrl: 'https://maps.google.com/?q=35.231288,69.378511'
      },
      products: [],
      sales: [],
      purchases: [],
      expenses: [],
      customers: [],
      orders: [],
      nextOrderNo: 1001
    };
  }

  function findProduct(db, id) {
    const p = db.products.find((x) => x.id === id);
    if (!p) throw UserError('err_not_found');
    return p;
  }
  function normPhone(v) {
    const s = String(v == null ? '' : v).replace(/[\s\-().]/g, '')
      .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
    if (!/^\+?\d{7,15}$/.test(s)) return '';
    const af = /^(?:\+|00)93(\d{9})$/.exec(s);
    return af ? '0' + af[1] : s;
  }
  const PAYMENTS = ['cash', 'hesabpay'];
  function reserved(db, productId) {
    let n = 0;
    for (const o of db.orders || []) {
      if (o.status !== 'new' && o.status !== 'ready') continue;
      for (const it of o.items) if (it.productId === productId) n += it.qty;
    }
    return n;
  }
  function indexOf(list, id) {
    const i = list.findIndex((x) => x.id === id);
    if (i < 0) throw UserError('err_not_found');
    return i;
  }

  // ---------- operations ----------
  const ops = {
    addProduct(db, b) {
      const name = text(b.name);
      if (!name) throw UserError('err_name_required');
      if (db.products.some((p) => p.name.toLowerCase() === name.toLowerCase())) throw UserError('err_name_exists');
      const p = {
        id: uid(),
        name,
        category: text(b.category, 60),
        unit: text(b.unit, 20),
        buyPrice: num(b.buyPrice),
        sellPrice: num(b.sellPrice),
        stock: num(b.stock),
        image: '',
        createdAt: new Date().toISOString()
      };
      db.products.push(p);
      return p;
    },
    updateProduct(db, id, b) {
      const p = findProduct(db, id);
      const name = text(b.name);
      if (!name) throw UserError('err_name_required');
      if (db.products.some((x) => x.id !== id && x.name.toLowerCase() === name.toLowerCase())) throw UserError('err_name_exists');
      const next = {
        name,
        category: text(b.category, 60),
        unit: text(b.unit, 20),
        buyPrice: num(b.buyPrice),
        sellPrice: num(b.sellPrice),
        stock: num(b.stock, { min: -1e12 })
      };
      Object.assign(p, next);
      return p;
    },
    deleteProduct(db, id) {
      const i = indexOf(db.products, id);
      if (reserved(db, id) > 0) throw UserError('err_product_in_order');
      db.products.splice(i, 1);
    },

    addSale(db, b) {
      const p = findProduct(db, b.productId);
      const qty = num(b.qty);
      if (qty <= 0) throw UserError('err_qty');
      if (qty > p.stock) throw UserError('err_stock', { n: r2(Math.max(p.stock, 0)), unit: p.unit });
      const unitPrice = num(b.unitPrice, { def: p.sellPrice });
      const s = {
        id: uid(),
        date: date(b.date),
        productId: p.id,
        productName: p.name,
        qty,
        unitPrice,
        unitCost: p.buyPrice,
        customer: text(b.customer, 80),
        note: text(b.note, 200),
        payment: PAYMENTS.includes(b.payment) ? b.payment : '',
        createdAt: new Date().toISOString()
      };
      p.stock = r2(p.stock - qty);
      db.sales.push(s);
      return s;
    },
    addSales(db, b) {
      const items = Array.isArray(b.items) ? b.items.slice(0, 200) : [];
      if (!items.length) throw UserError('err_cart_empty');
      const need = new Map();
      for (const it of items) {
        const p = findProduct(db, it.productId);
        const q = num(it.qty);
        if (q <= 0) throw UserError('err_qty');
        num(it.unitPrice, { def: p.sellPrice });
        need.set(p.id, (need.get(p.id) || 0) + q);
      }
      for (const [pid, q] of need) {
        const p = findProduct(db, pid);
        if (q > p.stock) throw UserError('err_stock_short', { name: p.name, n: r2(Math.max(p.stock, 0)) });
      }
      return items.map((it) => ops.addSale(db, {
        productId: it.productId, qty: it.qty, unitPrice: it.unitPrice,
        date: b.date, customer: b.customer, payment: b.payment, note: b.note
      }));
    },
    deleteSale(db, id) {
      const i = indexOf(db.sales, id);
      const s = db.sales[i];
      const p = db.products.find((x) => x.id === s.productId);
      if (p) p.stock = r2(p.stock + s.qty);
      db.sales.splice(i, 1);
    },

    addPurchase(db, b) {
      const p = findProduct(db, b.productId);
      const qty = num(b.qty);
      if (qty <= 0) throw UserError('err_qty');
      const unitCost = num(b.unitCost, { def: p.buyPrice });
      const before = Math.max(p.stock, 0);
      // weighted-average cost keeps profit figures honest when buy prices change
      p.buyPrice = before + qty > 0 ? r2((before * p.buyPrice + qty * unitCost) / (before + qty)) : unitCost;
      p.stock = r2(p.stock + qty);
      const rec = {
        id: uid(),
        date: date(b.date),
        productId: p.id,
        productName: p.name,
        qty,
        unitCost,
        supplier: text(b.supplier, 80),
        note: text(b.note, 200),
        createdAt: new Date().toISOString()
      };
      db.purchases.push(rec);
      return rec;
    },
    deletePurchase(db, id) {
      const i = indexOf(db.purchases, id);
      const rec = db.purchases[i];
      const p = db.products.find((x) => x.id === rec.productId);
      if (p) {
        if (p.stock < rec.qty) throw UserError('err_purchase_sold');
        p.stock = r2(p.stock - rec.qty);
      }
      db.purchases.splice(i, 1);
    },

    addExpense(db, b) {
      const amount = num(b.amount);
      if (amount <= 0) throw UserError('err_amount');
      const e = {
        id: uid(),
        date: date(b.date),
        category: text(b.category, 60) || 'other',
        amount,
        note: text(b.note, 200),
        createdAt: new Date().toISOString()
      };
      db.expenses.push(e);
      return e;
    },
    deleteExpense(db, id) {
      db.expenses.splice(indexOf(db.expenses, id), 1);
    },

    updateSettings(db, b) {
      const s = db.settings;
      if (b.hesabpayLink != null) {
        const link = text(b.hesabpayLink, 300);
        if (link && !/^https:\/\/[^\s"'<>]+$/.test(link)) throw UserError('err_link');
        s.hesabpayLink = link;
      }
      if (b.mapUrl != null) {
        const m = text(b.mapUrl, 300);
        if (m && !/^https:\/\/[^\s"'<>]+$/.test(m)) throw UserError('err_link');
        s.mapUrl = m;
      }
      if (b.storeName != null) s.storeName = text(b.storeName, 80) || s.storeName;
      if (b.currency != null) s.currency = text(b.currency, 10) || s.currency;
      if (b.lowStock != null) s.lowStock = num(b.lowStock);
      if (b.phone != null) s.phone = text(b.phone, 30);
      if (b.address != null) s.address = text(b.address, 160);
      if (b.hours != null) s.hours = text(b.hours, 80);
      if (b.hesabpayNumber != null) s.hesabpayNumber = text(b.hesabpayNumber, 30);
      if (b.ordersOpen != null) s.ordersOpen = b.ordersOpen === true || b.ordersOpen === 'true' || b.ordersOpen === 'on';
      return s;
    },

    // ----- customers & online orders -----
    addCustomer(db, b) {
      const name = text(b.name, 60);
      if (!name) throw UserError('err_name_required');
      const phone = normPhone(b.phone);
      if (!phone) throw UserError('err_phone');
      if (db.customers.some((c) => c.phone === phone)) throw UserError('err_phone_exists');
      const c = { id: uid(), name, phone, createdAt: new Date().toISOString() };
      db.customers.push(c);
      return c;
    },
    placeOrder(db, cust, b) {
      if (db.settings.ordersOpen === false) throw UserError('err_orders_closed');
      const agg = new Map();
      for (const it of (Array.isArray(b.items) ? b.items : []).slice(0, 100)) {
        const q = num(it.qty);
        if (q > 0) agg.set(String(it.productId), (agg.get(String(it.productId)) || 0) + q);
      }
      if (!agg.size) throw UserError('err_cart_empty');
      const open = db.orders.filter((o) => o.customerId === cust.id && (o.status === 'new' || o.status === 'ready')).length;
      if (open >= 5) throw UserError('err_too_many_orders');
      const items = [];
      for (const [pid, qty] of agg) {
        const p = db.products.find((x) => x.id === pid);
        if (!p) throw UserError('err_product_gone');
        const avail = r2(p.stock - reserved(db, pid));
        if (qty > avail) throw UserError('err_stock_short', { name: p.name, n: Math.max(avail, 0) });
        items.push({ productId: p.id, name: p.name, unit: p.unit, qty: r2(qty), price: p.sellPrice });
      }
      const now = new Date().toISOString();
      const o = {
        id: uid(),
        no: db.nextOrderNo++,
        customerId: cust.id,
        customerName: cust.name,
        phone: cust.phone,
        items,
        total: r2(items.reduce((a, it) => a + it.qty * it.price, 0)),
        payment: PAYMENTS.includes(b.payment) ? b.payment : 'cash',
        paid: false,
        status: 'new',
        note: text(b.note, 200),
        createdAt: now,
        updatedAt: now
      };
      db.orders.push(o);
      return o;
    },
    setOrderStatus(db, id, b) {
      const o = db.orders.find((x) => x.id === id);
      if (!o) throw UserError('err_not_found');
      const to = b.status;
      const allowed = { new: ['ready', 'done', 'cancelled'], ready: ['done', 'cancelled', 'new'] };
      if (!(allowed[o.status] || []).includes(to)) throw UserError('err_order_state');
      if (to === 'done') {
        for (const it of o.items) {
          const p = db.products.find((x) => x.id === it.productId);
          if (!p) throw UserError('err_product_gone');
          if (it.qty > p.stock) throw UserError('err_stock_short', { name: it.name, n: r2(Math.max(p.stock, 0)) });
        }
        const d = date(b.date);
        o.saleIds = o.items.map((it) => ops.addSale(db, {
          productId: it.productId, qty: it.qty, unitPrice: it.price, date: d,
          customer: o.customerName, note: '#' + o.no, payment: o.payment
        }).id);
        o.paid = true;
      }
      o.status = to;
      o.updatedAt = new Date().toISOString();
      return o;
    },
    customerCancel(db, cid, id) {
      const o = db.orders.find((x) => x.id === id && x.customerId === cid);
      if (!o) throw UserError('err_not_found');
      if (o.status !== 'new') throw UserError('err_order_state');
      o.status = 'cancelled';
      o.updatedAt = new Date().toISOString();
      return o;
    }
  };

  function publicData(db) {
    return {
      settings: db.settings,
      products: db.products,
      sales: db.sales,
      purchases: db.purchases,
      expenses: db.expenses,
      orders: db.orders,
      customers: db.customers.map((c) => ({ id: c.id, name: c.name, phone: c.phone, createdAt: c.createdAt })),
      lastBackupAt: db.lastBackupAt || null
    };
  }

  function shopData(db) {
    const s = db.settings;
    return {
      store: {
        name: s.storeName, currency: s.currency, phone: s.phone, address: s.address, hours: s.hours,
        hesabpayLink: s.hesabpayLink, hesabpayNumber: s.hesabpayNumber, ordersOpen: s.ordersOpen !== false,
        mapUrl: s.mapUrl || ''
      },
      products: db.products
        .filter((p) => p.sellPrice > 0)
        .map((p) => ({
          id: p.id, name: p.name, category: p.category, unit: p.unit, price: p.sellPrice, image: p.image || '',
          available: r2(Math.max(0, p.stock - reserved(db, p.id)))
        }))
        .sort((a, b) => a.name.localeCompare(b.name))
    };
  }

  function customerOrders(db, cid) {
    return db.orders.filter((o) => o.customerId === cid).sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  }

  function exportData(db) {
    return Object.assign({ app: 'hakeemi-store', version: 1, exportedAt: new Date().toISOString() }, publicData(db),
      { customers: db.customers, nextOrderNo: db.nextOrderNo });
  }

  function restore(db, data) {
    if (!data || !Array.isArray(data.products) || !Array.isArray(data.sales) ||
        !Array.isArray(data.purchases) || !Array.isArray(data.expenses)) {
      throw UserError('err_bad_backup');
    }
    const id = (v) => text(v, 64) || uid();
    const ts = (v) => text(v, 40);
    db.products = data.products.map((p) => ({
      id: id(p.id), name: text(p.name) || '?', category: text(p.category, 60), unit: text(p.unit, 20),
      buyPrice: n0(p.buyPrice), sellPrice: n0(p.sellPrice), stock: n0(p.stock), createdAt: ts(p.createdAt),
      image: typeof p.image === 'string' && p.image.length < 3e6 && /^(\/img\/|data:image\/)/.test(p.image) ? p.image : ''
    }));
    db.sales = data.sales.map((s) => ({
      id: id(s.id), date: date(s.date), productId: text(s.productId, 64), productName: text(s.productName) || '?',
      qty: n0(s.qty), unitPrice: n0(s.unitPrice), unitCost: n0(s.unitCost),
      customer: text(s.customer, 80), note: text(s.note, 200), createdAt: ts(s.createdAt),
      payment: PAYMENTS.includes(s.payment) ? s.payment : ''
    }));
    db.purchases = data.purchases.map((x) => ({
      id: id(x.id), date: date(x.date), productId: text(x.productId, 64), productName: text(x.productName) || '?',
      qty: n0(x.qty), unitCost: n0(x.unitCost), supplier: text(x.supplier, 80), note: text(x.note, 200), createdAt: ts(x.createdAt)
    }));
    db.expenses = data.expenses.map((e) => ({
      id: id(e.id), date: date(e.date), category: text(e.category, 60) || 'other', amount: n0(e.amount),
      note: text(e.note, 200), createdAt: ts(e.createdAt)
    }));
    db.customers = (Array.isArray(data.customers) ? data.customers : []).map((c) => ({
      id: id(c.id), name: text(c.name, 60) || '?', phone: normPhone(c.phone) || text(c.phone, 20), createdAt: ts(c.createdAt),
      auth: c.auth && typeof c.auth.salt === 'string' && typeof c.auth.hash === 'string' ? { salt: c.auth.salt.slice(0, 64), hash: c.auth.hash.slice(0, 256) } : undefined
    }));
    db.orders = (Array.isArray(data.orders) ? data.orders : []).map((o) => ({
      id: id(o.id), no: Math.round(n0(o.no)), customerId: text(o.customerId, 64), customerName: text(o.customerName, 60),
      phone: text(o.phone, 20),
      items: (Array.isArray(o.items) ? o.items : []).map((it) => ({ productId: text(it.productId, 64), name: text(it.name), unit: text(it.unit, 20), qty: n0(it.qty), price: n0(it.price) })),
      total: n0(o.total), payment: PAYMENTS.includes(o.payment) ? o.payment : 'cash', paid: !!o.paid,
      status: ['new', 'ready', 'done', 'cancelled'].includes(o.status) ? o.status : 'cancelled',
      note: text(o.note, 200), createdAt: ts(o.createdAt), updatedAt: ts(o.updatedAt), saleIds: Array.isArray(o.saleIds) ? o.saleIds.map((x) => text(x, 64)) : undefined
    }));
    db.nextOrderNo = Math.max(1001, Math.round(n0(data.nextOrderNo)), ...db.orders.map((o) => o.no + 1));
    if (data.settings && typeof data.settings === 'object') {
      const s = data.settings;
      db.settings = Object.assign(emptyDb().settings, {
        storeName: text(s.storeName, 80) || db.settings.storeName,
        currency: text(s.currency, 10) || db.settings.currency,
        lowStock: n0(s.lowStock != null ? s.lowStock : db.settings.lowStock),
        phone: text(s.phone, 30), address: text(s.address, 160), hours: text(s.hours, 80),
        hesabpayLink: /^https:\/\/[^\s"'<>]+$/.test(String(s.hesabpayLink || '')) ? text(s.hesabpayLink, 300) : '',
        hesabpayNumber: text(s.hesabpayNumber, 30), ordersOpen: s.ordersOpen !== false,
        mapUrl: /^https:\/\/[^\s"'<>]+$/.test(String(s.mapUrl || '')) ? text(s.mapUrl, 300) : ''
      });
    }
  }

  // ---------- reports ----------
  function report(db, from, to) {
    const inR = (d) => (!from || d >= from) && (!to || d <= to);
    const sales = db.sales.filter((s) => inR(s.date));
    const purchases = db.purchases.filter((x) => inR(x.date));
    const expenses = db.expenses.filter((x) => inR(x.date));

    const dates = sales.concat(purchases, expenses).map((x) => x.date).sort();
    const td = today();
    const start = from || dates[0] || td;
    let end = to || (dates.length && dates[dates.length - 1] > td ? dates[dates.length - 1] : td);
    if (end < start) end = start;
    const span = daysBetween(start, end);
    const bucket = span <= 62 ? 'day' : 'month';
    const keyOf = (d) => (bucket === 'month' ? d.slice(0, 7) : d);

    const blank = () => ({ revenue: 0, cogs: 0, expenses: 0, purchases: 0 });
    const series = new Map();
    if (span <= 3700) {
      if (bucket === 'day') for (let d = start; d <= end; d = addDays(d, 1)) series.set(d, blank());
      else for (let k = start.slice(0, 7); k <= end.slice(0, 7); k = nextMonth(k)) series.set(k, blank());
    }
    const at = (d) => {
      const k = keyOf(d);
      if (!series.has(k)) series.set(k, blank());
      return series.get(k);
    };

    let revenue = 0, cogs = 0, exp = 0, purch = 0, units = 0;
    const byProduct = new Map(), byCat = new Map();
    for (const s of sales) {
      const rv = s.qty * s.unitPrice, c = s.qty * s.unitCost;
      revenue += rv; cogs += c; units += s.qty;
      const b = at(s.date); b.revenue += rv; b.cogs += c;
      const bp = byProduct.get(s.productName) || { name: s.productName, revenue: 0, profit: 0, qty: 0 };
      bp.revenue += rv; bp.profit += rv - c; bp.qty += s.qty;
      byProduct.set(s.productName, bp);
    }
    for (const e of expenses) {
      exp += e.amount;
      at(e.date).expenses += e.amount;
      byCat.set(e.category, (byCat.get(e.category) || 0) + e.amount);
    }
    for (const x of purchases) {
      const v = x.qty * x.unitCost;
      purch += v;
      at(x.date).purchases += v;
    }

    const rows = Array.from(series.entries())
      .sort((a, b) => (a[0] < b[0] ? -1 : 1))
      .map(([key, v]) => ({
        key,
        revenue: r2(v.revenue), cogs: r2(v.cogs), expenses: r2(v.expenses), purchases: r2(v.purchases),
        profit: r2(v.revenue - v.cogs - v.expenses)
      }));

    const gross = revenue - cogs, net = gross - exp;
    return {
      from: start, to: end, bucket,
      revenue: r2(revenue), cogs: r2(cogs), gross: r2(gross), expenses: r2(exp), net: r2(net),
      purchases: r2(purch), salesCount: sales.length, expenseCount: expenses.length, units: r2(units),
      grossMargin: revenue ? r2((gross / revenue) * 100) : 0,
      netMargin: revenue ? r2((net / revenue) * 100) : 0,
      series: rows,
      byCategory: Array.from(byCat, ([category, amount]) => ({ category, amount: r2(amount) })).sort((a, b) => b.amount - a.amount),
      topProducts: Array.from(byProduct.values())
        .map((p) => ({ name: p.name, revenue: r2(p.revenue), profit: r2(p.profit), qty: r2(p.qty) }))
        .sort((a, b) => b.profit - a.profit)
    };
  }

  function stockSummary(db) {
    let cost = 0, retail = 0;
    const low = [];
    for (const p of db.products) {
      if (p.stock > 0) { cost += p.stock * p.buyPrice; retail += p.stock * p.sellPrice; }
      if (p.stock <= db.settings.lowStock) low.push(p);
    }
    low.sort((a, b) => a.stock - b.stock);
    return { cost: r2(cost), retail: r2(retail), low, count: db.products.length };
  }

  // ---------- API router shared by server and preview ----------
  const COLLECTIONS = {
    products: ['addProduct', 'updateProduct', 'deleteProduct'],
    sales: ['addSale', null, 'deleteSale'],
    purchases: ['addPurchase', null, 'deletePurchase'],
    expenses: ['addExpense', null, 'deleteExpense']
  };

  function route(db, method, path, body) {
    body = body || {};
    if (path === '/api/data' && method === 'GET') return { status: 200, body: publicData(db) };
    if (path === '/api/sales/batch' && method === 'POST') {
      ops.addSales(db, body);
      return { status: 200, changed: true, body: { data: publicData(db) } };
    }
    const om = /^\/api\/orders\/([\w-]{1,64})\/status$/.exec(path);
    if (om && method === 'POST') {
      ops.setOrderStatus(db, om[1], body);
      return { status: 200, changed: true, body: { data: publicData(db) } };
    }
    if (path === '/api/settings' && method === 'PUT') {
      ops.updateSettings(db, body);
      return { status: 200, changed: true, body: { data: publicData(db) } };
    }
    const m = /^\/api\/(\w+)(?:\/([\w-]{1,64}))?$/.exec(path);
    if (!m || !Object.prototype.hasOwnProperty.call(COLLECTIONS, m[1])) return null;
    const [add, upd, del] = COLLECTIONS[m[1]];
    const id = m[2];
    if (method === 'POST' && !id) ops[add](db, body);
    else if (method === 'PUT' && id && upd) ops[upd](db, id, body);
    else if (method === 'DELETE' && id) ops[del](db, id);
    else return null;
    return { status: 200, changed: true, body: { data: publicData(db) } };
  }

  return { emptyDb, ops, route, report, stockSummary, publicData, shopData, customerOrders, exportData, restore, normPhone, reserved, today, addDays, daysBetween, r2, UserError };
});
