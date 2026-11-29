/* Hakeemi General Store — browser app (owner dashboard + customer shop) */
(function () {
  'use strict';
  const Core = window.StoreCore;
  const app = document.getElementById('app');
  const DEMO = !!window.DemoAPI;

  // ================= translations =================
  const I18N = {
    en: {
      tagline: 'Shop money & stock', home: 'Home', sell: 'Sell', orders: 'Orders', products: 'Products', purchases: 'Buy stock',
      expenses: 'Expenses', settings: 'Settings', sales: 'Sales list', logout: 'Log out', reports: 'Reports',
      today_sales: "Today's sales", today_profit: "Today's profit", today_loss: "Today's loss", after_costs: 'after goods & expenses',
      new_orders: 'New orders', tap_to_open: 'Tap to open', act_sell: 'Sell', act_orders: 'Orders', act_buy: 'Buy stock',
      act_expense: 'Add expense', act_products: 'Products', act_shop: 'Online shop',
      p_today: 'Today', p_week: 'Last 7 days', p_month: 'This month', p_lastmonth: 'Last month', p_30d: 'Last 30 days', p_year: 'This year', p_all: 'All time', p_custom: 'Custom',
      from: 'From', to: 'To', showing: 'Showing {from} → {to}',
      revenue: 'Sales revenue', cogs: 'Cost of goods sold', cogs_hint: 'What the sold items cost you',
      gross: 'Gross profit', net_profit: 'Net profit', net_loss: 'Net loss', net_profit_loss: 'Net profit / loss',
      margin_word: 'margin', stock_value: 'Stock value', retail_value: 'At selling price',
      n_sales: '{n} sales', n_entries: '{n} entries', n_products: '{n} products', n_customers: '{n} customers', total_costs: 'Costs (goods + expenses)',
      chart_pl: 'Profit & loss over time', chart_exp: 'Expenses by category', chart_top: 'Most profitable products',
      by_day: 'by day', by_month: 'by month', units_sold: 'Units sold',
      statement: 'Profit & loss statement', op_expenses: 'Shop expenses', stock_bought: 'Stock bought in this period (paid to suppliers)',
      low_stock: 'Running low', low_none: 'All products are well stocked.', out: 'Sold out', left: '{n} left',
      no_expenses: 'No expenses in this period.', no_sales: 'No sales in this period.', no_rows: 'Nothing recorded yet.',
      no_products_yet: 'Add your first product to start.', no_match: 'Nothing found.',
      add_product: 'Add product', edit_product: 'Edit product', name: 'Name', category: 'Category', unit: 'Unit',
      buy_price: 'Buy price', sell_price: 'Sell price', opening_stock: 'How many you have now', stock_now: 'Stock now', stock: 'Stock', margin: 'Profit each',
      save_changes: 'Save changes', cancel: 'Cancel', search: 'Search…', all: 'All',
      ph_product: 'e.g. Rice 5 kg', ph_category: 'e.g. Food', ph_unit: 'pcs, kg, bag…',
      photo: 'Photo', add_photo: 'Add photo', change_photo: 'Change photo', remove_photo: 'Remove photo',
      tap_to_add: 'Tap a product to sell it', ticket: 'This sale', ticket_empty: 'Tap products on the left to add them',
      complete_sale: 'Complete sale', clear: 'Clear', product: 'Product', choose_product: 'Choose a product…', qty: 'Quantity',
      unit_price: 'Price each', unit_cost: 'Cost each', date: 'Date', customer: 'Customer', supplier: 'Supplier', note: 'Note', optional: 'optional',
      total: 'Total', profit: 'Profit', in_stock: '{n} {unit} in stock', payment: 'Payment', pay_cash: 'Cash', pay_hesabpay: 'HesabPay',
      record_purchase: 'Buy stock', purchase_hint: 'Stock goes up and the average buy price updates by itself.',
      add_expense: 'Add expense', amount: 'Amount', custom_category: 'Name (optional)',
      cat_rent: 'Rent', cat_salaries: 'Salaries', cat_electricity: 'Electricity & water', cat_transport: 'Transport', cat_taxes: 'Taxes & fees',
      cat_maintenance: 'Repairs', cat_supplies: 'Shop supplies', cat_other: 'Other',
      delete: 'Delete', sure: 'Sure?', edit: 'Edit',
      sale_saved: 'Sale saved', purchase_saved: 'Saved. Stock updated', expense_saved: 'Expense saved',
      product_saved: 'Product saved', deleted: 'Deleted', saved: 'Saved', order_updated: 'Order updated',
      of_active: 'To do', of_new: 'New', of_ready: 'Ready', of_done: 'Picked up', of_cancelled: 'Cancelled', of_all: 'All',
      ord_new: 'New', ord_ready: 'Ready for pickup', ord_done: 'Picked up', ord_cancelled: 'Cancelled',
      mark_ready: 'Ready for pickup', mark_done: 'Picked up & paid', mark_cancel: 'Cancel order', paid: 'Paid',
      no_orders: 'No orders here.', new_order_toast: 'New order received!', orders_off_owner: 'Online orders are switched off. Turn them on in Settings.',
      store_settings: 'Store', store_name: 'Store name', currency: 'Currency', low_stock_level: 'Warn me when stock is at or below',
      shop_info: 'Online shop', shop_phone: 'Shop phone', shop_address: 'Address', shop_hours: 'Opening hours',
      map_link: 'Map link (Google Maps)', show_map: 'Show on map',
      orders_open: 'Accept online orders', hp_link: 'HesabPay payment link', hp_number: 'HesabPay number',
      hp_hint: 'Customers who choose HesabPay see this link and number.',
      change_password: 'Change password', current_password: 'Current password', new_password: 'New password', password: 'Password', confirm_password: 'Repeat password',
      backup: 'Backup', backup_hint: 'Download a backup every week and keep it safe. Restoring a file replaces all current data.',
      download_backup: 'Download backup', restore_backup: 'Restore from file', restored: 'Backup restored', password_changed: 'Password changed',
      sign_in: 'Sign in', setup_title: 'Set up your store', setup_hint: 'Create the owner password. Only you can open the dashboard with it.',
      create: 'Create & open', login_hint: 'Enter the owner password.', back_shop: 'Back to the shop',
      // customer shop
      s_tagline: 'Order online, pick up at the shop', s_welcome: 'Welcome to {name}', s_pay_line: 'Pay cash or with HesabPay',
      step1: 'Choose', step2: 'Order', step3: 'Pick up & pay', s_search: 'Search products…',
      add: 'Add', view_cart: 'View cart', items_n: '{n} items', continue_shopping: 'Continue shopping', back: 'Back',
      your_cart: 'Your cart', cart_empty: 'Your cart is empty', start_shopping: 'Start shopping',
      how_pay: 'How will you pay?', cash_desc: 'Pay cash when you pick up', hp_desc: 'Pay from your phone',
      place_order: 'Send order', note_shop: 'Message to the shop', ordering_as: 'Ordering as {name} · {phone}',
      who_are_you: 'Your details', auth_why: 'So the shop knows who is coming to pick up the order.',
      new_customer: 'New customer', have_account: 'I have an account', your_name: 'Your name', phone: 'Phone number',
      pin: 'Password (at least 4)', create_account: 'Create account', signin: 'Sign in', signout: 'Sign out',
      my_orders: 'My orders', hello: 'Hello, {name}', account_created: 'Welcome, {name}!',
      order_received: 'Order sent!', order_next: 'The shop will prepare it. Come to the shop and show this number:',
      pay_cash_on_pickup: 'Pay {total} in cash when you pick it up.',
      pay_now_hp: 'Pay {total} with HesabPay. Write #{n} as the note.', pay_hp_btn: 'Pay with HesabPay', hp_ask_shop: 'Call the shop for the HesabPay number.',
      step_new: 'Received', step_ready: 'Ready', step_done: 'Picked up', cancel_order: 'Cancel order', refresh: 'Refresh',
      owner_signin: 'Shop owner', back_dashboard: 'Back to dashboard', orders_closed_note: 'Online orders are closed right now. You can still see prices.',
      order_placed_toast: 'Order sent to the shop', no_my_orders: 'You have no orders yet.', order_cancelled: 'Order cancelled',
      demo_banner: 'Preview with sample data. Nothing is saved.', demo_owner: 'Owner view', demo_customer: 'Customer view',
      // errors
      err_password_short: 'Password must be at least 6 characters', err_pin_short: 'Password must be at least 4 characters',
      err_password_match: 'Passwords do not match', err_wrong_password: 'Wrong password', err_wrong_login: 'Wrong phone number or password',
      err_too_many: 'Too many tries. Wait 15 minutes.', err_name_required: 'Please write a name', err_name_exists: 'A product with this name already exists',
      err_number: 'Please enter correct numbers', err_qty: 'Quantity must be more than 0', err_amount: 'Amount must be more than 0',
      err_stock: 'Only {n} {unit} in stock', err_stock_short: 'Only {n} left of {name}', err_not_found: 'Not found',
      err_purchase_sold: 'Cannot delete: some of this stock is already sold', err_bad_backup: 'This is not a backup file',
      err_link: 'The link must start with https://', err_image: 'This picture cannot be used', err_cart_empty: 'Add at least one product',
      err_product_gone: 'A product in this order no longer exists', err_order_state: 'This order cannot be changed now',
      err_orders_closed: 'The shop is not taking online orders right now', err_phone: 'Write a correct phone number',
      err_phone_exists: 'This phone number already has an account. Use “I have an account”.',
      server_error: 'Something went wrong. Please try again.', offline: 'No connection to the server', unauthorized: 'Please sign in again',
      unit_pcs: 'pcs', err_product_in_order: 'This product is in an open order. Finish or cancel that order first.',
      err_too_many_orders: 'You already have 5 open orders. Please wait until the shop handles them.',
      err_setup_code: 'Wrong setup code', setup_code: 'Setup code', backup_never: 'You have never downloaded a backup.',
      backup_due: 'Your last backup was {n} days ago.', backup_now: 'Download backup now', version: 'Version {v}'
    },
    fa: {
      tagline: 'پول و موجودی دکان', home: 'خانه', sell: 'فروش', orders: 'فرمایش‌ها', products: 'اجناس', purchases: 'خرید جنس',
      expenses: 'مصارف', settings: 'تنظیمات', sales: 'لست فروشات', logout: 'خروج', reports: 'گزارش‌ها',
      today_sales: 'فروش امروز', today_profit: 'مفاد امروز', today_loss: 'ضرر امروز', after_costs: 'بعد از قیمت جنس و مصارف',
      new_orders: 'فرمایش‌های جدید', tap_to_open: 'برای دیدن بزنید', act_sell: 'فروش', act_orders: 'فرمایش‌ها', act_buy: 'خرید جنس',
      act_expense: 'ثبت مصرف', act_products: 'اجناس', act_shop: 'دکان آنلاین',
      p_today: 'امروز', p_week: '۷ روز گذشته', p_month: 'این ماه', p_lastmonth: 'ماه گذشته', p_30d: '۳۰ روز گذشته', p_year: 'امسال', p_all: 'همه', p_custom: 'دلخواه',
      from: 'از', to: 'تا', showing: 'نمایش {from} ← {to}',
      revenue: 'عاید فروش', cogs: 'قیمت خرید اجناس فروخته‌شده', cogs_hint: 'اجناس فروخته‌شده برای شما چند تمام شد',
      gross: 'مفاد ناخالص', net_profit: 'مفاد خالص', net_loss: 'ضرر خالص', net_profit_loss: 'مفاد / ضرر خالص',
      margin_word: 'مفاد', stock_value: 'ارزش موجودی', retail_value: 'به قیمت فروش',
      n_sales: '{n} فروش', n_entries: '{n} مورد', n_products: '{n} جنس', n_customers: '{n} مشتری', total_costs: 'هزینه‌ها (جنس + مصارف)',
      chart_pl: 'مفاد و ضرر در طول زمان', chart_exp: 'مصارف بر اساس کتگوری', chart_top: 'پرمفادترین اجناس',
      by_day: 'روزانه', by_month: 'ماهانه', units_sold: 'تعداد فروخته‌شده',
      statement: 'حساب مفاد و ضرر', op_expenses: 'مصارف دکان', stock_bought: 'جنس خریداری‌شده در این دوره (پرداخت به فروشنده‌ها)',
      low_stock: 'رو به ختم', low_none: 'موجودی همه اجناس کافی است.', out: 'تمام شد', left: '{n} باقی',
      no_expenses: 'در این دوره مصرفی ثبت نشده.', no_sales: 'در این دوره فروشی ثبت نشده.', no_rows: 'هنوز چیزی ثبت نشده.',
      no_products_yet: 'برای شروع، اولین جنس خود را اضافه کنید.', no_match: 'چیزی پیدا نشد.',
      add_product: 'افزودن جنس', edit_product: 'ویرایش جنس', name: 'نام', category: 'کتگوری', unit: 'واحد',
      buy_price: 'قیمت خرید', sell_price: 'قیمت فروش', opening_stock: 'حالا چند دانه دارید', stock_now: 'موجودی فعلی', stock: 'موجودی', margin: 'مفاد فی دانه',
      save_changes: 'ذخیره تغییرات', cancel: 'لغو', search: 'جستجو…', all: 'همه',
      ph_product: 'مثلاً برنج ۵ کیلو', ph_category: 'مثلاً خوراکه', ph_unit: 'دانه، کیلو، بوری…',
      photo: 'عکس', add_photo: 'افزودن عکس', change_photo: 'تغییر عکس', remove_photo: 'حذف عکس',
      tap_to_add: 'برای فروش، روی جنس بزنید', ticket: 'این فروش', ticket_empty: 'روی اجناس بزنید تا اضافه شوند',
      complete_sale: 'ثبت فروش', clear: 'پاک کردن', product: 'جنس', choose_product: 'یک جنس انتخاب کنید…', qty: 'تعداد',
      unit_price: 'قیمت فی دانه', unit_cost: 'قیمت خرید فی دانه', date: 'تاریخ', customer: 'مشتری', supplier: 'فروشنده', note: 'یادداشت', optional: 'اختیاری',
      total: 'مجموع', profit: 'مفاد', in_stock: '{n} {unit} موجود', payment: 'پرداخت', pay_cash: 'نقد', pay_hesabpay: 'حساب‌پی',
      record_purchase: 'خرید جنس', purchase_hint: 'موجودی زیاد می‌شود و اوسط قیمت خرید خودش به‌روز می‌شود.',
      add_expense: 'ثبت مصرف', amount: 'مبلغ', custom_category: 'نام (اختیاری)',
      cat_rent: 'کرایه', cat_salaries: 'معاشات', cat_electricity: 'برق و آب', cat_transport: 'ترانسپورت', cat_taxes: 'مالیات و فیس',
      cat_maintenance: 'ترمیمات', cat_supplies: 'لوازم دکان', cat_other: 'دیگر',
      delete: 'حذف', sure: 'مطمئن؟', edit: 'ویرایش',
      sale_saved: 'فروش ثبت شد', purchase_saved: 'ثبت شد. موجودی به‌روز شد', expense_saved: 'مصرف ثبت شد',
      product_saved: 'جنس ذخیره شد', deleted: 'حذف شد', saved: 'ذخیره شد', order_updated: 'فرمایش به‌روز شد',
      of_active: 'در جریان', of_new: 'جدید', of_ready: 'آماده', of_done: 'تحویل شد', of_cancelled: 'لغو شد', of_all: 'همه',
      ord_new: 'جدید', ord_ready: 'آماده تحویل', ord_done: 'تحویل شد', ord_cancelled: 'لغو شد',
      mark_ready: 'آماده تحویل', mark_done: 'تحویل و پرداخت شد', mark_cancel: 'لغو فرمایش', paid: 'پرداخت شده',
      no_orders: 'فرمایشی نیست.', new_order_toast: 'فرمایش جدید رسید!', orders_off_owner: 'فرمایش آنلاین خاموش است. در تنظیمات روشن کنید.',
      store_settings: 'دکان', store_name: 'نام دکان', currency: 'واحد پول', low_stock_level: 'وقتی موجودی به این تعداد یا کمتر رسید، خبر بده',
      shop_info: 'دکان آنلاین', shop_phone: 'شماره تلفن دکان', shop_address: 'آدرس', shop_hours: 'ساعات کاری',
      map_link: 'لینک نقشه (گوگل مپ)', show_map: 'نمایش در نقشه',
      orders_open: 'قبول فرمایش آنلاین', hp_link: 'لینک پرداخت حساب‌پی', hp_number: 'شماره حساب‌پی',
      hp_hint: 'مشتریانی که حساب‌پی را انتخاب کنند، این لینک و شماره را می‌بینند.',
      change_password: 'تغییر رمز', current_password: 'رمز فعلی', new_password: 'رمز جدید', password: 'رمز', confirm_password: 'تکرار رمز',
      backup: 'نسخه پشتیبان', backup_hint: 'هر هفته یک نسخه پشتیبان دانلود کنید و در جای امن نگه دارید. بازیابی یک فایل، همه معلومات فعلی را جایگزین می‌کند.',
      download_backup: 'دانلود نسخه پشتیبان', restore_backup: 'بازیابی از فایل', restored: 'نسخه پشتیبان بازیابی شد', password_changed: 'رمز تغییر کرد',
      sign_in: 'ورود', setup_title: 'دکان خود را راه‌اندازی کنید', setup_hint: 'رمز مالک را بسازید. فقط شما با این رمز داشبورد را باز کرده می‌توانید.',
      create: 'ساختن و باز کردن', login_hint: 'رمز مالک را وارد کنید.', back_shop: 'برگشت به دکان',
      s_tagline: 'آنلاین فرمایش دهید، از دکان تحویل بگیرید', s_welcome: 'به {name} خوش آمدید', s_pay_line: 'پرداخت نقد یا با حساب‌پی',
      step1: 'انتخاب کنید', step2: 'فرمایش دهید', step3: 'تحویل بگیرید و بپردازید', s_search: 'جستجوی اجناس…',
      add: 'اضافه', view_cart: 'دیدن سبد', items_n: '{n} جنس', continue_shopping: 'ادامه خرید', back: 'برگشت',
      your_cart: 'سبد خرید شما', cart_empty: 'سبد خرید شما خالی است', start_shopping: 'شروع خرید',
      how_pay: 'چطور پرداخت می‌کنید؟', cash_desc: 'هنگام تحویل، نقد بپردازید', hp_desc: 'از تلیفون خود بپردازید',
      place_order: 'فرستادن فرمایش', note_shop: 'پیام برای دکان', ordering_as: 'فرمایش به نام {name} · {phone}',
      who_are_you: 'معلومات شما', auth_why: 'تا دکان بداند چه کسی فرمایش را تحویل می‌گیرد.',
      new_customer: 'مشتری جدید', have_account: 'حساب دارم', your_name: 'نام شما', phone: 'شماره تلفن',
      pin: 'رمز (حداقل ۴)', create_account: 'ساختن حساب', signin: 'ورود', signout: 'خروج',
      my_orders: 'فرمایش‌های من', hello: 'سلام، {name}', account_created: '{name} جان، خوش آمدید!',
      order_received: 'فرمایش فرستاده شد!', order_next: 'دکان آن را آماده می‌کند. به دکان بیایید و این شماره را نشان دهید:',
      pay_cash_on_pickup: '{total} را هنگام تحویل نقد بپردازید.',
      pay_now_hp: '{total} را با حساب‌پی بپردازید. در یادداشت #{n} را بنویسید.', pay_hp_btn: 'پرداخت با حساب‌پی', hp_ask_shop: 'برای شماره حساب‌پی به دکان زنگ بزنید.',
      step_new: 'رسید', step_ready: 'آماده', step_done: 'تحویل شد', cancel_order: 'لغو فرمایش', refresh: 'تازه کردن',
      owner_signin: 'مالک دکان', back_dashboard: 'برگشت به داشبورد', orders_closed_note: 'فرمایش آنلاین فعلاً بسته است. قیمت‌ها را دیده می‌توانید.',
      order_placed_toast: 'فرمایش به دکان فرستاده شد', no_my_orders: 'هنوز فرمایشی ندارید.', order_cancelled: 'فرمایش لغو شد',
      demo_banner: 'پیش‌نمایش با معلومات نمونه. چیزی ذخیره نمی‌شود.', demo_owner: 'نمای مالک', demo_customer: 'نمای مشتری',
      err_password_short: 'رمز باید حداقل ۶ حرف باشد', err_pin_short: 'رمز باید حداقل ۴ حرف باشد',
      err_password_match: 'رمزها یکسان نیستند', err_wrong_password: 'رمز اشتباه است', err_wrong_login: 'شماره یا رمز اشتباه است',
      err_too_many: 'تلاش زیاد شد. ۱۵ دقیقه صبر کنید.', err_name_required: 'لطفاً نام را بنویسید', err_name_exists: 'جنسی با این نام از قبل وجود دارد',
      err_number: 'لطفاً اعداد درست وارد کنید', err_qty: 'تعداد باید بیشتر از ۰ باشد', err_amount: 'مبلغ باید بیشتر از ۰ باشد',
      err_stock: 'فقط {n} {unit} موجود است', err_stock_short: 'از {name} فقط {n} باقی مانده', err_not_found: 'پیدا نشد',
      err_purchase_sold: 'حذف ممکن نیست: بخشی از این جنس فروخته شده', err_bad_backup: 'این فایل نسخه پشتیبان نیست',
      err_link: 'لینک باید با https:// شروع شود', err_image: 'این عکس قابل استفاده نیست', err_cart_empty: 'حداقل یک جنس اضافه کنید',
      err_product_gone: 'یکی از اجناس این فرمایش دیگر موجود نیست', err_order_state: 'این فرمایش حالا تغییر کرده نمی‌تواند',
      err_orders_closed: 'دکان فعلاً فرمایش آنلاین قبول نمی‌کند', err_phone: 'شماره تلفن درست بنویسید',
      err_phone_exists: 'با این شماره قبلاً حساب ساخته شده. «حساب دارم» را بزنید.',
      server_error: 'مشکلی پیش آمد. لطفاً دوباره امتحان کنید.', offline: 'به سرور وصل نمی‌شود', unauthorized: 'لطفاً دوباره وارد شوید',
      unit_pcs: 'دانه', err_product_in_order: 'این جنس در یک فرمایش باز است. اول آن فرمایش را تمام یا لغو کنید.',
      err_too_many_orders: 'شما ۵ فرمایش باز دارید. لطفاً صبر کنید تا دکان آن‌ها را آماده کند.',
      err_setup_code: 'کد راه‌اندازی اشتباه است', setup_code: 'کد راه‌اندازی', backup_never: 'شما هنوز نسخه پشتیبان دانلود نکرده‌اید.',
      backup_due: 'آخرین نسخه پشتیبان {n} روز پیش بود.', backup_now: 'همین حالا دانلود کنید', version: 'نسخه {v}'
    }
  };
  const EXPENSE_CATS = ['rent', 'salaries', 'electricity', 'transport', 'taxes', 'maintenance', 'supplies', 'other'];
  const CAT_ICON = { rent: 'home', salaries: 'user', electricity: 'bolt', transport: 'purchases', taxes: 'receipt', maintenance: 'wrench', supplies: 'bag', other: 'dots' };

  function store(k, v) {
    try {
      if (v === undefined) return localStorage.getItem('hgs.' + k);
      localStorage.setItem('hgs.' + k, v);
    } catch (_) { return null; }
    return null;
  }
  let lang = store('lang') === 'en' ? 'en' : 'fa';
  function t(key, params) {
    let s = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
    if (params) s = s.replace(/\{(\w+)\}/g, (_, k) => (params[k] == null ? '' : params[k]));
    return s;
  }
  const catLabel = (c) => (EXPENSE_CATS.includes(c) ? t('cat_' + c) : c);
  const U = (u) => esc(u === 'pcs' ? t('unit_pcs') : (u || ''));

  // ================= state =================
  const OWNER_VIEWS = ['home', 'sell', 'orders', 'products', 'purchases', 'expenses', 'settings'];
  const PERIODS = ['today', 'week', 'month', 'lastmonth', '30d', 'year', 'all', 'custom'];
  function loadCart() { try { const c = JSON.parse(store('cart') || '{}'); return c && typeof c === 'object' ? c : {}; } catch (_) { return {}; } }
  const state = {
    mode: null, status: null, data: null, shop: null, me: null, myOrders: [],
    view: OWNER_VIEWS.includes(store('view')) ? store('view') : 'home',
    period: PERIODS.includes(store('period')) ? store('period') : 'month',
    from: store('from') || '', to: store('to') || '',
    search: '', editing: null, photo: undefined, expCat: 'rent', report: null,
    ticket: {}, ticketCustomer: '', sellPay: 'cash', sellSearch: '', sellCat: '',
    orderFilter: 'active',
    sview: 'browse', shopSearch: '', shopCat: '', cart: loadCart(), cartPay: 'cash', cartNote: '', authTab: 'new', lastOrder: null
  };
  const LIST_LIMIT = 300;
  let charts = [];
  let pollTimer = null;

  // ================= utils =================
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nf = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
  const nf0 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
  const cur = () => (state.mode === 'shop' ? state.shop && state.shop.store.currency : state.data && state.data.settings.currency) || 'AFN';
  const money = (n) => { const v = Core.r2(n); return '<span dir="ltr" class="m">' + (Math.abs(v) >= 100 ? nf0 : nf).format(v) + ' ' + esc(cur()) + '</span>'; };
  const qtyFmt = (n) => nf.format(n);
  const pct = (n) => nf.format(Core.r2(n)) + '%';
  const shortNum = (n) => { const a = Math.abs(n); if (a >= 1e6) return nf.format(Core.r2(n / 1e6)) + 'M'; if (a >= 1e3) return nf.format(Core.r2(n / 1e3)) + 'k'; return nf0.format(n); };
  const signCls = (n) => (n < 0 ? 'neg' : 'pos');
  const byDateDesc = (a, b) => (a.date === b.date ? String(b.createdAt).localeCompare(String(a.createdAt)) : a.date < b.date ? 1 : -1);
  const byName = (a, b) => a.name.localeCompare(b.name);
  const pad2 = (n) => String(n).padStart(2, '0');
  const fmtKey = (k, bucket) => (bucket === 'month' ? k.slice(5, 7) + '/' + k.slice(0, 4) : k.slice(8, 10) + '/' + k.slice(5, 7));
  const fmtDate = (d) => d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4);
  const fmtDateTime = (iso) => { const d = new Date(iso); return isNaN(d) ? '' : pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + ' · ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()); };
  const productById = (id) => (state.mode === 'shop' ? state.shop.products : state.data.products).find((p) => p.id === id);

  function hue(s) { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; }
  function pimg(p, cls) {
    if (p && p.image) return `<img class="${cls}" src="${esc(p.image)}" alt="" loading="lazy">`;
    const name = (p && p.name) || '?';
    const h = hue(name);
    return `<div class="${cls} ph" style="background:hsl(${h} 60% 90%);color:hsl(${h} 45% 30%)">${esc(name.trim().charAt(0).toUpperCase())}</div>`;
  }

  function periodRange() {
    const td = Core.today();
    const firstThis = td.slice(0, 8) + '01';
    switch (state.period) {
      case 'today': return [td, td];
      case 'week': return [Core.addDays(td, -6), td];
      case 'lastmonth': { const end = Core.addDays(firstThis, -1); return [end.slice(0, 8) + '01', end]; }
      case '30d': return [Core.addDays(td, -29), td];
      case 'year': return [td.slice(0, 4) + '-01-01', td];
      case 'all': return ['', ''];
      case 'custom': return [state.from, state.to];
      default: return [firstThis, td];
    }
  }
  const inPeriod = () => { const [f, to] = periodRange(); return (x) => (!f || x.date >= f) && (!to || x.date <= to); };

  function toast(msg, isErr) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.className = 'show' + (isErr ? ' err' : '');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.className = ''; }, isErr ? 4500 : 2600);
  }
  const errText = (e) => t(e.message, e.params);

  function resizeImage(file, max) {
    max = max || 640;
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const s = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.width * s));
        c.height = Math.max(1, Math.round(img.height * s));
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        resolve(c.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('err_image')); };
      img.src = url;
    });
  }

  // ================= API =================
  async function call(method, path, body) {
    if (DEMO) return window.DemoAPI.call(method, path, body);
    const opts = { method, headers: {}, credentials: 'same-origin' };
    if (method !== 'GET') { opts.headers['Content-Type'] = 'application/json'; opts.body = JSON.stringify(body || {}); }
    let r;
    try { r = await fetch(path, opts); } catch (_) { const e = new Error('offline'); e.status = 0; throw e; }
    let j = {};
    try { j = await r.json(); } catch (_) { /* empty */ }
    if (!r.ok) { const e = new Error(j.error || 'server_error'); e.status = r.status; e.params = j.params; throw e; }
    return j;
  }
  async function mutate(method, path, body, okKey) {
    try {
      const res = await call(method, path, body);
      state.data = res && res.data ? res.data : await call('GET', '/api/data');
      rerender();
      if (okKey) toast(t(okKey));
      return true;
    } catch (e) {
      if (e.status === 401) { boot(); return false; }
      toast(errText(e), true);
      return false;
    }
  }
  function rerender() {
    const y = window.scrollY;
    if (state.mode === 'owner') renderOwner(); else if (state.mode === 'shop') renderShop();
    window.scrollTo(0, y);
  }

  // ================= icons =================
  const sv = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    logo: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#0f766e"/><path d="M14 26l4-10h28l4 10" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/><path d="M14 26c0 3.3 2.7 6 6 6s6-2.7 6-6c0 3.3 2.7 6 6 6s6-2.7 6-6c0 3.3 2.7 6 6 6s6-2.7 6-6" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/><path d="M18 34v14h28V34" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/><path d="M28 48v-9h8v9" fill="none" stroke="#fbbf24" stroke-width="3.5" stroke-linejoin="round"/></svg>',
    home: sv('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
    sell: sv('<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.1a2 2 0 0 0 2-1.6L21 7H6"/>'),
    orders: sv('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>'),
    products: sv('<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>'),
    purchases: sv('<path d="M1 5h13v11H1zM14 9h4l3 3.5V16h-7z"/><circle cx="5.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>'),
    expenses: sv('<rect x="2" y="6" width="20" height="14" rx="2"/><path d="M2 10h20M16 15h2"/><path d="M6 6l9-3 1 3"/>'),
    settings: sv('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
    shop: sv('<path d="M3 9l2-5h14l2 5"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/><path d="M10 20v-5h4v5"/>'),
    user: sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    bolt: sv('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
    receipt: sv('<path d="M5 2h14v20l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>'),
    wrench: sv('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>'),
    bag: sv('<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'),
    dots: sv('<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>'),
    check: sv('<path d="M20 6L9 17l-5-5"/>'),
    phone: sv('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>'),
    pin: sv('<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>'),
    clock: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    back: sv('<path d="M15 18l-6-6 6-6"/>'),
    plus: sv('<path d="M12 5v14M5 12h14"/>'),
    camera: sv('<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>'),
    cash: sv('<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>'),
    mobile: sv('<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>'),
    search: sv('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>'),
    refresh: sv('<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>'),
    logout: sv('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'),
    chart: sv('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>')
  };

  // ================= small builders =================
  function field(label, control, opts) {
    opts = opts || {};
    return `<div class="field${opts.wide ? ' wide' : ''}"><label>${label}${opts.optional ? ` <span class="opt">(${t('optional')})</span>` : ''}</label>${control}</div>`;
  }
  const numInput = (name, val, extra) => `<input name="${name}" type="number" inputmode="decimal" step="any" min="0" value="${val == null ? '' : esc(val)}" ${extra || ''}>`;
  const dateInput = (name) => `<input name="${name}" type="date" value="${Core.today()}" required>`;
  const empty = (msg) => `<div class="empty">${msg}</div>`;
  const delBtn = (kind, id) => `<button class="icon-btn danger" type="button" data-confirm data-del="${kind}" data-id="${esc(id)}">${t('delete')}</button>`;
  const stepper = (kind, id, qty) => `<div class="stepper"><button type="button" data-step="${kind}" data-id="${esc(id)}" data-d="-1" aria-label="-">−</button><span>${qtyFmt(qty)}</span><button type="button" data-step="${kind}" data-id="${esc(id)}" data-d="1" aria-label="+">+</button></div>`;
  const statusPill = (s) => `<span class="pill p-${s}">${t('ord_' + s)}</span>`;
  const payBadge = (p) => `<span class="badge pay pay-${p}">${p === 'hesabpay' ? I.mobile : I.cash}${t('pay_' + p)}</span>`;
  const langBtn = () => `<button class="chip" type="button" data-action="lang">${lang === 'en' ? 'دری' : 'English'}</button>`;
  function kpi(label, value, sub, accent, valueCls, extraCls) {
    return `<div class="kpi ${extraCls || ''}" style="--accent:${accent}"><div class="k-label">${label}</div><div class="k-value ${valueCls || ''}">${value}</div><div class="k-sub">${sub || '&nbsp;'}</div></div>`;
  }
  function productOptions(selected) {
    return `<option value="">${t('choose_product')}</option>` + state.data.products.slice().sort(byName).map((p) =>
      `<option value="${esc(p.id)}" ${p.id === selected ? 'selected' : ''}>${esc(p.name)} · ${qtyFmt(p.stock)} ${U(p.unit)}</option>`).join('');
  }
  function stockBadge(p) {
    if (p.stock <= 0) return `<span class="badge out">${qtyFmt(p.stock)} ${U(p.unit)}</span>`;
    if (p.stock <= state.data.settings.lowStock) return `<span class="badge low">${qtyFmt(p.stock)} ${U(p.unit)}</span>`;
    return `${qtyFmt(p.stock)} <span class="unit">${U(p.unit)}</span>`;
  }
  function demoBar() {
    if (!DEMO) return '';
    return `<div class="demo-banner"><span>${t('demo_banner')}</span><span class="demo-switch">
      <button type="button" class="${state.mode === 'owner' ? 'on' : ''}" data-demo="owner">${t('demo_owner')}</button>
      <button type="button" class="${state.mode === 'shop' ? 'on' : ''}" data-demo="shop">${t('demo_customer')}</button></span></div>`;
  }
  function applyLang() {
    document.documentElement.lang = lang === 'fa' ? 'fa-AF' : 'en';
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }
  function periodBar() {
    const [f, to] = periodRange();
    const r = state.report;
    const a = f || (r && r.from) || '', b = to || (r && r.to) || '';
    return `<div class="periodbar">
      <div class="seg">${PERIODS.map((p) => `<button type="button" data-period="${p}" class="${state.period === p ? 'on' : ''}">${t('p_' + p)}</button>`).join('')}</div>
      ${state.period === 'custom' ? `<div class="range"><label>${t('from')}</label><input type="date" data-range="from" value="${esc(state.from)}"><label>${t('to')}</label><input type="date" data-range="to" value="${esc(state.to)}"></div>` : ''}
      ${a && b ? `<span class="period-label">${t('showing', { from: fmtDate(a), to: fmtDate(b) })}</span>` : ''}
    </div>`;
  }
  function destroyCharts() { charts.forEach((c) => c.destroy()); charts = []; }

  // =====================================================================
  //                              OWNER APP
  // =====================================================================
  function renderOwner() {
    destroyCharts();
    applyLang();
    const s = state.data.settings;
    document.title = s.storeName;
    const [f, to] = periodRange();
    state.report = Core.report(state.data, f, to);
    const newCount = state.data.orders.filter((o) => o.status === 'new').length;
    app.innerHTML = `${demoBar()}
      <header class="topbar">
        <div class="brand"><span class="logo">${I.logo}</span><div class="brand-text"><div class="brand-name">${esc(s.storeName)}</div><div class="brand-sub">${t('tagline')}</div></div></div>
        <div class="top-actions">
          ${langBtn()}
          <a class="chip" href="#shop">${I.shop}<span class="hide-sm">${t('act_shop')}</span></a>
          <button class="chip ghost" type="button" data-action="logout" title="${t('logout')}">${I.logout}<span class="hide-sm">${t('logout')}</span></button>
        </div>
      </header>
      <div class="shell">
        <nav class="tabs">${OWNER_VIEWS.map((v) => `<button type="button" class="tab ${state.view === v ? 'active' : ''}" data-view="${v}">${I[v]}<span>${t(v)}</span>${v === 'orders' && newCount ? `<b class="dot">${newCount}</b>` : ''}</button>`).join('')}</nav>
        <main>${VIEW_FN[state.view]()}</main>
      </div>`;
    if (state.view === 'home') drawCharts();
  }

  // ---------- home ----------
  function viewHome() {
    const td = Core.today();
    const rt = Core.report(state.data, td, td);
    const r = state.report;
    const st = Core.stockSummary(state.data);
    const newCount = state.data.orders.filter((o) => o.status === 'new').length;
    const isLoss = r.net < 0;
    const catRows = r.byCategory.map((c) => `<tr class="sub"><td>${esc(catLabel(c.category))}</td><td>${money(c.amount)}</td></tr>`).join('');
    const action = (view, key, color) => `<button type="button" class="action a-${color}" data-view="${view}"><span class="a-ic">${I[view]}</span><span class="a-label">${t(key)}</span>${view === 'orders' && newCount ? `<b class="dot">${newCount}</b>` : ''}</button>`;
    return `
      <section class="today">
        <div class="today-card"><div class="t-label">${I.sell}${t('today_sales')}</div><div class="t-value">${money(rt.revenue)}</div><div class="t-sub">${t('n_sales', { n: rt.salesCount })}</div></div>
        <div class="today-card ${rt.net < 0 ? 'loss' : 'win'}"><div class="t-label">${I.chart}${rt.net < 0 ? t('today_loss') : t('today_profit')}</div><div class="t-value">${money(rt.net)}</div><div class="t-sub">${t('after_costs')}</div></div>
        <button type="button" class="today-card orders-card ${newCount ? 'hot' : ''}" data-view="orders"><div class="t-label">${I.orders}${t('new_orders')}</div><div class="t-value">${newCount}</div><div class="t-sub">${t('tap_to_open')}</div></button>
      </section>
      <section class="actions">
        ${action('sell', 'act_sell', 'green')}${action('orders', 'act_orders', 'blue')}${action('purchases', 'act_buy', 'purple')}${action('expenses', 'act_expense', 'amber')}${action('products', 'act_products', 'teal')}
      </section>
      ${backupNotice()}
      <h2 class="section-title">${I.chart}${t('reports')}</h2>
      ${periodBar()}
      <section class="kpis">
        ${kpi(isLoss ? t('net_loss') : t('net_profit'), money(r.net), r.revenue ? pct(r.netMargin) + ' ' + t('margin_word') : '', isLoss ? 'var(--red)' : 'var(--green)', signCls(r.net), 'hero' + (isLoss ? ' loss' : ''))}
        ${kpi(t('revenue'), money(r.revenue), t('n_sales', { n: r.salesCount }), 'var(--blue)')}
        ${kpi(t('gross'), money(r.gross), r.revenue ? pct(r.grossMargin) + ' ' + t('margin_word') : '', '#0d9488', signCls(r.gross))}
        ${kpi(t('cogs'), money(r.cogs), t('cogs_hint'), '#64748b')}
        ${kpi(t('expenses'), money(r.expenses), t('n_entries', { n: r.expenseCount }), 'var(--amber)')}
        ${kpi(t('stock_value'), money(st.cost), t('retail_value') + ': ' + money(st.retail), '#7c3aed')}
      </section>
      <section class="grid2">
        <div class="card span2">
          <div class="card-h"><h3>${t('chart_pl')}</h3><span class="muted">${r.bucket === 'day' ? t('by_day') : t('by_month')}</span></div>
          ${r.revenue || r.expenses || r.purchases ? '<div class="chart-box tall"><canvas id="ch-pl"></canvas></div>' : empty(t('no_sales'))}
        </div>
        <div class="card"><div class="card-h"><h3>${t('chart_exp')}</h3></div>
          ${r.byCategory.length ? '<div class="chart-box"><canvas id="ch-exp"></canvas></div>' : empty(t('no_expenses'))}</div>
        <div class="card"><div class="card-h"><h3>${t('chart_top')}</h3></div>
          ${r.topProducts.length ? '<div class="chart-box"><canvas id="ch-top"></canvas></div>' : empty(t('no_sales'))}</div>
        <div class="card"><div class="card-h"><h3>${t('statement')}</h3></div>
          <table class="statement">
            <tr><td>${t('revenue')}</td><td>${money(r.revenue)}</td></tr>
            <tr><td>− ${t('cogs')}</td><td>${money(r.cogs)}</td></tr>
            <tr class="total"><td>= ${t('gross')}</td><td class="${signCls(r.gross)}">${money(r.gross)}</td></tr>
            <tr><td>− ${t('op_expenses')}</td><td>${money(r.expenses)}</td></tr>
            ${catRows}
            <tr class="grand"><td>= ${isLoss ? t('net_loss') : t('net_profit')}</td><td class="${signCls(r.net)}">${money(r.net)}</td></tr>
            <tr class="note"><td>${t('stock_bought')}</td><td>${money(r.purchases)}</td></tr>
          </table></div>
        <div class="card"><div class="card-h"><h3>${t('low_stock')} ${st.low.length ? `<span class="count">${st.low.length}</span>` : ''}</h3></div>
          ${!state.data.products.length ? empty(t('no_products_yet')) : st.low.length ? `<div class="low-list">${st.low.slice(0, 12).map((p) =>
            `<div class="low-item ${p.stock <= 0 ? 'out' : ''}">${pimg(p, 'low-img')}<span>${esc(p.name)}</span><b>${p.stock <= 0 ? t('out') : qtyFmt(p.stock) + ' ' + U(p.unit)}</b></div>`).join('')}</div>` : `<div class="ok-line">${I.check} ${t('low_none')}</div>`}
        </div>
      </section>`;
  }

  function backupNotice() {
    if (DEMO || !state.data.products.length) return '';
    const last = state.data.lastBackupAt ? Date.parse(state.data.lastBackupAt) : 0;
    const days = last ? Math.floor((Date.now() - last) / 864e5) : null;
    if (days !== null && days < 7) return '';
    return `<div class="notice row">${I.refresh}<span>${days === null ? t('backup_never') : t('backup_due', { n: days })}</span><button class="btn primary" type="button" data-action="backup">${t('backup_now')}</button></div>`;
  }

  function chartBase(extra) {
    const rtl = lang === 'fa';
    return Object.assign({
      responsive: true, maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'bottom', rtl, labels: { usePointStyle: true, boxWidth: 8, padding: 14 } },
        tooltip: { rtl, callbacks: { label: (c) => ` ${c.dataset.label || c.label}: ${nf.format(c.raw)} ${cur()}` } }
      }
    }, extra || {});
  }
  function drawCharts() {
    if (!window.Chart) return;
    const r = state.report;
    const rtl = lang === 'fa';
    Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
    Chart.defaults.color = '#64748b';
    Chart.defaults.borderColor = '#eef2f6';
    const pl = document.getElementById('ch-pl');
    if (pl) {
      const dense = r.series.length > (window.innerWidth < 700 ? 16 : 40);
      charts.push(new Chart(pl, {
        data: {
          labels: r.series.map((x) => fmtKey(x.key, r.bucket)),
          datasets: [
            { type: 'bar', label: t('revenue'), data: r.series.map((x) => x.revenue), backgroundColor: '#3b82f6', borderRadius: 4, order: 2, maxBarThickness: 34 },
            { type: 'bar', label: t('total_costs'), data: r.series.map((x) => Core.r2(x.cogs + x.expenses)), backgroundColor: '#fbbf24', borderRadius: 4, order: 2, maxBarThickness: 34 },
            {
              type: 'line', label: t('net_profit_loss'), data: r.series.map((x) => x.profit), order: 1,
              borderColor: '#059669', backgroundColor: '#059669', borderWidth: 2.5, tension: 0.3,
              pointRadius: dense ? 0 : 3, pointHoverRadius: 5,
              pointBackgroundColor: (c) => (c.raw < 0 ? '#dc2626' : '#059669'),
              segment: { borderColor: (c) => (c.p1.parsed.y < 0 || c.p0.parsed.y < 0 ? '#dc2626' : '#059669') }
            }
          ]
        },
        options: chartBase({
          plugins: {
            legend: { position: 'bottom', rtl, labels: { usePointStyle: true, boxWidth: 8, padding: 14,
              generateLabels: (ch) => Chart.defaults.plugins.legend.labels.generateLabels(ch).map((l) => (l.datasetIndex === 2 ? Object.assign(l, { fillStyle: '#059669', strokeStyle: '#059669' }) : l)) } },
            tooltip: { rtl, callbacks: { label: (c) => ` ${c.dataset.label}: ${nf.format(c.raw)} ${cur()}` } }
          },
          scales: {
            x: { grid: { display: false }, reverse: rtl, ticks: { maxRotation: 0, autoSkipPadding: 12 } },
            y: { position: rtl ? 'right' : 'left', ticks: { callback: (v) => shortNum(v) } }
          }
        })
      }));
    }
    const ex = document.getElementById('ch-exp');
    if (ex) {
      const palette = ['#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#10b981', '#ec4899', '#64748b', '#84cc16', '#f97316', '#0ea5e9'];
      charts.push(new Chart(ex, {
        type: 'doughnut',
        data: { labels: r.byCategory.map((c) => catLabel(c.category)), datasets: [{ data: r.byCategory.map((c) => c.amount), backgroundColor: r.byCategory.map((_, i) => palette[i % palette.length]), borderWidth: 2, borderColor: '#fff' }] },
        options: chartBase({
          interaction: { mode: 'nearest', intersect: true }, cutout: '62%',
          plugins: {
            legend: { position: window.innerWidth < 560 ? 'bottom' : rtl ? 'left' : 'right', rtl, labels: { usePointStyle: true, boxWidth: 8, padding: 12 } },
            tooltip: { rtl, callbacks: { label: (c) => ` ${c.label}: ${nf.format(c.raw)} ${cur()} (${pct((c.raw / r.expenses) * 100)})` } }
          }
        })
      }));
    }
    const tp = document.getElementById('ch-top');
    if (tp) {
      const top = r.topProducts.slice(0, 8);
      charts.push(new Chart(tp, {
        type: 'bar',
        data: { labels: top.map((p) => p.name), datasets: [{ label: t('profit'), data: top.map((p) => p.profit), backgroundColor: top.map((p) => (p.profit < 0 ? '#f87171' : '#34d399')), borderRadius: 4, maxBarThickness: 22 }] },
        options: chartBase({
          indexAxis: 'y',
          plugins: { legend: { display: false }, tooltip: { rtl, callbacks: { label: (c) => ` ${t('profit')}: ${nf.format(c.raw)} ${cur()} · ${t('units_sold')}: ${qtyFmt(top[c.dataIndex].qty)}` } } },
          scales: {
            x: { reverse: rtl, ticks: { callback: (v) => shortNum(v) } },
            y: { position: rtl ? 'right' : 'left', grid: { display: false }, ticks: { callback: function (v) { const l = this.getLabelForValue(v); return l.length > 18 ? l.slice(0, 17) + '…' : l; } } }
          }
        })
      }));
    }
  }

  // ---------- sell (picture point-of-sale) ----------
  function categoriesOf(list) { return Array.from(new Set(list.map((p) => p.category).filter(Boolean))).sort(); }
  function chips(attr, cats, current) {
    return `<div class="chips">${[''].concat(cats).map((c) => `<button type="button" class="chip-f ${current === c ? 'on' : ''}" data-${attr}="${esc(c)}">${c ? esc(c) : t('all')}</button>`).join('')}</div>`;
  }
  function viewSell() {
    const list = state.data.sales.filter(inPeriod()).sort(byDateDesc);
    const cats = categoriesOf(state.data.products);
    return `
      <div class="sellwrap">
        <section class="card pos-grid">
          <div class="card-h"><h3>${t('tap_to_add')}</h3><label class="searchbox">${I.search}<input data-search="sellgrid" placeholder="${t('search')}" value="${esc(state.sellSearch)}"></label></div>
          ${cats.length > 1 ? chips('sellcat', cats, state.sellCat) : ''}
          <div class="tiles" data-tiles>${sellTiles()}</div>
        </section>
        <aside class="card ticket" id="ticket">${ticketHtml()}</aside>
      </div>
      ${ticketBar()}
      ${periodBar()}
      <section class="card">
        <div class="card-h"><h3>${t('sales')} <span class="count">${list.length}</span></h3><input class="search" data-search="sales" placeholder="${t('search')}" value="${esc(state.search)}"></div>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>${t('date')}</th><th>${t('product')}</th><th class="num">${t('qty')}</th><th class="num">${t('unit_price')}</th><th class="num">${t('total')}</th><th class="num">${t('profit')}</th><th>${t('payment')}</th><th></th></tr></thead>
          <tbody data-body="sales">${rowsSales(list)}</tbody>
          ${list.length ? `<tfoot><tr><td colspan="2">${t('total')}</td><td class="num">${qtyFmt(Core.r2(list.reduce((a, s) => a + s.qty, 0)))}</td><td></td><td class="num">${money(list.reduce((a, s) => a + s.qty * s.unitPrice, 0))}</td><td class="num">${money(list.reduce((a, s) => a + s.qty * (s.unitPrice - s.unitCost), 0))}</td><td colspan="2"></td></tr></tfoot>` : ''}
        </table></div>
      </section>`;
  }
  function sellTiles() {
    if (!state.data.products.length) return empty(t('no_products_yet'));
    const q = state.sellSearch.toLowerCase();
    const ps = state.data.products.filter((p) => (!state.sellCat || p.category === state.sellCat) && (!q || p.name.toLowerCase().includes(q))).sort(byName);
    if (!ps.length) return empty(t('no_match'));
    return ps.map((p) => {
      const inT = state.ticket[p.id];
      const out = p.stock <= 0;
      return `<button type="button" class="tile ${out ? 'out' : ''} ${inT ? 'in' : ''}" data-add="${esc(p.id)}" ${out ? 'disabled' : ''}>
        <span class="tile-imgwrap">${pimg(p, 'tile-img')}${inT ? `<b class="tile-badge">${qtyFmt(inT.qty)}</b>` : ''}</span>
        <span class="tile-name">${esc(p.name)}</span>
        <span class="tile-price">${money(p.sellPrice)}</span>
        <span class="tile-stock">${out ? t('out') : t('left', { n: qtyFmt(p.stock) })}</span>
      </button>`;
    }).join('');
  }
  function ticketLines() {
    return Object.keys(state.ticket).map((id) => ({ p: productById(id), qty: state.ticket[id].qty, price: state.ticket[id].price })).filter((l) => l.p);
  }
  function ticketHtml() {
    const lines = ticketLines();
    const total = lines.reduce((a, l) => a + l.qty * l.price, 0);
    const payBtn = (k) => `<button type="button" class="pay-btn ${state.sellPay === k ? 'on' : ''}" data-pay="sell" data-val="${k}">${k === 'cash' ? I.cash : I.mobile}<span>${t('pay_' + k)}</span></button>`;
    return `<div class="card-h"><h3>${I.sell}${t('ticket')}</h3>${lines.length ? `<button class="link" type="button" data-action="ticket-clear">${t('clear')}</button>` : ''}</div>
      ${lines.length ? `<div class="lines">${lines.map((l) => `
        <div class="line">${pimg(l.p, 'line-img')}
          <div class="line-main"><div class="line-name">${esc(l.p.name)}</div>
            <div class="line-sub"><input class="price-in" type="number" inputmode="decimal" step="any" min="0" value="${l.price}" data-tprice="${esc(l.p.id)}" aria-label="${t('unit_price')}"> <span class="unit">${esc(cur())}</span></div></div>
          ${stepper('t', l.p.id, l.qty)}
          <div class="line-total">${money(l.qty * l.price)}</div>
        </div>`).join('')}</div>` : `<div class="empty small">${t('ticket_empty')}</div>`}
      <div class="pay-pick">${payBtn('cash')}${payBtn('hesabpay')}</div>
      <input class="input" placeholder="${t('customer')} (${t('optional')})" data-tcustomer value="${esc(state.ticketCustomer)}" maxlength="80">
      <button class="btn primary big" type="button" data-action="ticket-sell" ${lines.length ? '' : 'disabled'}>${I.check}${t('complete_sale')}${lines.length ? ' · ' + money(total) : ''}</button>`;
  }
  function ticketBar() {
    const lines = ticketLines();
    if (!lines.length) return '';
    const total = lines.reduce((a, l) => a + l.qty * l.price, 0);
    return `<button type="button" class="float-bar" data-action="to-ticket"><span>${I.sell}${t('items_n', { n: lines.length })}</span><b>${money(total)}</b></button>`;
  }
  function rowsSales(list) {
    const q = state.search.toLowerCase();
    const rows = q ? list.filter((s) => (s.productName + ' ' + s.customer + ' ' + s.note).toLowerCase().includes(q)) : list;
    if (!rows.length) return `<tr><td colspan="8">${empty(t('no_sales'))}</td></tr>`;
    return rows.slice(0, LIST_LIMIT).map((s) => {
      const profit = s.qty * (s.unitPrice - s.unitCost);
      return `<tr><td>${fmtDate(s.date)}</td><td>${esc(s.productName)}${s.customer || s.note ? `<span class="sub">${esc([s.customer, s.note].filter(Boolean).join(' · '))}</span>` : ''}</td><td class="num">${qtyFmt(s.qty)}</td><td class="num">${money(s.unitPrice)}</td><td class="num">${money(s.qty * s.unitPrice)}</td><td class="num ${signCls(profit)}">${money(profit)}</td><td>${s.payment ? payBadge(s.payment) : ''}</td><td class="acts">${delBtn('sales', s.id)}</td></tr>`;
    }).join('') + (rows.length > LIST_LIMIT ? `<tr><td colspan="8" class="more">${rows.length - LIST_LIMIT} …</td></tr>` : '');
  }

  // ---------- orders ----------
  const ORDER_FILTERS = {
    active: (o) => o.status === 'new' || o.status === 'ready', new: (o) => o.status === 'new', ready: (o) => o.status === 'ready',
    done: (o) => o.status === 'done', cancelled: (o) => o.status === 'cancelled', all: () => true
  };
  function viewOrders() {
    const all = state.data.orders.slice().sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    const f = state.orderFilter;
    const list = all.filter(ORDER_FILTERS[f]);
    return `
      <div class="chips">${Object.keys(ORDER_FILTERS).map((k) => `<button type="button" class="chip-f ${f === k ? 'on' : ''}" data-ofilter="${k}">${t('of_' + k)} <b>${all.filter(ORDER_FILTERS[k]).length}</b></button>`).join('')}</div>
      ${state.data.settings.ordersOpen === false ? `<div class="notice">${t('orders_off_owner')}</div>` : ''}
      ${list.length ? `<div class="orders">${list.slice(0, 120).map(orderCardOwner).join('')}</div>` : `<div class="card">${empty(t('no_orders'))}</div>`}`;
  }
  function orderItems(o) {
    return `<ul class="o-items">${o.items.map((it) => `<li>${pimg(productById(it.productId) || { name: it.name }, 'o-img')}<span class="o-name">${esc(it.name)}</span><span class="muted">${qtyFmt(it.qty)} × ${money(it.price)}</span><b>${money(it.qty * it.price)}</b></li>`).join('')}</ul>`;
  }
  function orderCardOwner(o) {
    let acts = '';
    if (o.status === 'new') acts = `<button class="btn amber" type="button" data-ostatus="ready" data-id="${esc(o.id)}">${I.bag}${t('mark_ready')}</button><button class="btn primary" type="button" data-ostatus="done" data-id="${esc(o.id)}">${I.check}${t('mark_done')}</button><button class="icon-btn danger" type="button" data-confirm data-ostatus="cancelled" data-id="${esc(o.id)}">${t('mark_cancel')}</button>`;
    else if (o.status === 'ready') acts = `<button class="btn primary" type="button" data-ostatus="done" data-id="${esc(o.id)}">${I.check}${t('mark_done')}</button><button class="icon-btn danger" type="button" data-confirm data-ostatus="cancelled" data-id="${esc(o.id)}">${t('mark_cancel')}</button>`;
    return `<article class="order st-${o.status}">
      <header><div><div class="o-no">#${o.no}</div><div class="muted">${fmtDateTime(o.createdAt)}</div></div>${statusPill(o.status)}</header>
      <div class="o-cust">${I.user}<b>${esc(o.customerName)}</b><a href="tel:${esc(o.phone)}" class="o-phone">${I.phone}<span dir="ltr">${esc(o.phone)}</span></a></div>
      ${orderItems(o)}
      ${o.note ? `<div class="o-note">${esc(o.note)}</div>` : ''}
      <div class="o-foot"><div class="o-total">${money(o.total)}</div><div class="o-badges">${payBadge(o.payment)}${o.paid ? `<span class="badge ok">${I.check}${t('paid')}</span>` : ''}</div></div>
      ${acts ? `<div class="o-acts">${acts}</div>` : ''}
    </article>`;
  }

  // ---------- products ----------
  function viewProducts() {
    const p = state.editing ? state.data.products.find((x) => x.id === state.editing) : null;
    const cats = categoriesOf(state.data.products);
    const list = state.data.products.slice().sort(byName);
    const img = state.photo === null ? '' : state.photo || (p && p.image) || '';
    return `
      <section class="card">
        <div class="card-h"><h3>${p ? t('edit_product') + ': ' + esc(p.name) : t('add_product')}</h3>${p ? `<button class="link" type="button" data-action="cancel-edit">${t('cancel')}</button>` : ''}</div>
        <form data-form="product" class="form-grid">
          <div class="field photo-field"><label>${t('photo')}</label>
            <div class="photo-pick"><div class="photo-prev" data-photo-prev>${img ? `<img src="${esc(img)}" alt="">` : I.camera}</div>
              <div class="photo-btns"><label class="btn file-btn">${I.camera}<span>${img ? t('change_photo') : t('add_photo')}</span><input type="file" accept="image/*" data-photo></label>
              ${img ? `<button type="button" class="link danger" data-action="photo-remove">${t('remove_photo')}</button>` : ''}</div></div>
          </div>
          ${field(t('name'), `<input name="name" required maxlength="120" value="${esc(p ? p.name : '')}" placeholder="${t('ph_product')}">`, { wide: true })}
          ${field(t('category'), `<input name="category" list="cat-list" maxlength="60" value="${esc(p ? p.category : '')}" placeholder="${t('ph_category')}"><datalist id="cat-list">${cats.map((c) => `<option value="${esc(c)}">`).join('')}</datalist>`)}
          ${field(t('unit'), `<input name="unit" maxlength="20" value="${esc(p ? p.unit : '')}" placeholder="${t('ph_unit')}">`)}
          ${field(t('buy_price'), numInput('buyPrice', p ? p.buyPrice : '', 'required'))}
          ${field(t('sell_price'), numInput('sellPrice', p ? p.sellPrice : '', 'required'))}
          ${field(p ? t('stock_now') : t('opening_stock'), p ? `<input name="stock" type="number" inputmode="decimal" step="any" value="${esc(p.stock)}">` : numInput('stock', 0))}
          <div class="form-actions"><button class="btn primary big-ish" type="submit">${I.check}${p ? t('save_changes') : t('add_product')}</button></div>
        </form>
      </section>
      <section class="card">
        <div class="card-h"><h3>${t('products')} <span class="count">${list.length}</span></h3><input class="search" data-search="products" placeholder="${t('search')}" value="${esc(state.search)}"></div>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>${t('name')}</th><th class="num">${t('stock')}</th><th class="num">${t('buy_price')}</th><th class="num">${t('sell_price')}</th><th class="num">${t('margin')}</th><th class="num">${t('stock_value')}</th><th></th></tr></thead>
          <tbody data-body="products">${rowsProducts(list)}</tbody>
        </table></div>
      </section>`;
  }
  function rowsProducts(list) {
    const q = state.search.toLowerCase();
    const rows = q ? list.filter((p) => (p.name + ' ' + p.category).toLowerCase().includes(q)) : list;
    if (!rows.length) return `<tr><td colspan="7">${empty(t('no_products_yet'))}</td></tr>`;
    return rows.map((p) => {
      const m = p.sellPrice - p.buyPrice;
      return `<tr><td><div class="pcell">${pimg(p, 'cell-img')}<div><b>${esc(p.name)}</b>${p.category ? `<span class="sub">${esc(p.category)}</span>` : ''}</div></div></td><td class="num">${stockBadge(p)}</td><td class="num">${money(p.buyPrice)}</td><td class="num">${money(p.sellPrice)}</td><td class="num ${signCls(m)}">${money(m)}${p.sellPrice ? `<span class="sub">${pct((m / p.sellPrice) * 100)}</span>` : ''}</td><td class="num">${money(Math.max(p.stock, 0) * p.buyPrice)}</td><td class="acts"><button class="icon-btn" type="button" data-edit="${esc(p.id)}">${t('edit')}</button>${delBtn('products', p.id)}</td></tr>`;
    }).join('');
  }

  // ---------- purchases ----------
  function viewPurchases() {
    const list = state.data.purchases.filter(inPeriod()).sort(byDateDesc);
    return `
      <section class="card">
        <div class="card-h"><h3>${I.purchases}${t('record_purchase')}</h3><span class="hint">${t('purchase_hint')}</span></div>
        ${state.data.products.length ? `<form data-form="purchase" class="form-grid">
          ${field(t('product'), `<select name="productId" required data-pick="purchase">${productOptions()}</select>`, { wide: true })}
          ${field(t('qty'), numInput('qty', '', 'required'))}
          ${field(t('unit_cost'), numInput('unitCost', ''))}
          ${field(t('date'), dateInput('date'))}
          ${field(t('supplier'), '<input name="supplier" maxlength="80">', { optional: true })}
          <div class="form-actions"><button class="btn primary big-ish" type="submit">${I.check}${t('record_purchase')}</button><span class="live-total" data-live="purchase"></span></div>
        </form>` : empty(t('no_products_yet'))}
      </section>
      ${periodBar()}
      <section class="card">
        <div class="card-h"><h3>${t('purchases')} <span class="count">${list.length}</span></h3><input class="search" data-search="purchases" placeholder="${t('search')}" value="${esc(state.search)}"></div>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>${t('date')}</th><th>${t('product')}</th><th class="num">${t('qty')}</th><th class="num">${t('unit_cost')}</th><th class="num">${t('total')}</th><th>${t('supplier')}</th><th></th></tr></thead>
          <tbody data-body="purchases">${rowsPurchases(list)}</tbody>
          ${list.length ? `<tfoot><tr><td colspan="4">${t('total')}</td><td class="num">${money(list.reduce((a, x) => a + x.qty * x.unitCost, 0))}</td><td colspan="2"></td></tr></tfoot>` : ''}
        </table></div>
      </section>`;
  }
  function rowsPurchases(list) {
    const q = state.search.toLowerCase();
    const rows = q ? list.filter((x) => (x.productName + ' ' + x.supplier + ' ' + x.note).toLowerCase().includes(q)) : list;
    if (!rows.length) return `<tr><td colspan="7">${empty(t('no_rows'))}</td></tr>`;
    return rows.slice(0, LIST_LIMIT).map((x) =>
      `<tr><td>${fmtDate(x.date)}</td><td>${esc(x.productName)}</td><td class="num">${qtyFmt(x.qty)}</td><td class="num">${money(x.unitCost)}</td><td class="num">${money(x.qty * x.unitCost)}</td><td>${esc(x.supplier)}</td><td class="acts">${delBtn('purchases', x.id)}</td></tr>`
    ).join('');
  }

  // ---------- expenses ----------
  function viewExpenses() {
    const list = state.data.expenses.filter(inPeriod()).sort(byDateDesc);
    return `
      <section class="card">
        <div class="card-h"><h3>${I.expenses}${t('add_expense')}</h3></div>
        <form data-form="expense" class="form-grid">
          <div class="field wide-all"><div class="cat-tiles">${EXPENSE_CATS.map((c) => `<label class="cat-tile"><input type="radio" name="category" value="${c}" ${c === state.expCat ? 'checked' : ''}><span class="ci">${I[CAT_ICON[c]]}</span><span>${t('cat_' + c)}</span></label>`).join('')}</div></div>
          <div class="field" data-custom-cat ${state.expCat === 'other' ? '' : 'hidden'}><label>${t('custom_category')}</label><input name="customCategory" maxlength="60"></div>
          ${field(t('amount'), numInput('amount', '', 'required class="big-num"'))}
          ${field(t('date'), dateInput('date'))}
          ${field(t('note'), '<input name="note" maxlength="200">', { optional: true })}
          <div class="form-actions"><button class="btn primary big-ish" type="submit">${I.check}${t('add_expense')}</button></div>
        </form>
      </section>
      ${periodBar()}
      <section class="card">
        <div class="card-h"><h3>${t('expenses')} <span class="count">${list.length}</span></h3><input class="search" data-search="expenses" placeholder="${t('search')}" value="${esc(state.search)}"></div>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>${t('date')}</th><th>${t('category')}</th><th>${t('note')}</th><th class="num">${t('amount')}</th><th></th></tr></thead>
          <tbody data-body="expenses">${rowsExpenses(list)}</tbody>
          ${list.length ? `<tfoot><tr><td colspan="3">${t('total')}</td><td class="num">${money(list.reduce((a, e) => a + e.amount, 0))}</td><td></td></tr></tfoot>` : ''}
        </table></div>
      </section>`;
  }
  function rowsExpenses(list) {
    const q = state.search.toLowerCase();
    const rows = q ? list.filter((e) => (catLabel(e.category) + ' ' + e.note).toLowerCase().includes(q)) : list;
    if (!rows.length) return `<tr><td colspan="5">${empty(t('no_expenses'))}</td></tr>`;
    return rows.slice(0, LIST_LIMIT).map((e) =>
      `<tr><td>${fmtDate(e.date)}</td><td><span class="badge">${esc(catLabel(e.category))}</span></td><td>${esc(e.note)}</td><td class="num">${money(e.amount)}</td><td class="acts">${delBtn('expenses', e.id)}</td></tr>`
    ).join('');
  }

  // ---------- settings ----------
  function viewSettings() {
    const s = state.data.settings;
    return `<section class="settings-grid">
      <div class="card"><div class="card-h"><h3>${I.home}${t('store_settings')}</h3></div>
        <form data-form="settings" class="stack-form">
          ${field(t('store_name'), `<input name="storeName" maxlength="80" value="${esc(s.storeName)}" required>`)}
          ${field(t('currency'), `<input name="currency" maxlength="10" value="${esc(s.currency)}" required>`)}
          ${field(t('low_stock_level'), numInput('lowStock', s.lowStock))}
          <div><button class="btn primary" type="submit">${t('save_changes')}</button></div>
        </form>
      </div>
      <div class="card"><div class="card-h"><h3>${I.shop}${t('shop_info')}</h3></div>
        <form data-form="shopinfo" class="stack-form">
          <label class="switch"><input type="checkbox" name="ordersOpen" ${s.ordersOpen !== false ? 'checked' : ''}><span class="track"></span><b>${t('orders_open')}</b></label>
          ${field(t('shop_phone'), `<input name="phone" type="tel" dir="ltr" maxlength="30" value="${esc(s.phone)}">`)}
          ${field(t('shop_address'), `<input name="address" maxlength="160" value="${esc(s.address)}">`)}
          ${field(t('shop_hours'), `<input name="hours" maxlength="80" value="${esc(s.hours)}">`)}
          ${field(t('map_link'), `<input name="mapUrl" type="url" dir="ltr" maxlength="300" placeholder="https://maps.google.com/?q=…" value="${esc(s.mapUrl || '')}">`)}
          ${field(t('hp_link'), `<input name="hesabpayLink" type="url" dir="ltr" maxlength="300" placeholder="https://" value="${esc(s.hesabpayLink)}">`)}
          ${field(t('hp_number'), `<input name="hesabpayNumber" dir="ltr" maxlength="30" value="${esc(s.hesabpayNumber)}">`)}
          <p class="hint">${t('hp_hint')}</p>
          <div><button class="btn primary" type="submit">${t('save_changes')}</button></div>
        </form>
      </div>
      <div class="card"><div class="card-h"><h3>${t('change_password')}</h3></div>
        <form data-form="password" class="stack-form">
          ${field(t('current_password'), '<input name="current" type="password" autocomplete="current-password" required>')}
          ${field(t('new_password'), '<input name="next" type="password" autocomplete="new-password" minlength="6" required>')}
          ${field(t('confirm_password'), '<input name="confirm" type="password" autocomplete="new-password" minlength="6" required>')}
          <div><button class="btn primary" type="submit">${t('change_password')}</button></div>
        </form>
      </div>
      <div class="card"><div class="card-h"><h3>${t('backup')}</h3></div>
        <p class="hint">${t('backup_hint')}</p>
        <div class="form-actions">
          <button class="btn primary" type="button" data-action="backup">${t('download_backup')}</button>
          <label class="btn file-btn">${t('restore_backup')}<input type="file" accept=".json,application/json" data-action="restore"></label>
        </div>
        <p class="muted">${t('n_products', { n: state.data.products.length })} · ${t('n_sales', { n: state.data.sales.length })} · ${t('n_customers', { n: state.data.customers.length })}</p>
        <p class="muted">${t('version', { v: (state.status && state.status.version) || '2.0.0' })}</p>
      </div>
    </section>`;
  }

  const VIEW_FN = { home: viewHome, sell: viewSell, orders: viewOrders, products: viewProducts, purchases: viewPurchases, expenses: viewExpenses, settings: viewSettings };

  function renderOwnerAuth(needsSetup) {
    state.mode = 'auth';
    applyLang();
    const name = (state.status && state.status.storeName) || 'Hakeemi General Store';
    app.innerHTML = `${demoBar()}<div class="auth"><form class="auth-card" data-form="${needsSetup ? 'setup' : 'login'}">
      <div class="auth-top"><span class="logo big">${I.logo}</span>${langBtn()}</div>
      <div><h1>${needsSetup ? t('setup_title') : esc(name)}</h1><p>${needsSetup ? t('setup_hint') : t('login_hint')}</p></div>
      ${needsSetup ? field(t('store_name'), `<input name="storeName" maxlength="80" value="${esc(name)}" required>`) : ''}
      ${needsSetup && state.status && state.status.setupCode ? field(t('setup_code'), '<input name="setupCode" autocomplete="off" required>') : ''}
      ${field(t('password'), `<input name="password" type="password" autocomplete="${needsSetup ? 'new-password' : 'current-password'}" ${needsSetup ? 'minlength="6"' : ''} required autofocus>`)}
      ${needsSetup ? field(t('confirm_password'), '<input name="confirm" type="password" autocomplete="new-password" minlength="6" required>') : ''}
      <button class="btn primary big" type="submit">${needsSetup ? t('create') : t('sign_in')}</button>
      ${needsSetup ? '' : `<a class="link center" href="#shop">${t('back_shop')}</a>`}
    </form></div>`;
  }

  // =====================================================================
  //                            CUSTOMER SHOP
  // =====================================================================
  const cartLines = () => Object.keys(state.cart).map((id) => ({ p: productById(id), qty: state.cart[id] })).filter((l) => l.p && l.qty > 0);
  const saveCart = () => store('cart', JSON.stringify(state.cart));
  function cleanCart() {
    for (const id of Object.keys(state.cart)) {
      const p = productById(id);
      if (!p || p.available <= 0) delete state.cart[id];
      else if (state.cart[id] > p.available) state.cart[id] = p.available;
    }
    saveCart();
  }

  function renderShop() {
    destroyCharts();
    applyLang();
    const st = state.shop.store;
    document.title = st.name;
    const n = cartLines().length;
    const SV = { browse: viewBrowse, cart: viewCart, account: viewAccount, orders: viewMyOrders, done: viewDone };
    app.innerHTML = `${demoBar()}
      <header class="topbar shop-top">
        <button type="button" class="brand plain" data-sview="browse"><span class="logo">${I.logo}</span><div class="brand-text"><div class="brand-name">${esc(st.name)}</div><div class="brand-sub">${t('s_tagline')}</div></div></button>
        <div class="top-actions">
          ${langBtn()}
          ${state.me ? `<button class="chip" type="button" data-sview="orders">${I.orders}<span class="hide-sm">${t('my_orders')}</span></button>` : `<button class="chip" type="button" data-sview="account">${I.user}<span>${t('signin')}</span></button>`}
          <button class="chip cart-chip" type="button" data-sview="cart" aria-label="${t('your_cart')}">${I.sell}${n ? `<b class="dot">${n}</b>` : ''}</button>
        </div>
      </header>
      <div class="shell shop">${(SV[state.sview] || viewBrowse)()}</div>
      ${state.sview === 'browse' && n ? cartBar() : ''}
      <footer class="shop-foot">${esc(st.name)} · ${state.status && state.status.owner ? `<a href="#dash">${t('back_dashboard')}</a>` : `<a href="#owner">${t('owner_signin')}</a>`}</footer>`;
  }

  function viewBrowse() {
    const st = state.shop.store;
    const cats = categoriesOf(state.shop.products);
    const step = (i, ic, key) => `<div class="hstep"><span class="hs-ic">${I[ic]}<b>${i}</b></span><span>${t(key)}</span></div>`;
    return `
      <section class="shop-hero">
        <div class="hero-text">
          <h1>${t('s_welcome', { name: esc(st.name) })}</h1>
          <p>${t('s_tagline')}. ${t('s_pay_line')}.</p>
          <div class="info-chips">
            ${st.phone ? `<a class="info" href="tel:${esc(st.phone)}">${I.phone}<span dir="ltr">${esc(st.phone)}</span></a>` : ''}
            ${st.address ? `<span class="info">${I.pin}<bdi>${esc(st.address)}</bdi></span>` : ''}
            ${st.mapUrl ? `<a class="info strong" href="${esc(st.mapUrl)}" target="_blank" rel="noopener noreferrer">${I.pin}${t('show_map')}</a>` : ''}
            ${st.hours ? `<span class="info">${I.clock}<bdi>${esc(st.hours)}</bdi></span>` : ''}
          </div>
        </div>
        <div class="hero-steps">${step(1, 'bag', 'step1')}${step(2, 'mobile', 'step2')}${step(3, 'shop', 'step3')}</div>
      </section>
      ${!st.ordersOpen ? `<div class="notice">${t('orders_closed_note')}</div>` : ''}
      <label class="searchbox big">${I.search}<input data-search="shop" placeholder="${t('s_search')}" value="${esc(state.shopSearch)}"></label>
      ${cats.length > 1 ? chips('shopcat', cats, state.shopCat) : ''}
      <div class="pgrid" data-pgrid>${shopTiles()}</div>`;
  }
  function shopTiles() {
    const st = state.shop.store;
    const q = state.shopSearch.toLowerCase();
    const ps = state.shop.products.filter((p) => (!state.shopCat || p.category === state.shopCat) && (!q || p.name.toLowerCase().includes(q)));
    if (!ps.length) return empty(t('no_match'));
    return ps.map((p) => {
      const inCart = state.cart[p.id] || 0;
      const out = p.available <= 0;
      return `<div class="pcard ${out ? 'out' : ''} ${inCart ? 'in' : ''}">
        <div class="pimg-wrap">${pimg(p, 'pimg')}${out ? `<span class="sold">${t('out')}</span>` : ''}</div>
        <div class="pbody">
          <div class="pname">${esc(p.name)}</div>
          <div class="pprice">${money(p.price)}${p.unit ? `<span class="punit"> / ${U(p.unit)}</span>` : ''}</div>
          ${inCart ? stepper('c', p.id, inCart) : `<button type="button" class="btn add" data-cadd="${esc(p.id)}" ${out || !st.ordersOpen ? 'disabled' : ''}>${I.plus}${t('add')}</button>`}
        </div>
      </div>`;
    }).join('');
  }
  function cartBar() {
    const lines = cartLines();
    const total = lines.reduce((a, l) => a + l.qty * l.p.price, 0);
    return `<button type="button" class="float-bar" data-sview="cart"><span>${I.sell}${t('items_n', { n: lines.length })}</span><b>${money(total)}</b><span class="fb-go">${t('view_cart')} →</span></button>`;
  }
  const backRow = (to) => `<button type="button" class="back-btn" data-sview="${to || 'browse'}">${I.back}<span>${to === 'browse' || !to ? t('continue_shopping') : t('back')}</span></button>`;

  function viewCart() {
    const st = state.shop.store;
    const lines = cartLines();
    if (!lines.length) return `${backRow()}<div class="card center-card"><div class="big-icon">${I.sell}</div><h2>${t('cart_empty')}</h2><button class="btn primary big" type="button" data-sview="browse">${t('start_shopping')}</button></div>`;
    const total = lines.reduce((a, l) => a + l.qty * l.p.price, 0);
    const payCard = (k) => `<button type="button" class="pay-card ${state.cartPay === k ? 'on' : ''}" data-pay="cart" data-val="${k}"><span class="pc-ic">${k === 'cash' ? I.cash : I.mobile}</span><span class="pc-txt"><b>${t('pay_' + k)}</b><span>${t(k === 'cash' ? 'cash_desc' : 'hp_desc')}</span></span><span class="pc-radio"></span></button>`;
    return `${backRow()}
      <div class="cart-layout">
        <section class="card">
          <h2 class="h2">${t('your_cart')}</h2>
          <div class="lines">${lines.map((l) => `<div class="line">${pimg(l.p, 'line-img')}<div class="line-main"><div class="line-name">${esc(l.p.name)}</div><div class="muted">${money(l.p.price)}${l.p.unit ? ' / ' + U(l.p.unit) : ''}</div></div>${stepper('c', l.p.id, l.qty)}<div class="line-total">${money(l.qty * l.p.price)}</div></div>`).join('')}</div>
          <div class="cart-total"><span>${t('total')}</span><b>${money(total)}</b></div>
        </section>
        <section class="card">
          ${state.me ? `
            <h2 class="h2">${t('how_pay')}</h2>
            <div class="pay-cards">${payCard('cash')}${payCard('hesabpay')}</div>
            ${field(t('note_shop'), `<input data-cnote maxlength="200" value="${esc(state.cartNote)}">`, { optional: true })}
            <button class="btn primary big" type="button" data-action="place-order" ${st.ordersOpen ? '' : 'disabled'}>${I.check}${t('place_order')} · ${money(total)}</button>
            <p class="muted center">${t('ordering_as', { name: esc(state.me.name), phone: '<span dir="ltr">' + esc(state.me.phone) + '</span>' })}</p>`
          : authBlock()}
        </section>
      </div>`;
  }
  function authBlock() {
    const tab = state.authTab;
    return `<h2 class="h2">${t('who_are_you')}</h2><p class="muted">${t('auth_why')}</p>
      <div class="seg2"><button type="button" class="${tab === 'new' ? 'on' : ''}" data-authtab="new">${t('new_customer')}</button><button type="button" class="${tab === 'login' ? 'on' : ''}" data-authtab="login">${t('have_account')}</button></div>
      <form data-form="c-${tab}" class="stack-form">
        ${tab === 'new' ? field(t('your_name'), '<input name="name" required maxlength="60" autocomplete="name">') : ''}
        ${field(t('phone'), '<input name="phone" type="tel" inputmode="tel" required autocomplete="tel" dir="ltr" placeholder="07XX XXX XXX">')}
        ${field(t('pin'), `<input name="password" type="password" required minlength="4" autocomplete="${tab === 'new' ? 'new-password' : 'current-password'}">`)}
        <button class="btn primary big" type="submit">${tab === 'new' ? t('create_account') : t('signin')}</button>
      </form>`;
  }
  function viewAccount() {
    return `${backRow()}<div class="narrow"><section class="card">${authBlock()}</section></div>`;
  }
  function hpBlock(o) {
    const st = state.shop.store;
    return `<div class="pay-note hp">${I.mobile}<div><div>${t('pay_now_hp', { total: money(o.total), n: o.no })}</div>
      ${st.hesabpayNumber ? `<div class="muted">${t('hp_number')}: <b dir="ltr">${esc(st.hesabpayNumber)}</b></div>` : ''}
      ${st.hesabpayLink ? `<a class="btn hp-btn" href="${esc(st.hesabpayLink)}" target="_blank" rel="noopener noreferrer">${t('pay_hp_btn')}</a>` : ''}
      ${!st.hesabpayNumber && !st.hesabpayLink ? `<div class="muted">${t('hp_ask_shop')}</div>` : ''}</div></div>`;
  }
  function viewDone() {
    const o = state.lastOrder;
    if (!o) return viewBrowse();
    return `<div class="narrow"><section class="card done-card">
      <div class="big-check">${I.check}</div>
      <h1>${t('order_received')}</h1>
      <p>${t('order_next')}</p>
      <div class="order-big">#${o.no}</div>
      ${state.shop.store.mapUrl ? `<a class="btn map-btn" href="${esc(state.shop.store.mapUrl)}" target="_blank" rel="noopener noreferrer">${I.pin}${t('show_map')}</a>${state.shop.store.address ? `<p class="muted"><bdi>${esc(state.shop.store.address)}</bdi></p>` : ''}` : ''}
      ${o.payment === 'cash' ? `<div class="pay-note">${I.cash}<div>${t('pay_cash_on_pickup', { total: money(o.total) })}</div></div>` : hpBlock(o)}
      <div class="row-btns"><button class="btn" type="button" data-sview="orders">${t('my_orders')}</button><button class="btn primary" type="button" data-sview="browse">${t('continue_shopping')}</button></div>
    </section></div>`;
  }
  function viewMyOrders() {
    if (!state.me) return viewAccount();
    return `${backRow()}
      <div class="narrow">
        <div class="card-h"><h2 class="h2">${t('hello', { name: esc(state.me.name) })}</h2><button class="chip" type="button" data-action="my-refresh">${I.refresh}${t('refresh')}</button></div>
        ${state.myOrders.length ? state.myOrders.map(myOrderCard).join('') : `<div class="card center-card"><div class="big-icon">${I.orders}</div><p>${t('no_my_orders')}</p><button class="btn primary big" type="button" data-sview="browse">${t('start_shopping')}</button></div>`}
        <p class="center"><button class="link" type="button" data-action="c-logout">${t('signout')}</button></p>
      </div>`;
  }
  function myOrderCard(o) {
    const steps = ['new', 'ready', 'done'];
    const idx = steps.indexOf(o.status);
    return `<article class="card my-order">
      <header class="mo-head"><div class="o-no">#${o.no}</div><div class="muted">${fmtDateTime(o.createdAt)}</div>${o.status === 'cancelled' ? statusPill('cancelled') : ''}</header>
      ${o.status !== 'cancelled' ? `<ol class="progress">${steps.map((s, i) => `<li class="${i <= idx ? 'on' : ''}"><span class="pdot">${i < idx || o.status === 'done' ? I.check : i + 1}</span><span>${t('step_' + s)}</span></li>`).join('')}</ol>` : ''}
      ${orderItems(o)}
      <div class="o-foot"><div class="o-total">${money(o.total)}</div><div class="o-badges">${payBadge(o.payment)}${o.paid ? `<span class="badge ok">${I.check}${t('paid')}</span>` : ''}</div></div>
      ${o.payment === 'hesabpay' && !o.paid && o.status !== 'cancelled' ? hpBlock(o) : ''}
      ${o.status === 'new' ? `<div class="o-acts"><button class="icon-btn danger" type="button" data-confirm data-ccancel="${esc(o.id)}">${t('cancel_order')}</button></div>` : ''}
    </article>`;
  }

  // =====================================================================
  //                                EVENTS
  // =====================================================================
  const formData = (form) => Object.fromEntries(new FormData(form).entries());
  function armConfirm(el) {
    if (el.classList.contains('confirm')) return true;
    el.classList.add('confirm');
    el.dataset.label = el.textContent;
    el.textContent = t('sure');
    setTimeout(() => { if (el.isConnected) { el.classList.remove('confirm'); el.textContent = el.dataset.label; } }, 3500);
    return false;
  }

  app.addEventListener('submit', async (ev) => {
    const form = ev.target.closest('form[data-form]');
    if (!form) return;
    ev.preventDefault();
    const kind = form.dataset.form;
    const d = formData(form);
    const btn = form.querySelector('[type=submit]');
    if (btn) btn.disabled = true;
    try {
      if (kind === 'setup' || kind === 'login') {
        if (kind === 'setup' && d.password !== d.confirm) return toast(t('err_password_match'), true);
        try {
          await call('POST', kind === 'setup' ? '/api/setup' : '/api/login', d);
          if (location.hash !== '#dash') { history.replaceState(null, '', '#dash'); }
          await boot();
        } catch (e) { toast(errText(e), true); }
        return;
      }
      if (kind === 'c-new' || kind === 'c-login') {
        try {
          const res = await call('POST', kind === 'c-new' ? '/api/c/signup' : '/api/c/login', d);
          state.me = res.customer;
          state.myOrders = (await call('GET', '/api/c/orders')).orders;
          if (state.sview === 'account') state.sview = cartLines().length ? 'cart' : 'browse';
          renderShop();
          toast(t('account_created', { name: state.me.name }));
        } catch (e) { toast(errText(e), true); }
        return;
      }
      if (kind === 'product') {
        if (typeof state.photo === 'string') d.imageData = state.photo;
        if (state.photo === null) d.removeImage = true;
        const editing = state.editing;
        const ok = await mutate(editing ? 'PUT' : 'POST', editing ? '/api/products/' + editing : '/api/products', d, 'product_saved');
        if (ok) { state.photo = undefined; state.editing = null; rerender(); }
        return;
      }
      if (kind === 'purchase') return void (await mutate('POST', '/api/purchases', d, 'purchase_saved'));
      if (kind === 'expense') {
        state.expCat = d.category || 'other';
        if (d.category === 'other' && (d.customCategory || '').trim()) d.category = d.customCategory.trim();
        delete d.customCategory;
        return void (await mutate('POST', '/api/expenses', d, 'expense_saved'));
      }
      if (kind === 'settings') return void (await mutate('PUT', '/api/settings', d, 'saved'));
      if (kind === 'shopinfo') {
        d.ordersOpen = form.elements.ordersOpen.checked;
        return void (await mutate('PUT', '/api/settings', d, 'saved'));
      }
      if (kind === 'password') {
        if (d.next !== d.confirm) return toast(t('err_password_match'), true);
        try { await call('POST', '/api/password', { current: d.current, next: d.next }); form.reset(); toast(t('password_changed')); }
        catch (e) { toast(errText(e), true); }
      }
    } finally {
      if (btn && btn.isConnected) btn.disabled = false;
    }
  });

  app.addEventListener('click', async (ev) => {
    const el = ev.target.closest('button, a[data-demo], [data-action]');
    if (!el || el.disabled) return;
    const ds = el.dataset;
    if ('confirm' in ds && !armConfirm(el)) return;

    if (ds.demo) {
      ev.preventDefault();
      window.DemoAPI.owner = ds.demo === 'owner' ? true : window.DemoAPI.owner;
      const target = ds.demo === 'owner' ? '#dash' : '#shop';
      if (location.hash !== target) location.hash = target; else boot();
      return;
    }
    // ----- owner -----
    if (ds.view) { state.view = ds.view; state.search = ''; state.editing = null; state.photo = undefined; store('view', state.view); renderOwner(); window.scrollTo(0, 0); return; }
    if (ds.period) {
      state.period = ds.period; store('period', state.period);
      if (state.period === 'custom' && !state.from) { state.from = Core.today().slice(0, 8) + '01'; state.to = Core.today(); }
      rerender(); return;
    }
    if (ds.edit) { state.editing = ds.edit; state.photo = undefined; renderOwner(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (ds.del) {
      if (ds.del === 'products' && state.editing === ds.id) state.editing = null;
      await mutate('DELETE', '/api/' + ds.del + '/' + ds.id, undefined, 'deleted');
      return;
    }
    if (ds.add) {
      const p = productById(ds.add);
      const cur0 = state.ticket[p.id];
      const q = (cur0 ? cur0.qty : 0) + 1;
      if (q > p.stock) return toast(t('err_stock_short', { name: p.name, n: qtyFmt(p.stock) }), true);
      state.ticket[p.id] = { qty: q, price: cur0 ? cur0.price : p.sellPrice };
      rerender(); return;
    }
    if (ds.sellcat !== undefined) { state.sellCat = ds.sellcat; rerender(); return; }
    if (ds.ofilter) { state.orderFilter = ds.ofilter; rerender(); return; }
    if (ds.ostatus) {
      await mutate('POST', '/api/orders/' + ds.id + '/status', { status: ds.ostatus, date: Core.today() }, 'order_updated');
      return;
    }
    if (ds.step) {
      const d = Number(ds.d);
      if (ds.step === 't') {
        const l = state.ticket[ds.id]; const p = productById(ds.id);
        if (!l || !p) return;
        const q = l.qty + d;
        if (q > p.stock) return toast(t('err_stock_short', { name: p.name, n: qtyFmt(p.stock) }), true);
        if (q <= 0) delete state.ticket[ds.id]; else l.qty = q;
      } else {
        const p = productById(ds.id);
        if (!p) return;
        const q = (state.cart[ds.id] || 0) + d;
        if (q > p.available) return toast(t('err_stock_short', { name: p.name, n: qtyFmt(p.available) }), true);
        if (q <= 0) delete state.cart[ds.id]; else state.cart[ds.id] = q;
        saveCart();
      }
      rerender(); return;
    }
    if (ds.pay) { if (ds.pay === 'sell') state.sellPay = ds.val; else state.cartPay = ds.val; rerender(); return; }
    // ----- customer -----
    if (ds.sview) {
      state.sview = ds.sview;
      if (ds.sview === 'orders' && state.me) refreshMyOrders(false);
      renderShop(); window.scrollTo(0, 0); return;
    }
    if (ds.shopcat !== undefined) { state.shopCat = ds.shopcat; rerender(); return; }
    if (ds.cadd) {
      const p = productById(ds.cadd);
      if (!p || p.available <= 0) return;
      state.cart[p.id] = Math.min((state.cart[p.id] || 0) + 1, p.available);
      saveCart(); rerender(); return;
    }
    if (ds.authtab) { state.authTab = ds.authtab; rerender(); return; }
    if (ds.ccancel) {
      try {
        const res = await call('POST', '/api/c/orders/' + ds.ccancel + '/cancel', {});
        state.myOrders = res.orders; state.shop = res.shop; rerender(); toast(t('order_cancelled'));
      } catch (e) { toast(errText(e), true); }
      return;
    }
    const action = ds.action;
    if (!action) return;
    if (action === 'lang') {
      lang = lang === 'en' ? 'fa' : 'en'; store('lang', lang);
      if (state.mode === 'auth') renderOwnerAuth(!state.status.setup); else rerender();
    } else if (action === 'logout') {
      try { await call('POST', '/api/logout', {}); } catch (_) { /* ignore */ }
      if (DEMO) window.DemoAPI.owner = false;
      stopPolling(); state.data = null;
      if (location.hash !== '#shop') location.hash = '#shop'; else boot();
    } else if (action === 'reload') {
      location.reload();
    } else if (action === 'cancel-edit') {
      state.editing = null; state.photo = undefined; renderOwner();
    } else if (action === 'photo-remove') {
      state.photo = null; rerender();
    } else if (action === 'ticket-clear') {
      state.ticket = {}; rerender();
    } else if (action === 'to-ticket') {
      const tk = document.getElementById('ticket');
      if (tk) tk.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (action === 'ticket-sell') {
      const items = ticketLines().map((l) => ({ productId: l.p.id, qty: l.qty, unitPrice: l.price }));
      const ok = await mutate('POST', '/api/sales/batch', { items, date: Core.today(), payment: state.sellPay, customer: state.ticketCustomer }, 'sale_saved');
      if (ok) { state.ticket = {}; state.ticketCustomer = ''; rerender(); }
    } else if (action === 'backup') {
      try {
        const data = await call('GET', '/api/backup');
        const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'hakeemi-store-backup-' + Core.today() + '.json';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        if (state.mode === 'owner') { state.data.lastBackupAt = new Date().toISOString(); rerender(); }
      } catch (e) { toast(errText(e), true); }
    } else if (action === 'place-order') {
      el.disabled = true;
      try {
        const items = cartLines().map((l) => ({ productId: l.p.id, qty: l.qty }));
        const res = await call('POST', '/api/c/orders', { items, payment: state.cartPay, note: state.cartNote });
        state.lastOrder = res.order; state.myOrders = res.orders; state.shop = res.shop;
        state.cart = {}; saveCart(); state.cartNote = ''; state.sview = 'done';
        renderShop(); window.scrollTo(0, 0); toast(t('order_placed_toast'));
      } catch (e) {
        if (e.status === 401) { state.me = null; renderShop(); }
        else { try { state.shop = await call('GET', '/api/shop'); cleanCart(); rerender(); } catch (_) { /* ignore */ } }
        toast(errText(e), true);
      }
    } else if (action === 'my-refresh') {
      await refreshMyOrders(true);
    } else if (action === 'c-logout') {
      try { await call('POST', '/api/c/logout', {}); } catch (_) { /* ignore */ }
      state.me = null; state.myOrders = []; state.sview = 'browse'; renderShop();
    }
  });

  app.addEventListener('change', async (ev) => {
    const el = ev.target;
    if (el.dataset.action === 'restore' && el.files && el.files[0]) {
      const reader = new FileReader();
      reader.onload = async () => {
        let parsed;
        try { parsed = JSON.parse(reader.result); } catch (_) { return toast(t('err_bad_backup'), true); }
        await mutate('POST', '/api/restore', parsed, 'restored');
      };
      reader.readAsText(el.files[0]);
      el.value = '';
      return;
    }
    if ('photo' in el.dataset && el.files && el.files[0]) {
      try {
        state.photo = await resizeImage(el.files[0]);
        const prev = app.querySelector('[data-photo-prev]');
        if (prev) prev.innerHTML = `<img src="${state.photo}" alt="">`;
      } catch (e) { toast(errText(e), true); }
      el.value = '';
      return;
    }
    if (el.dataset.range) { state[el.dataset.range] = el.value; store(el.dataset.range, el.value); rerender(); return; }
    if (el.name === 'category' && el.type === 'radio') {
      state.expCat = el.value;
      const box = el.form.querySelector('[data-custom-cat]');
      if (box) box.hidden = el.value !== 'other';
      return;
    }
    if (el.dataset.tprice) { rerender(); return; }
    if (el.dataset.pick === 'purchase') {
      const p = state.data.products.find((x) => x.id === el.value);
      if (p) el.form.elements.unitCost.value = p.buyPrice;
      updateLive(el.form);
    }
  });

  app.addEventListener('input', (ev) => {
    const el = ev.target;
    if (el.dataset.search) {
      const v = el.dataset.search;
      if (v === 'sellgrid') { state.sellSearch = el.value; const box = app.querySelector('[data-tiles]'); if (box) box.innerHTML = sellTiles(); return; }
      if (v === 'shop') { state.shopSearch = el.value; const box = app.querySelector('[data-pgrid]'); if (box) box.innerHTML = shopTiles(); return; }
      state.search = el.value;
      const body = app.querySelector(`[data-body="${v}"]`);
      if (!body) return;
      if (v === 'products') body.innerHTML = rowsProducts(state.data.products.slice().sort(byName));
      else if (v === 'sales') body.innerHTML = rowsSales(state.data.sales.filter(inPeriod()).sort(byDateDesc));
      else if (v === 'purchases') body.innerHTML = rowsPurchases(state.data.purchases.filter(inPeriod()).sort(byDateDesc));
      else if (v === 'expenses') body.innerHTML = rowsExpenses(state.data.expenses.filter(inPeriod()).sort(byDateDesc));
      return;
    }
    if (el.dataset.tprice) { const l = state.ticket[el.dataset.tprice]; if (l) { const n = Number(el.value); l.price = Number.isFinite(n) && n >= 0 ? n : l.price; } return; }
    if ('tcustomer' in el.dataset) { state.ticketCustomer = el.value; return; }
    if ('cnote' in el.dataset) { state.cartNote = el.value; return; }
    if (el.form && el.form.dataset.form === 'purchase') updateLive(el.form);
  });

  function updateLive(form) {
    const out = form.querySelector('[data-live="purchase"]');
    if (!out) return;
    const p = state.data.products.find((x) => x.id === form.elements.productId.value);
    if (!p) { out.innerHTML = ''; return; }
    const qty = Number(form.elements.qty.value) || 0;
    const cost = form.elements.unitCost.value === '' ? p.buyPrice : Number(form.elements.unitCost.value) || 0;
    out.innerHTML = `${t('total')}: <b>${money(qty * cost)}</b> · ${t('in_stock', { n: qtyFmt(p.stock), unit: U(p.unit) })}`;
  }

  async function refreshMyOrders(show) {
    try {
      const [o, s] = await Promise.all([call('GET', '/api/c/orders'), call('GET', '/api/shop')]);
      state.myOrders = o.orders; state.shop = s;
      if (state.mode === 'shop') rerender();
    } catch (e) { if (show) toast(errText(e), true); }
  }

  // ---------- sounds & polling ----------
  let audioCtx = null;
  document.addEventListener('pointerdown', () => { try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); } catch (_) { /* no sound */ } }, { once: true });
  function beep() {
    if (!audioCtx) return;
    try {
      [0, 0.22].forEach((delay) => {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.frequency.value = 880; o.connect(g); g.connect(audioCtx.destination);
        const t0 = audioCtx.currentTime + delay;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.3, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18);
        o.start(t0); o.stop(t0 + 0.2);
      });
    } catch (_) { /* ignore */ }
  }
  // customers: keep "My orders" fresh while it is open
  setInterval(() => {
    if (!DEMO && state.mode === 'shop' && state.sview === 'orders' && state.me && !document.hidden) refreshMyOrders(false);
  }, 30000);

  function stopPolling() { clearInterval(pollTimer); pollTimer = null; }
  function startPolling() {
    stopPolling();
    if (DEMO) return;
    pollTimer = setInterval(async () => {
      if (state.mode !== 'owner' || document.hidden) return;
      try {
        const st = await call('GET', '/api/status');
        if (!st.owner) { stopPolling(); return boot(); }
        const known = state.data.orders.filter((o) => o.status === 'new').length;
        if (st.newOrders !== known) {
          const grew = st.newOrders > known;
          state.data = await call('GET', '/api/data');
          const typing = document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
          if (!typing && ['home', 'orders'].includes(state.view)) rerender();
          else { const tab = app.querySelector('[data-view="orders"].tab'); if (tab) { let dot = tab.querySelector('.dot'); if (!dot) { dot = document.createElement('b'); dot.className = 'dot'; tab.appendChild(dot); } dot.textContent = st.newOrders; } }
          if (grew) { toast(t('new_order_toast')); beep(); }
        }
      } catch (_) { /* offline: try again later */ }
    }, 30000);
  }

  // ================= boot =================
  async function boot() {
    applyLang();
    try {
      const st = await call('GET', '/api/status');
      state.status = st;
      if (!st.setup) return renderOwnerAuth(true);
      const hash = location.hash;
      if (hash === '#owner' && !st.owner) return renderOwnerAuth(false);
      if (st.owner && hash !== '#shop') {
        state.mode = 'owner';
        state.data = await call('GET', '/api/data');
        for (const id of Object.keys(state.ticket)) if (!productById(id)) delete state.ticket[id];
        renderOwner();
        startPolling();
        return;
      }
      stopPolling();
      state.mode = 'shop';
      state.me = st.customer;
      state.shop = await call('GET', '/api/shop');
      cleanCart();
      if (state.me) { try { state.myOrders = (await call('GET', '/api/c/orders')).orders; } catch (_) { state.myOrders = []; } }
      if (state.sview === 'done' && !state.lastOrder) state.sview = 'browse';
      renderShop();
    } catch (e) {
      app.innerHTML = `<div class="boot">${esc(errText(e))} · <button class="link" type="button" data-action="reload">↻</button></div>`;
    }
  }
  window.addEventListener('hashchange', boot);
  boot();
})();
