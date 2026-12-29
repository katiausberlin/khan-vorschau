/* Seite aus den Restaurant-Daten aufbauen: Speisekarte, Bestellung, Reservierung, Sprachen. */
(() => {
  'use strict';
  const R = window.RESTAURANT;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KEY = { cart: R.id + '-cart-v1', lang: R.id + '-lang', name: R.id + '-name' };
  const LOCALE = { en: 'en-GB', tr: 'tr-TR', de: 'de-DE' };

  /* ---------- Texte der Oberfläche ---------- */
  const UI = {
    en: {
      skip: 'Skip to the menu',
      'nav.menu': 'Menu &amp; order', 'nav.roast': 'Sunday Roast', 'nav.visit': 'Find us', 'nav.book': 'Book a table',
      order: 'Order', 'cta.order': 'Order online',
      'hero.h1': 'Fire, spice and a table <em>in the garden.</em>',
      'hero.lead': 'Indian curries and European classics — open every day from 11am till late, for lunch and dinner.',
      'status.open': 'Open now · till late', 'status.closed': 'Opens daily at {open}',
      reviews: '{v} on Google',
      'f1.t': 'Open 7 days', 'f1.d': '11am till late, for lunch and dinner.',
      'f2.t': 'Two menus', 'f2.d': 'Indian and European — plus seafood and desserts.',
      'f3.d': 'Two courses for {price}, {from} – {until}.',
      'f4.t': 'For 20 years', 'f4.d': 'The same place, the same host: Mr.&nbsp;Khan.',
      'about.over': 'About Khan', 'about.h2': 'A passion <em>to serve.</em>',
      'menu.over': 'Menu &amp; online order', 'menu.h2': 'Pick your dishes, <em>send the order.</em>',
      'menu.p': 'Add dishes, choose how spicy you like your curry and send the order to us on WhatsApp.',
      'menu.note': 'Prices in Turkish lira. <b class="veg">V</b> vegetarian.', 'veg': 'Vegetarian',
      'add.aria': 'Add {name}', added: 'Added: {name}', nottoday: 'Not today',
      'spice.q': 'How spicy?', mild: 'Mild', medium: 'Medium', hot: 'Hot', veryhot: 'Very hot', cancel: 'Cancel',
      'roast.every': 'Every Sunday', 'roast.h2': 'Sunday Roast, <em>two courses.</em>', 'roast.p': 'Main course plus starter or dessert.',
      'roast.two': 'Two courses', 'roast.cta': 'Book for Sunday',
      'roast.starters': 'Starters', 'roast.mains': 'Main course', 'roast.dessert': 'Dessert',
      'hours.daily': 'Every day', 'hours.value': '{open} – late', 'hours.meals': 'Lunch and dinner', 'hours.days': '7 days a week',
      directions: 'Get directions',
      'book.over': 'Reservations', 'book.h3': 'Book a table on WhatsApp', 'book.hint': 'We confirm your table in the chat.',
      date: 'Date', time: 'Time', guests: 'Guests', name: 'Your name', note: 'Note (optional)', when: 'When',
      'ticket.h': 'Your table', send: 'Send on WhatsApp',
      'foot.order': 'Order &amp; bookings', 'foot.follow': 'Follow us', 'foot.reviews': 'Google reviews',
      obar: 'View order', 'cart.h': 'Your order', 'cart.empty': 'Your order is empty.', total: 'Total',
      'type.q': 'How would you like it?', takeaway: 'Take away', delivery: 'Delivery', table: 'At the restaurant',
      addr: 'Delivery address', asap: 'As soon as possible', onote: 'Note for the kitchen (optional)',
      'send.order': 'Send order on WhatsApp', clear: 'Clear order',
      'err.name': 'Please enter your name.', 'err.addr': 'Please enter the delivery address.',
      'order.hours': 'We take online orders every day from {ofrom} to {ountil}, for pick-up at the restaurant from {pfrom}.',
      'pickup.time': 'Pick-up time',
      'rev.over': 'Google reviews', 'rev.h2': 'What our guests <em>say.</em>', 'rev.on': 'on Google', 'rev.all': 'Read all reviews on Google', 'rev.src': 'Google review', 'rev.note': 'Summarised from the reviews on Google.',
      'order.short': 'Online orders {ofrom} – {ountil}', 'order.saved': 'Your selection stays saved on this device.',
      'cart.extra': 'Anything to go with it?',
      'dock.menu': 'Menu', 'dock.book': 'Book', 'dock.call': 'Call', 'dock.map': 'Directions'
    },
    tr: {
      skip: 'Menüye geç',
      'nav.menu': 'Menü &amp; sipariş', 'nav.roast': 'Sunday Roast', 'nav.visit': 'Bize ulaşın', 'nav.book': 'Masa ayırt',
      order: 'Sipariş', 'cta.order': 'Online sipariş',
      'hero.h1': 'Ateş, baharat ve <em>bahçede bir masa.</em>',
      'hero.lead': 'Hint körileri ve Avrupa klasikleri — her gün 11:00’den geç saatlere kadar, öğle ve akşam yemeği için açığız.',
      'status.open': 'Şu an açık · geç saate kadar', 'status.closed': 'Her gün {open}’de açılır',
      reviews: 'Google’da {v}',
      'f1.t': 'Haftanın 7 günü açık', 'f1.d': '11:00’den geç saatlere kadar, öğle ve akşam yemeği.',
      'f2.t': 'İki mutfak', 'f2.d': 'Hint ve Avrupa — ayrıca deniz ürünleri ve tatlılar.',
      'f3.d': 'İki çeşit {price}, {from} – {until}.',
      'f4.t': '20 yıldır', 'f4.d': 'Aynı yer, aynı sahip: Bay&nbsp;Khan.',
      'about.over': 'Khan hakkında', 'about.h2': 'Hizmet <em>tutkusu.</em>',
      'menu.over': 'Menü &amp; online sipariş', 'menu.h2': 'Yemeklerini seç, <em>siparişini gönder.</em>',
      'menu.p': 'Yemekleri ekleyin, körinizin acı seviyesini seçin ve siparişi WhatsApp’tan bize gönderin.',
      'menu.note': 'Fiyatlar Türk lirasıdır. <b class="veg">V</b> vejetaryen.', 'veg': 'Vejetaryen',
      'add.aria': '{name} ekle', added: 'Eklendi: {name}', nottoday: 'Bugün yok',
      'spice.q': 'Ne kadar acı?', mild: 'Az acılı', medium: 'Orta', hot: 'Acı', veryhot: 'Çok acı', cancel: 'Vazgeç',
      'roast.every': 'Her Pazar', 'roast.h2': 'Sunday Roast, <em>iki çeşit.</em>', 'roast.p': 'Ana yemek ve yanında başlangıç ya da tatlı.',
      'roast.two': 'İki çeşit', 'roast.cta': 'Pazar için masa ayırt',
      'roast.starters': 'Başlangıçlar', 'roast.mains': 'Ana yemek', 'roast.dessert': 'Tatlı',
      'hours.daily': 'Her gün', 'hours.value': '{open} – geç saate kadar', 'hours.meals': 'Öğle ve akşam yemeği', 'hours.days': 'Haftanın 7 günü',
      directions: 'Yol tarifi al',
      'book.over': 'Rezervasyon', 'book.h3': 'WhatsApp’tan masa ayırt', 'book.hint': 'Masanızı sohbette onaylıyoruz.',
      date: 'Tarih', time: 'Saat', guests: 'Kişi sayısı', name: 'Adınız', note: 'Not (isteğe bağlı)', when: 'Saat',
      'ticket.h': 'Masanız', send: 'WhatsApp’tan gönder',
      'foot.order': 'Sipariş &amp; rezervasyon', 'foot.follow': 'Bizi takip edin', 'foot.reviews': 'Google yorumları',
      obar: 'Siparişi gör', 'cart.h': 'Siparişiniz', 'cart.empty': 'Siparişiniz boş.', total: 'Toplam',
      'type.q': 'Nasıl istersiniz?', takeaway: 'Gel al', delivery: 'Adrese teslim', table: 'Restoranda',
      addr: 'Teslimat adresi', asap: 'En kısa sürede', onote: 'Mutfağa not (isteğe bağlı)',
      'send.order': 'Siparişi WhatsApp’tan gönder', clear: 'Siparişi temizle',
      'err.name': 'Lütfen adınızı girin.', 'err.addr': 'Lütfen teslimat adresini girin.',
      'order.hours': 'Online siparişleri her gün {ofrom} – {ountil} saatleri arasında alıyoruz; siparişler {pfrom} itibarıyla restorandan teslim alınabilir.',
      'pickup.time': 'Teslim alma saati',
      'rev.over': 'Google yorumları', 'rev.h2': 'Misafirlerimiz <em>ne diyor?</em>', 'rev.on': 'Google’da', 'rev.all': 'Tüm yorumları Google’da oku', 'rev.src': 'Google yorumu', 'rev.note': 'Google’daki yorumlardan özetlenmiştir.',
      'order.short': 'Online sipariş {ofrom} – {ountil}', 'order.saved': 'Seçiminiz bu cihazda kayıtlı kalır.',
      'cart.extra': 'Yanına bir şey ister misiniz?',
      'dock.menu': 'Menü', 'dock.book': 'Rezervasyon', 'dock.call': 'Ara', 'dock.map': 'Yol tarifi'
    },
    de: {
      skip: 'Zur Speisekarte springen',
      'nav.menu': 'Speisekarte', 'nav.roast': 'Sunday Roast', 'nav.visit': 'Anfahrt', 'nav.book': 'Tisch reservieren',
      order: 'Bestellung', 'cta.order': 'Online bestellen',
      'hero.h1': 'Feuer, Gewürze und ein Tisch <em>im Garten.</em>',
      'hero.lead': 'Indische Currys und europäische Klassiker — täglich ab 11 Uhr bis spät geöffnet, mittags und abends.',
      'status.open': 'Jetzt geöffnet · bis spät', 'status.closed': 'Öffnet täglich um {open} Uhr',
      reviews: '{v} auf Google',
      'f1.t': '7 Tage geöffnet', 'f1.d': 'Ab 11 Uhr bis spät, mittags und abends.',
      'f2.t': 'Zwei Küchen', 'f2.d': 'Indisch und europäisch — dazu Meeresfrüchte und Desserts.',
      'f3.d': 'Zwei Gänge für {price}, {from} – {until} Uhr.',
      'f4.t': 'Seit 20 Jahren', 'f4.d': 'Derselbe Ort, derselbe Gastgeber: Herr&nbsp;Khan.',
      'about.over': 'Über Khan', 'about.h2': 'Gastgeber <em>aus Leidenschaft.</em>',
      'menu.over': 'Speisekarte &amp; Online-Bestellung', 'menu.h2': 'Gerichte wählen, <em>Bestellung senden.</em>',
      'menu.p': 'Gerichte hinzufügen, die Schärfe für das Curry wählen und die Bestellung per WhatsApp an uns senden.',
      'menu.note': 'Preise in türkischen Lira. <b class="veg">V</b> vegetarisch.', 'veg': 'Vegetarisch',
      'add.aria': '{name} hinzufügen', added: 'Hinzugefügt: {name}', nottoday: 'Heute nicht',
      'spice.q': 'Wie scharf?', mild: 'Mild', medium: 'Mittel', hot: 'Scharf', veryhot: 'Sehr scharf', cancel: 'Abbrechen',
      'roast.every': 'Jeden Sonntag', 'roast.h2': 'Sunday Roast, <em>zwei Gänge.</em>', 'roast.p': 'Hauptgang plus Vorspeise oder Dessert.',
      'roast.two': 'Zwei Gänge', 'roast.cta': 'Für Sonntag reservieren',
      'roast.starters': 'Vorspeisen', 'roast.mains': 'Hauptgang', 'roast.dessert': 'Dessert',
      'hours.daily': 'Täglich', 'hours.value': '{open} Uhr – spät', 'hours.meals': 'Mittag- und Abendessen', 'hours.days': '7 Tage die Woche',
      directions: 'Route anzeigen',
      'book.over': 'Reservierung', 'book.h3': 'Tisch per WhatsApp reservieren', 'book.hint': 'Wir bestätigen Ihren Tisch im Chat.',
      date: 'Datum', time: 'Uhrzeit', guests: 'Gäste', name: 'Ihr Name', note: 'Hinweis (optional)', when: 'Wann',
      'ticket.h': 'Ihr Tisch', send: 'Per WhatsApp senden',
      'foot.order': 'Bestellung &amp; Reservierung', 'foot.follow': 'Folgen Sie uns', 'foot.reviews': 'Google-Bewertungen',
      obar: 'Bestellung ansehen', 'cart.h': 'Ihre Bestellung', 'cart.empty': 'Ihre Bestellung ist leer.', total: 'Summe',
      'type.q': 'Wie möchten Sie es?', takeaway: 'Abholen', delivery: 'Lieferung', table: 'Im Restaurant',
      addr: 'Lieferadresse', asap: 'So bald wie möglich', onote: 'Hinweis für die Küche (optional)',
      'send.order': 'Bestellung per WhatsApp senden', clear: 'Bestellung leeren',
      'err.name': 'Bitte geben Sie Ihren Namen ein.', 'err.addr': 'Bitte geben Sie die Lieferadresse ein.',
      'order.hours': 'Online-Bestellungen nehmen wir täglich von {ofrom} bis {ountil} Uhr an, Abholung im Restaurant ab {pfrom} Uhr.',
      'pickup.time': 'Abholzeit',
      'rev.over': 'Google-Bewertungen', 'rev.h2': 'Das sagen <em>unsere Gäste.</em>', 'rev.on': 'auf Google', 'rev.all': 'Alle Bewertungen auf Google lesen', 'rev.src': 'Google-Bewertung', 'rev.note': 'Zusammengefasst aus den Bewertungen auf Google.',
      'order.short': 'Online-Bestellung {ofrom} – {ountil} Uhr', 'order.saved': 'Ihre Auswahl bleibt auf diesem Gerät gespeichert.',
      'cart.extra': 'Noch etwas dazu?',
      'dock.menu': 'Speisekarte', 'dock.book': 'Reservieren', 'dock.call': 'Anrufen', 'dock.map': 'Route'
    }
  };
  /* Die Nachricht ans Restaurant ist immer englisch. */
  const MSG = { takeaway: 'Take away', delivery: 'Delivery', table: 'At the restaurant', asap: 'As soon as possible', mild: 'mild', medium: 'medium', hot: 'hot', veryhot: 'very hot' };

  let lang = (() => {
    let s = null;
    try { s = localStorage.getItem(KEY.lang); } catch (e) { /* ohne Speicher weiter */ }
    if (s && UI[s]) return s;
    const want = (navigator.languages || [navigator.language || 'en']).map(x => x.slice(0, 2).toLowerCase());
    return want.find(x => UI[x]) || 'en';
  })();

  const rate = () => lang === 'en' ? R.rating.value : String(R.rating.value).replace('.', ',');
  const money = n => n + '\u00a0' + R.currency; // ohne Tausenderpunkt, wie auf der gedruckten Karte
  const L = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[lang] || v.en) : v;
  const VARS = () => ({ open: R.hours.open, ofrom: R.hours.orderFrom || R.hours.open, ountil: R.hours.orderUntil || R.hours.lastOrders, pfrom: R.hours.pickupFrom || R.hours.orderFrom || R.hours.open, price: money(R.roast.price), from: R.roast.from, until: R.roast.until });
  const t = (k, vars) => {
    let s = (UI[lang] && UI[lang][k]) || UI.en[k] || k;
    Object.entries({ ...VARS(), ...(vars || {}) }).forEach(([a, b]) => { s = s.replaceAll('{' + a + '}', b); });
    return s;
  };

  /* ---------- Gerichte ---------- */
  const ITEMS = new Map();
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  R.menu.forEach(sec => sec.groups.forEach((g, gi) => g.items.forEach(it => {
    it.id = `${sec.id}-${gi}-${slug(it.n)}`;
    ITEMS.set(it.id, { it, spice: !!g.spice, extra: !!(g.extra || it.extra) });
  })));

  /* ---------- Zeit am Ort des Restaurants ---------- */
  const toMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const toHM = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  const OPEN = toMin(R.hours.open);
  const LAST = toMin(R.hours.lastOrders);
  function now() {
    const opt = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' };
    let f;
    try { f = new Intl.DateTimeFormat('en-CA', { ...opt, timeZone: R.timezone }); } catch (e) { f = new Intl.DateTimeFormat('en-CA', opt); }
    const p = {};
    f.formatToParts(new Date()).forEach(x => { p[x.type] = x.value; });
    return { date: `${p.year}-${p.month}-${p.day}`, mins: (Number(p.hour) % 24) * 60 + Number(p.minute) };
  }
  const addDays = (date, n) => { const d = new Date(date + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const weekday = date => new Date(date + 'T12:00:00Z').getUTCDay();
  const niceDate = (date, loc, year) => new Date(date + 'T12:00:00Z').toLocaleDateString(loc, { weekday: 'short', day: 'numeric', month: 'long', year: year ? 'numeric' : undefined, timeZone: 'UTC' });

  /* ---------- Bestellung ---------- */
  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem(KEY.cart) || '[]').filter(l => l && ITEMS.has(l.id) && !ITEMS.get(l.id).it.off && l.qty > 0);
  } catch (e) { cart = []; }
  let stored = true; // false, wenn das Gerät nichts speichern lässt – dann verspricht die Seite es auch nicht
  const save = () => { try { localStorage.setItem(KEY.cart, JSON.stringify(cart)); stored = true; } catch (e) { stored = false; } };
  const remember = name => { try { localStorage.setItem(KEY.name, name); } catch (e) { /* ohne Speicher weiter */ } };
  const count = () => cart.reduce((a, l) => a + l.qty, 0);
  const total = () => cart.reduce((a, l) => a + l.qty * ITEMS.get(l.id).it.p, 0);
  function add(id, spice, quiet) {
    const line = cart.find(l => l.id === id && l.spice === (spice || null));
    if (line) line.qty += 1; else cart.push({ id, spice: spice || null, qty: 1 });
    save(); paintCart();
    if (!quiet) toast(t('added', { name: ITEMS.get(id).it.n }));
  }

  let toastTimer;
  function toast(text) {
    const el = $('[data-toast]');
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ---------- Feste Teile der Seite ---------- */
  function paintStatic() {
    document.documentElement.lang = lang;
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $$('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    $$('[data-name]').forEach(el => { el.textContent = R.name; });
    $$('[data-kind]').forEach(el => { el.textContent = L(R.kind); });
    $$('[data-place]').forEach(el => { el.textContent = R.place; });
    $$('[data-phone]').forEach(el => { el.textContent = R.phone.show; });
    $$('[data-tel]').forEach(el => { el.href = 'tel:' + R.phone.tel; });

    const hero = $('[data-img="hero"]');
    if (!hero.getAttribute('src')) hero.src = R.images.hero.src;
    hero.alt = R.images.hero.alt;
    const inc = $('[data-img="included"]'); // Bild neben dem Satz zu Reis und Brot in der Speisekarte
    if (inc && R.images.included) { inc.src = R.images.included.src; inc.alt = R.images.included.alt; } else if (inc) inc.remove();
    $('[data-plates]').innerHTML = R.images.plates.map(p => `<li><img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy" width="900" height="900"></li>`).join('');
    $('[data-rooms]').innerHTML = R.images.rooms.map(p => `<figure><img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy" width="${p.w}" height="${p.h}"></figure>`).join('');
    const photos = R.images.photos || {}; // Raumfotos in den Abschnitten
    $$('[data-photo]').forEach(fig => {
      const p = photos[fig.dataset.photo];
      fig.hidden = !p;
      if (!p) return;
      const img = fig.querySelector('img');
      img.src = p.src;
      img.alt = L(p.alt);
      img.style.objectPosition = p.pos || '';
    });
    $('[data-about]').innerHTML = L(R.about).map(p => `<p>${esc(p)}</p>`).join('');

    const open = now().mins >= OPEN;
    $('[data-status]').textContent = t(open ? 'status.open' : 'status.closed');
    $('[data-status-dot]').classList.toggle('on', open);
    const rating = $('[data-rating]');
    rating.textContent = t('reviews', { v: rate() });
    rating.href = R.rating.url;
    $$('[data-rating-link]').forEach(el => { el.href = R.rating.url; });
    $('[data-facebook]').href = R.social.facebook;

    /* Was im Preis steckt (aus der Daten-Datei) */
    $$('[data-included-row]').forEach(el => { el.hidden = !R.notes; });
    $$('[data-included]').forEach(el => { el.textContent = R.notes ? L(R.notes.included) : ''; });

    /* Gästestimmen */
    const rev = R.reviews;
    $('[data-voices]').hidden = !rev;
    if (rev) {
      const val = $('[data-rating-value]');
      val.textContent = rate();
      val.setAttribute('aria-label', R.rating.value + ' / 5');
      $('[data-stars]').innerHTML = '<svg viewBox="0 0 24 24"><use href="#star"/></svg>'.repeat(5);
      $('[data-rating-count]').textContent = t('rev.on'); // ohne Anzahl (Kati, 27.12.2026)
      $('[data-praise]').innerHTML = L(rev.points).map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('');
      $('[data-quote]').hidden = !rev.quote;
      if (rev.quote) {
        $('[data-quote-text]').textContent = '\u201c' + rev.quote.text + '\u201d';
        $('[data-quote-by]').textContent = rev.quote.by + ' · ' + t('rev.src');
      }
    }

    $$('[data-roast-price]').forEach(el => { el.textContent = money(R.roast.price); });
    $('[data-roast-line]').textContent = `${R.roast.from} – ${R.roast.until} · ${t('roast.two')}`;
    $('[data-roast-over]').textContent = `${t('roast.every')} · ${R.roast.from} – ${R.roast.until}`;
    $('[data-roast]').innerHTML = [['roast.starters', R.roast.starters], ['roast.mains', R.roast.mains], ['roast.dessert', R.roast.dessert]]
      .map(([k, list]) => `<div><h3>${t(k)}</h3><ul>${list.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');

    $('[data-headline]').innerHTML = R.address.headline;
    $('[data-addr]').textContent = L(R.address.line);
    $('[data-region]').textContent = L(R.address.region);
    $('[data-addr-full]').textContent = `${R.address.headline.replace(/<[^>]+>/g, '').replace(/\.$/, '')} — ${L(R.address.line)}`;
    $$('[data-maps]').forEach(el => { el.href = R.address.mapsUrl; });
    $$('[data-wa]').forEach(el => { el.hidden = !R.whatsapp; el.href = 'https://wa.me/' + R.whatsapp; });
    const map = $('[data-map]');
    if (!map.getAttribute('src')) map.src = R.address.mapEmbed;
    $('[data-preview]').hidden = !R.preview;
  }

  /* ---------- Speisekarte ---------- */
  let spyObserver;
  function paintMenu() {
    $('[data-cats]').innerHTML = R.menu.map(s => `<a href="#m-${s.id}">${esc(L(s.label))}</a>`).join('');
    const strips = (R.images.photos && R.images.photos.menu) || []; // Raumfotos zwischen den Kategorien
    const strip = id => strips.filter(p => p.before === id).map(p => `<figure class="ph strip"><img src="${esc(p.src)}" alt="${esc(L(p.alt))}" loading="lazy" width="900" height="1200" style="object-position:${esc(p.pos || '50% 50%')}"></figure>`).join('');
    $('[data-menu]').innerHTML = R.menu.map(s => strip(s.id) + `
      <div class="sec" id="m-${s.id}">
        <header class="sec-h"><p class="kick">${esc(L(s.kicker) || '')}</p><h3>${esc(L(s.label))}</h3></header>
        ${s.groups.map(g => `${g.title ? `<h4 class="grp-h">${esc(L(g.title))}</h4>` : ''}
        <ul class="items">${g.items.map(it => `
          <li class="item${it.off ? ' off' : ''}">
            <div class="nm">${esc(it.n)}${it.v ? ` <b class="veg" title="${esc(t('veg'))}">V</b>` : ''}${it.d ? `<small>${esc(L(it.d))}</small>` : ''}</div>
            <i aria-hidden="true"></i>
            <span class="price">${money(it.p)}</span>
            ${it.off ? `<span class="tag">${t('nottoday')}</span>` : `<button class="plus" type="button" data-add="${it.id}" aria-label="${esc(t('add.aria', { name: it.n }))}"></button>`}
          </li>`).join('')}
        </ul>`).join('')}
      </div>`).join('') + `<p class="note">${t('menu.note')}${R.notes ? ' ' + esc(L(R.notes.drinks)) : ''}</p>`;

    if (spyObserver) spyObserver.disconnect();
    const links = new Map($$('[data-cats] a').map(a => [a.getAttribute('href').slice(1), a]));
    const bar = $('[data-cats]');
    spyObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        links.forEach((a, id) => { if (id === e.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
        const a = links.get(e.target.id);
        if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: a.offsetLeft - (bar.clientWidth - a.clientWidth) / 2, behavior: 'smooth' });
      });
    }, { rootMargin: '-28% 0px -62% 0px' });
    $$('.sec').forEach(s => spyObserver.observe(s));
  }

  /* ---------- Bestellkorb ---------- */
  let orderOpen = true; // setzt paintOrderForm: liegt die Uhrzeit in der Bestellzeit?
  const PLUS = '<svg class="i" aria-hidden="true"><use href="#plus"/></svg>';
  function paintCart() {
    const n = count();
    $$('[data-count]').forEach(el => { el.textContent = n; });
    $$('[data-sum]').forEach(el => { el.textContent = money(total()); });
    $('[data-obar]').classList.toggle('show', n > 0 && !$('#cart').open);
    const per = new Map();
    cart.forEach(l => per.set(l.id, (per.get(l.id) || 0) + l.qty));
    $$('[data-add]').forEach(b => {
      const q = per.get(b.dataset.add);
      b.classList.toggle('in', !!q);
      b.innerHTML = q ? q + '×' : PLUS;
    });

    $('[data-cart-empty]').hidden = n > 0;
    $('[data-cart-form]').hidden = n === 0;
    $('[data-cart-foot]').hidden = n === 0;
    $('[data-lines]').innerHTML = cart.map((l, i) => {
      const it = ITEMS.get(l.id).it;
      return `<li>
        <div class="nm">${esc(it.n)}${l.spice ? `<small>${t(l.spice)}</small>` : ''}</div>
        <div class="qty"><button type="button" data-qty="${i}" data-d="-1" aria-label="−">−</button><output>${l.qty}</output><button type="button" data-qty="${i}" data-d="1" aria-label="+">+</button></div>
        <span class="price">${money(it.p * l.qty)}</span>
      </li>`;
    }).join('');

    /* Ergänzungen: Gerichte mit extra: true, die noch nicht im Korb liegen – nur, solange bestellt werden kann */
    const extras = n > 0 && orderOpen ? [...ITEMS.values()].filter(x => x.extra && !x.it.off && !per.has(x.it.id)) : [];
    $('[data-extras]').hidden = !extras.length;
    $('[data-extra-row]').innerHTML = extras.map(x => `<button type="button" data-extra="${x.it.id}" aria-label="${esc(t('add.aria', { name: x.it.n }))}">${esc(x.it.n)}<span>${money(x.it.p)}</span>${PLUS}</button>`).join('');
  }

  function paintOrderForm() {
    const picked = ($('[name="otype"]:checked') || {}).value || R.orderTypes[0];
    $('[data-types]').innerHTML = R.orderTypes.map(k => `<label><input type="radio" name="otype" value="${k}"${k === picked ? ' checked' : ''}>${t(k)}</label>`).join('');
    $('[data-addr-fld]').hidden = picked !== 'delivery';
    $('.types').hidden = R.orderTypes.length < 2; // nur eine Art (z. B. nur Abholung): keine Auswahl zeigen
    $('[data-otime-label]').innerHTML = t(R.orderTypes.length === 1 && picked === 'takeaway' ? 'pickup.time' : 'time');

    /* Bestellt wird nur in der Bestellzeit; außerhalb zeigt der Korb die Zeiten und sendet nicht. */
    const n = now();
    const from = toMin(R.hours.orderFrom || R.hours.open);
    const until = toMin(R.hours.orderUntil || R.hours.lastOrders);
    const openNow = n.mins >= from && n.mins <= until;
    orderOpen = openNow;
    /* Abholung frühestens ab pickupFrom: davor gibt es kein „so bald wie möglich“, die erste Zeit ist dann pickupFrom. */
    const pick = toMin(R.hours.pickupFrom || R.hours.orderFrom || R.hours.open);
    const asap = openNow && n.mins + 30 >= pick;
    const slots = [];
    if (openNow) for (let m = Math.max(Math.ceil((n.mins + 30) / 15) * 15, pick); m <= until; m += 15) slots.push(toHM(m));
    const sel = $('#otime');
    const keep = sel.value;
    sel.innerHTML = (asap ? `<option value="asap">${t('asap')}</option>` : '') + slots.map(s => `<option>${s}</option>`).join('');
    if ([...sel.options].some(o => o.value === keep)) sel.value = keep;
    $('[data-closed]').hidden = openNow;
    $('[data-closed]').textContent = t('order.hours') + (stored ? ' ' + t('order.saved') : '');
    $('[data-order-fields]').hidden = !openNow;
    sel.closest('.fld').hidden = !openNow;
    sel.disabled = !openNow;
    $('[data-send-order]').disabled = !openNow;
    $('[data-send-order]').hidden = !openNow;
    $('[data-closed-actions]').hidden = openNow;
  }

  function need(input, errEl, key) {
    const bad = !input.value.trim();
    input.setAttribute('aria-invalid', String(bad));
    errEl.hidden = !bad;
    errEl.textContent = bad ? t(key) : '';
    if (bad) input.setAttribute('aria-describedby', errEl.id); else input.removeAttribute('aria-describedby');
    return !bad;
  }

  function send(text) {
    if (R.whatsapp) {
      window.open(`https://wa.me/${R.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      return;
    }
    $('[data-msg]').textContent = text;
    if ($('#cart').open) $('#cart').close();
    $('#msg').showModal();
  }

  function sendOrder() {
    paintOrderForm(); // die Bestellzeit kann abgelaufen sein, während der Korb offen war
    if ($('[data-send-order]').disabled) return;
    const type = $('[name="otype"]:checked').value;
    const okName = need($('#oname'), $('#oname-err'), 'err.name');
    const okAddr = type !== 'delivery' || need($('#oaddr'), $('#oaddr-err'), 'err.addr');
    if (!okName || !okAddr) { (okAddr ? $('#oname') : $('#oaddr')).focus(); return; }
    const when = $('#otime').value === 'asap' ? MSG.asap : $('#otime').value;
    const lines = cart.map(l => {
      const it = ITEMS.get(l.id).it;
      return `${l.qty}× ${it.n}${it.d ? ` (${it.d.en || it.d})` : ''}${l.spice ? ` · ${MSG[l.spice]}` : ''} — ${money(it.p * l.qty)}`;
    });
    const note = $('#onote').value.trim();
    remember($('#oname').value.trim());
    send([
      `*New order · ${R.name}*`,
      `${MSG[type]} · ${when}`,
      `Name: ${$('#oname').value.trim()}`,
      type === 'delivery' ? `Address: ${$('#oaddr').value.trim()}` : null,
      '',
      ...lines,
      '',
      `Total: ${money(total())}`,
      note ? `Note: ${note}` : null
    ].filter(x => x !== null).join('\n'));
  }

  /* ---------- Reservierung ---------- */
  function fillTimes() {
    const date = $('#bdate');
    const n = now();
    date.min = n.date;
    if (!date.value || date.value < n.date) date.value = n.date;
    const list = d => {
      const out = [];
      for (let m = OPEN; m <= LAST; m += 30) if (d !== n.date || m >= n.mins + 30) out.push(toHM(m));
      return out;
    };
    let times = list(date.value);
    if (!times.length) { date.value = addDays(n.date, 1); times = list(date.value); }
    const sel = $('#btime');
    const keep = sel.value || '19:30';
    sel.innerHTML = times.map(x => `<option>${x}</option>`).join('');
    sel.value = times.includes(keep) ? keep : times[Math.min(times.length - 1, Math.floor(times.length / 2))];
    paintTicket();
  }
  function paintTicket() {
    const set = (k, v) => { $(`[data-t="${k}"]`).textContent = v || '—'; };
    set('date', $('#bdate').value ? niceDate($('#bdate').value, LOCALE[lang]) : '');
    set('time', $('#btime').value);
    set('guests', $('#bguests').textContent);
    set('name', $('#bname').value.trim());
  }
  function sendBooking() {
    if (!need($('#bname'), $('#bname-err'), 'err.name')) { $('#bname').focus(); return; }
    const note = $('#bnote').value.trim();
    remember($('#bname').value.trim());
    send([
      `*Table booking · ${R.name}*`,
      `Date: ${niceDate($('#bdate').value, 'en-GB', true)}`,
      `Time: ${$('#btime').value}`,
      `Guests: ${$('#bguests').textContent}`,
      `Name: ${$('#bname').value.trim()}`,
      note ? `Note: ${note}` : null
    ].filter(x => x !== null).join('\n'));
  }

  /* ---------- Klicks und Eingaben ---------- */
  let pending = null;
  document.addEventListener('click', e => {
    const el = e.target.closest('button, a, dialog');
    if (!el) return;

    if (el.matches('dialog')) { if (e.target === el) el.close(); return; }
    if (el.matches('[data-close]')) { el.closest('dialog').close(); return; }

    if (el.matches('[data-lang]')) {
      lang = el.dataset.lang;
      try { localStorage.setItem(KEY.lang, lang); } catch (err) { /* ohne Speicher weiter */ }
      paintAll();
      return;
    }
    if (el.matches('[data-add]')) {
      const entry = ITEMS.get(el.dataset.add);
      if (!entry.spice) { add(el.dataset.add); return; }
      pending = el.dataset.add;
      $('[data-spice-name]').textContent = entry.it.n;
      $('[data-levels]').innerHTML = R.spiceLevels.map((k, i) => `<button type="button" data-level="${k}">${t(k)}<i style="--n:${i + 1}" aria-hidden="true"></i></button>`).join('');
      $('#spice').showModal();
      return;
    }
    if (el.matches('[data-level]')) { $('#spice').close(); add(pending, el.dataset.level); return; }
    if (el.matches('[data-extra]')) { add(el.dataset.extra, null, true); return; }
    if (el.matches('[data-open-cart]')) { paintOrderForm(); $('#cart').showModal(); paintCart(); return; }
    if (el.matches('[data-qty]')) {
      const line = cart[Number(el.dataset.qty)];
      line.qty += Number(el.dataset.d);
      if (line.qty < 1) cart.splice(Number(el.dataset.qty), 1);
      save(); paintCart();
      return;
    }
    if (el.matches('[data-clear]') && el.closest('#cart')) { cart = []; save(); paintCart(); return; }
    if (el.matches('[data-send-order]')) { sendOrder(); return; }
    if (el.matches('[data-step]')) {
      const out = $('#bguests');
      out.textContent = Math.min(R.maxGuests, Math.max(1, Number(out.textContent) + Number(el.dataset.step)));
      paintTicket();
      return;
    }
    if (el.matches('[data-book-sunday]')) {
      const n = now();
      let d = n.date;
      const first = Math.max(OPEN, Math.ceil((n.mins + 30) / 30) * 30); // erste Uhrzeit, die heute noch wählbar ist
      while (weekday(d) !== 0 || (d === n.date && first >= toMin(R.roast.until))) d = addDays(d, 1);
      $('#bdate').value = d;
      $('#btime').value = '';
      fillTimes();
      const lunch = [...$('#btime').options].map(o => o.value).find(x => toMin(x) >= Math.max(toMin(R.roast.from), toMin('13:00')) && toMin(x) < toMin(R.roast.until));
      if (lunch) { $('#btime').value = lunch; paintTicket(); }
    }
  });
  document.addEventListener('change', e => {
    if (e.target.name === 'otype') { $('[data-addr-fld]').hidden = e.target.value !== 'delivery'; }
    if (e.target.id === 'bdate') fillTimes();
    if (e.target.id === 'btime') paintTicket();
  });
  document.addEventListener('input', e => {
    if (e.target.id === 'bname') paintTicket();
    if (e.target.getAttribute('aria-invalid') === 'true' && e.target.value.trim()) {
      e.target.setAttribute('aria-invalid', 'false');
      const err = document.getElementById(e.target.id + '-err');
      if (err) err.hidden = true;
    }
  });
  $('#book').addEventListener('submit', e => { e.preventDefault(); sendBooking(); });
  $$('dialog form').forEach(f => f.addEventListener('submit', e => e.preventDefault()));
  $$('dialog').forEach(d => d.addEventListener('close', paintCart));

  function paintAll() {
    paintStatic();
    paintMenu();
    paintOrderForm();
    paintCart();
    fillTimes();
  }
  try {
    const known = localStorage.getItem(KEY.name);
    if (known) { $('#oname').value = known; $('#bname').value = known; }
  } catch (e) { /* ohne Speicher weiter */ }
  paintAll();
  setInterval(() => {
    const open = now().mins >= OPEN;
    $('[data-status]').textContent = t(open ? 'status.open' : 'status.closed');
    $('[data-status-dot]').classList.toggle('on', open);
  }, 60000);
})();
