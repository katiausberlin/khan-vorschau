/*
  Alle Angaben zum Restaurant stehen in dieser einen Datei.
  Für ein anderes Restaurant: diese Datei und den Ordner bilder/ austauschen.

  Quelle der Angaben: Fotos der gedruckten Speisekarte vom 17.12.2026.
  Mit "ANNAHME" markierte Werte stehen nicht auf der Karte und müssen
  vom Restaurant bestätigt werden.

  Angaben von Kati (26.12.2026): bestellen ab 17 Uhr, abholen ab 18 Uhr;
  keine Lieferung, nur Abholung im Restaurant; Reis und Brot sind beim
  Hauptgericht inbegriffen (nicht bei Vorspeisen und Desserts), Getränke extra.
  Kati (27.12.2026): Reis und Brot nur bei den indischen Hauptgerichten; die Zahl
  der Google-Bewertungen nicht zeigen; Schreibweisen der Gerichte wie auf der Karte.

  Entscheidungen von Kati (22.12.2026): Name "Khan" ohne 's, Sprachen
  Englisch, Türkisch, Deutsch. Die drei mexikanischen Gerichte der
  gedruckten Karte (Chicken Fajita 750, Mixed Fajita 1200, Vegetable
  Fajita 600) stehen bewusst nicht auf der Seite.
*/
window.RESTAURANT = {
  id: 'khan',
  preview: true, // true = Hinweis "Vorschau" im Fuß der Seite

  name: 'Khan',
  kind: { en: 'Indian & European Restaurant & Bar', tr: 'Hint & Avrupa Restoranı ve Bar', de: 'Indisches & europäisches Restaurant & Bar' },
  place: 'Çatalköy',

  phone: { show: '+90 533 861 72 24', tel: '+905338617224' },
  whatsapp: '905338617224', // Bestellungen und Reservierungen; nur Ziffern mit Ländervorwahl. Leer = Seite zeigt die Nachricht nur als Vorschau.

  address: {
    headline: 'Main Road, <em>Çatalköy.</em>',
    line: { en: 'Opposite Cratos Hotel', tr: "Cratos Otel'in karşısında", de: 'Gegenüber dem Cratos Hotel' },
    region: { en: 'Çatalköy · Kyrenia · North Cyprus', tr: 'Çatalköy · Girne · Kuzey Kıbrıs', de: 'Çatalköy · Kyrenia · Nordzypern' },
    mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=89H7%2BM6+Ozank%C3%B6y',
    mapEmbed: 'https://www.google.com/maps?q=89H7%2BM6+Ozank%C3%B6y&z=16&output=embed'
  },

  timezone: 'Asia/Famagusta',
  hours: {
    open: '11:00',       // Karte: "Open 11am till late, 7 days a week, for lunch and dinner"
    lastOrders: '22:00', // ANNAHME: bis wann Reservierungen angenommen werden
    orderFrom: '17:00',  // Online-Bestellung nur in dieser Zeit (Kati, 22.12.2026: ab 17 Uhr; am 29.12.2026: bestellen nur bis 22 Uhr, nicht 22:30)
    orderUntil: '22:00',
    pickupFrom: '18:00'  // früheste Abholzeit (Kati, 26.12.2026: "ab 17 Uhr … tätigen, ab 18 Uhr abholen")
  },

  rating: { value: '4.9', count: 35, url: 'https://share.google/GvMDRIiW6irr8KdWV' }, // Stand 26.12.2026, fester Wert. Die Anzahl wird auf der Seite nicht gezeigt (Kati, 27.12.2026).
  social: { facebook: 'https://www.facebook.com/p/Khan-Indian-Restaurant-%C3%87atalkoy-61571016117063/' },

  currency: '₺',
  orderTypes: ['takeaway'], // Kati, 26.12.2026: "Die Lieferung ist nicht möglich, nur Abholung vor Ort." Die Seite kann auch 'delivery' und 'table'.
  spiceLevels: ['mild', 'medium', 'hot', 'veryhot'], // ANNAHME: Stufen vom Vorbild übernommen
  maxGuests: 40,

  /* Kati, 26.12.2026: "Reis und Brot sind mit inklusive bei der Hauptspeise. Bei Vorspeisen und Dessert nicht." Getränke extra.
     Kati, 27.12.2026: gilt für die indischen Hauptgerichte, nicht für die europäische Karte. */
  notes: {
    included: { en: 'Rice and bread are included with every Indian main course.', tr: 'Pilav ve ekmek her Hint ana yemeğine dahildir.', de: 'Reis und Brot sind bei jedem indischen Hauptgericht inklusive.' },
    drinks: { en: 'Drinks are extra.', tr: 'İçecekler ayrıca ücretlendirilir.', de: 'Getränke werden extra berechnet.' }
  },

  /*
    Gästestimmen von Google, Stand 26.12.2026. Die drei Punkte fassen die Rezensionen in eigenen Worten
    zusammen; wörtlich übernommen ist nur das eine kurze Zitat. Ohne diesen Block entfällt der Abschnitt.
  */
  reviews: {
    points: {
      en: [['The food', 'Several guests call it the best Indian food they have had so far.'], ['The host', 'Mr. Khan is mentioned by name again and again: warm, attentive and open to special requests.'], ['The regulars', 'Some guests have been coming back for years.']],
      tr: [['Yemekler', 'Birkaç misafir, bugüne kadar yedikleri en iyi Hint yemeği olduğunu yazıyor.'], ['Ev sahibi', 'Bay Khan’ın adı yorumlarda sık sık geçiyor: güler yüzlü, ilgili ve özel isteklere açık.'], ['Müdavimler', 'Bazı misafirler yıllardır tekrar tekrar geliyor.']],
      de: [['Das Essen', 'Mehrere Gäste schreiben vom besten indischen Essen, das sie bisher hatten.'], ['Der Gastgeber', 'Herr Khan wird immer wieder persönlich genannt: herzlich, aufmerksam und offen für Sonderwünsche.'], ['Die Stammgäste', 'Einige Gäste kommen seit Jahren immer wieder.']]
    },
    quote: { text: '… probably the best Indian food in N Cyprus.', by: 'Huw P.' }
  },

  /*
    Essensbilder: seit 28.12.2026 mit Higgsfield erzeugte Beispielbilder im hellen Studio-Stil (Kati: die eigenen
    Handyfotos gefielen ihr nicht; von ihr am 28.12.2026 so freigegeben). Sie zeigen Gerichte der Karte, sind aber
    keine Fotos aus Herrn Khans Küche. Vorlagen in fotos/higgsfield/. Die früheren echten Fotos liegen weiter in
    bilder/ (curry-1, curry-2, reis, brot). Die Raumbilder sind echt.
    Seit 29.12.2026 (Kati: „oben nur ein Gericht“): oben nur die Curry-Schale, aus dem freigegebenen Tikka-Masala-Bild
    abgeleitet (Brotkorb und Reis herausgenommen). Das Bild mit Curry, Reis und Brot steht in der Speisekarte neben dem
    Satz zu Reis und Brot (images.included).
  */
  images: {
    hero: { src: 'bilder/essen-curry-nah.webp?v=3e7b5608', alt: 'Chicken tikka masala, close-up' },
    included: { src: 'bilder/essen-curry-reis-brot.webp?v=3e7b5608', alt: 'Chicken tikka masala with pilau rice and flatbread' },
    plates: [
      { src: 'bilder/essen-vorspeisen.webp?v=3e7b5608', alt: 'Mixed starter with onion bhajis, a samosa and pakoras' },
      { src: 'bilder/essen-biryani.webp?v=3e7b5608', alt: 'Chicken biryani with a small bowl of curry sauce' },
      { src: 'bilder/essen-tandoori.webp?v=3e7b5608', alt: 'Tandoori chicken on a sizzler platter with rice' }
    ],
    rooms: [ // die zwei Fotos neben „Über Khan“
      { src: 'bilder/raum-boegen-saal.webp?v=3e7b5608', alt: 'Dining hall with arches, dark wooden beams and laid tables', w: 900, h: 1200 },
      { src: 'bilder/raum-tafel.webp?v=3e7b5608', alt: 'Laid table with candle and napkin holder next to a white arch', w: 900, h: 1200 }
    ],
    /* Raumfotos von Kati (29.12.2026, Originale in fotos/), verteilt auf die Abschnitte der Seite.
       pos = welcher Teil des Fotos zu sehen ist (waagerecht, senkrecht). Beim Bar-Foto ist der Gast weggeschnitten. */
    photos: {
      reviews: { src: 'bilder/raum-gedeckt.webp?v=3e7b5608', pos: '50% 68%', alt: { en: 'Laid table by the garden windows', tr: 'Bahçe penceresinin yanında hazır sofra', de: 'Gedeckter Tisch am Fenster zum Garten' } },
      roast: { src: 'bilder/raum-fenster.webp?v=3e7b5608', pos: '55% 60%', alt: { en: 'Tables by the garden windows', tr: 'Bahçe penceresinin yanındaki masalar', de: 'Tische am Fenster zum Garten' } },
      visit: { src: 'bilder/raum-bar.webp?v=3e7b5608', pos: '50% 44%', alt: { en: 'The bar with its wooden ceiling', tr: 'Ahşap tavanlı bar', de: 'Die Bar mit Holzdecke' } },
      menu: [ // Bildstreifen in der Speisekarte; before = Kategorie, vor der das Foto steht
        { before: 'beef', src: 'bilder/raum-kamin.webp?v=3e7b5608', pos: '50% 86%', alt: { en: 'The fireplace with sofas', tr: 'Koltuklu şömine', de: 'Der Kamin mit Sitzecke' } },
        { before: 'european', src: 'bilder/raum-bogengang.webp?v=3e7b5608', pos: '50% 100%', alt: { en: 'Passage with arches and laid tables', tr: 'Kemerli geçit ve hazır masalar', de: 'Gang mit Bögen und gedeckten Tischen' } }
      ]
    }
  },

  about: {
    en: ['We are committed to using the finest ingredients in our recipes. No food will leave our kitchen that we ourselves would not eat.', 'If you have any questions, you can ask Mr. Khan directly.'],
    tr: ['Tariflerimizde en iyi malzemeleri kullanmaya özen gösteriyoruz. Kendimizin yemeyeceği hiçbir yemek mutfağımızdan çıkmaz.', "Sorularınız olursa doğrudan Bay Khan'a sorabilirsiniz."],
    de: ['Für unsere Rezepte verwenden wir nur beste Zutaten. Kein Gericht verlässt unsere Küche, das wir nicht selbst essen würden.', 'Bei Fragen können Sie sich direkt an Herrn Khan wenden.']
  },

  roast: {
    price: 550,
    from: '12:00', until: '18:00',
    starters: ['Onion Bhaji', 'Chicken Liver Pate', 'Garlic Mushrooms', 'Soup of the Day'],
    mains: ['Roast Lamb', 'Roast Chicken', 'Roast Beef', 'Chicken Curry'],
    dessert: ['Apple Pie']
  },

  /*
    Speisekarte. Pro Gericht: n = Name, p = Preis, d = Zusatz von der Karte
    (englisch wie gedruckt, dazu die Übersetzung für Türkisch und Deutsch),
    v = vegetarisch laut Karte, off = heute nicht verfügbar.
    spice: true = beim Hinzufügen wird die Schärfe abgefragt.
    extra: true (am Gericht oder an der Gruppe) = wird im Bestellkorb unter
    "Noch etwas dazu?" angeboten, solange es nicht schon im Korb liegt.
  */
  menu: [
    {
      id: 'starters',
      label: { en: 'Starters', tr: 'Başlangıçlar', de: 'Vorspeisen' },
      kicker: { en: 'Indian menu', tr: 'Hint mutfağı', de: 'Indische Karte' },
      groups: [{ items: [
        { n: 'Mixed Starter', p: 300 },
        { n: 'Sartaj Soup', p: 300 },
        { n: 'Pakora', d: { en: 'Vegetable', tr: 'Sebze', de: 'Gemüse' }, p: 300, v: true },
        { n: 'Samosa', p: 300 },
        { n: 'Onion Bhaji', p: 300 },
        { n: 'Chicken Pakora', p: 400 },
        { n: 'Poppadom', d: { en: 'Each', tr: 'Adet', de: 'pro Stück' }, p: 100, extra: true }
      ] }]
    },
    {
      id: 'chicken',
      label: { en: 'Chicken', tr: 'Tavuk', de: 'Hähnchen' },
      kicker: { en: 'Indian menu · main course', tr: 'Hint mutfağı · ana yemek', de: 'Indische Karte · Hauptgerichte' },
      groups: [{ spice: true, items: [
        { n: 'Buttered Chicken', p: 750 },
        { n: 'Chicken Curry', p: 700 },
        { n: 'Chicken Balti', p: 700 },
        { n: 'Chicken Korma', d: { en: 'Cream & coconut', tr: 'Krema & hindistan cevizi', de: 'Sahne & Kokos' }, p: 750 },
        { n: 'Chicken Dopiaza', d: { en: 'Onion & tomato', tr: 'Soğan & domates', de: 'Zwiebel & Tomate' }, p: 750 },
        { n: 'Chicken Bhuna', p: 750 },
        { n: 'Chicken Pasanda', d: { en: 'Yoghurt / cream', tr: 'Yoğurt / krema', de: 'Joghurt / Sahne' }, p: 750 },
        { n: 'Chicken Saag', d: { en: 'Spinach', tr: 'Ispanak', de: 'Spinat' }, p: 750 },
        { n: 'Chicken Jalfrazi', p: 750 },
        { n: 'Chicken Dhan Sak', p: 750 },
        { n: 'Chicken Rogan Josh', p: 750 },
        { n: 'Chicken Tikka Masala', p: 750 },
        { n: 'Chicken Tandori Mixed', p: 800 },
        { n: 'Chicken Biriyani', p: 750 }
      ] }]
    },
    {
      id: 'beef',
      label: { en: 'Beef', tr: 'Dana', de: 'Rind' },
      kicker: { en: 'Indian menu · main course', tr: 'Hint mutfağı · ana yemek', de: 'Indische Karte · Hauptgerichte' },
      groups: [{ spice: true, items: [
        { n: 'Beef Curry', p: 950 },
        { n: 'Beef Balti', p: 950 },
        { n: 'Beef Saag', d: { en: 'Spinach', tr: 'Ispanak', de: 'Spinat' }, p: 950 },
        { n: 'Beef Achara', d: { en: 'Lime pickle', tr: 'Misket limonu turşusu', de: 'Limetten-Pickle' }, p: 950 },
        { n: 'Beef Dhan Sak', p: 950 },
        { n: 'Beef Biriyani', p: 950 },
        { n: 'Beef Karahi', p: 950 }
      ] }]
    },
    {
      id: 'lamb',
      label: { en: 'Lamb', tr: 'Kuzu', de: 'Lamm' },
      kicker: { en: 'Indian menu · main course', tr: 'Hint mutfağı · ana yemek', de: 'Indische Karte · Hauptgerichte' },
      groups: [{ spice: true, items: [
        { n: 'Lamb Curry', p: 1200 },
        { n: 'Lamb Balti', p: 1200 },
        { n: 'Lamb Saag', d: { en: 'Spinach', tr: 'Ispanak', de: 'Spinat' }, p: 1200 },
        { n: 'Lamb Dhan Sak', p: 1200 },
        { n: 'Lamb Pasanda', p: 1200 }
      ] }]
    },
    {
      id: 'vegetarian',
      label: { en: 'Vegetarian & sides', tr: 'Vejetaryen & garnitürler', de: 'Vegetarisch & Beilagen' },
      kicker: { en: 'Indian menu', tr: 'Hint mutfağı', de: 'Indische Karte' },
      groups: [
        { title: { en: 'Main course', tr: 'Ana yemek', de: 'Hauptgericht' }, spice: true, items: [
          { n: 'Vegetarian Curry', p: 600, v: true }
        ] },
        { title: { en: 'Side dishes', tr: 'Garnitürler', de: 'Beilagen' }, extra: true, items: [
          { n: 'Tarka Daal', p: 450 },
          { n: 'Bombay Potato', p: 450 },
          { n: 'Saag Aalo', p: 450 }
        ] }
      ]
    },
    {
      id: 'seafood',
      label: { en: 'Seafood', tr: 'Deniz ürünleri', de: 'Meeresfrüchte' },
      kicker: { en: 'Seafood menu · main course', tr: 'Deniz ürünleri · ana yemek', de: 'Fisch & Meeresfrüchte · Hauptgerichte' },
      groups: [{ spice: true, items: [
        { n: 'Fish Curry', p: 800 },
        { n: 'Shrimp Curry', p: 900 },
        { n: 'Shrimp Korma', p: 900 },
        { n: 'King Prawn Curry', p: 900 },
        { n: 'King Prawn Korma', p: 900 },
        { n: 'King Prawn Jalfrazi', p: 900 }
      ] }]
    },
    {
      id: 'european',
      label: { en: 'European', tr: 'Avrupa mutfağı', de: 'Europäisch' },
      kicker: { en: 'European menu', tr: 'Avrupa menüsü', de: 'Europäische Karte' },
      groups: [
        { title: { en: 'Starters', tr: 'Başlangıçlar', de: 'Vorspeisen' }, items: [
          { n: 'Soup of the Day', p: 250 },
          { n: 'Garlic Mushrooms', p: 250 },
          { n: 'Chicken Liver Pate', p: 250 },
          { n: 'Prawn Cocktail', p: 350 },
          { n: 'King Prawns', p: 390 }
        ] },
        { title: { en: 'Chicken', tr: 'Tavuk', de: 'Hähnchen' }, items: [
          { n: 'Chicken Breast', d: { en: 'Mushrooms / brandy', tr: 'Mantar / brendi', de: 'Pilze / Brandy' }, p: 700 },
          { n: 'Chicken in Honey and Mustard', p: 700 },
          { n: 'Chicken Breast and Chips', p: 550 },
          { n: 'Chicken a la King', p: 700 },
          { n: 'Chicken in Wine', p: 700 },
          { n: 'Chicken Stroganoff', p: 700 }
        ] },
        { title: { en: 'Lamb', tr: 'Kuzu', de: 'Lamm' }, items: [
          { n: 'Lamb Chops', p: 1400 }
        ] },
        { title: { en: 'Steak / beef', tr: 'Biftek / dana', de: 'Steak / Rind' }, items: [
          { n: 'Mushroom Steak', p: 1650 },
          { n: 'Pepper Steak', p: 1650 },
          { n: 'Steak Diane', p: 1650 },
          { n: 'Steak and Stilton', p: 1650 },
          { n: 'Beef Stroganoff', p: 1100 }
        ] },
        { title: { en: 'Fish', tr: 'Balık', de: 'Fisch' }, items: [
          { n: 'Salmon Steak with Tarragon', p: 950 },
          { n: 'Haddock in Parsley Sauce', p: 950 },
          { n: 'King Prawns in Garlic Butter', p: 980 },
          { n: 'Fish n Chips', p: 800 },
          { n: 'Scampi and Chips', p: 750 }
        ] }
      ]
    },
    {
      id: 'desserts',
      label: { en: 'Desserts', tr: 'Tatlılar', de: 'Desserts' },
      kicker: { en: 'Dessert menu', tr: 'Tatlı menüsü', de: 'Dessertkarte' },
      groups: [{ extra: true, items: [
        { n: 'Apple Pie', p: 350 },
        { n: 'Cheese Cake', p: 350 },
        { n: 'Ice Cream', p: 350 }
      ] }]
    }
  ]
};
