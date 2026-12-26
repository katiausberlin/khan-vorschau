/*
  Alle Angaben zum Restaurant stehen in dieser einen Datei.
  Für ein anderes Restaurant: diese Datei und den Ordner bilder/ austauschen.

  Quelle der Angaben: Fotos der gedruckten Speisekarte vom 17.12.2026.
  Mit "ANNAHME" markierte Werte stehen nicht auf der Karte und müssen
  vom Restaurant bestätigt werden.

  Angaben von Kati (26.12.2026): bestellen ab 17 Uhr, abholen ab 18 Uhr;
  keine Lieferung, nur Abholung im Restaurant; Reis und Brot sind beim
  Hauptgericht inbegriffen (nicht bei Vorspeisen und Desserts), Getränke extra.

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

  phone: { show: '0533 861 72 24', tel: '+905338617224' },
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
    orderFrom: '17:00',  // Online-Bestellung nur in dieser Zeit (Kati, 22.12.2026: "ab 17 Uhr bis 22:30 Uhr")
    orderUntil: '22:30',
    pickupFrom: '18:00'  // früheste Abholzeit (Kati, 26.12.2026: "ab 17 Uhr … tätigen, ab 18 Uhr abholen")
  },

  rating: { value: '4.9', count: 35, url: 'https://share.google/GvMDRIiW6irr8KdWV' }, // Stand 26.12.2026, fester Wert
  social: { facebook: 'https://www.facebook.com/p/Khan-Indian-Restaurant-%C3%87atalkoy-61571016117063/' },

  currency: '₺',
  orderTypes: ['takeaway'], // Kati, 26.12.2026: "Die Lieferung ist nicht möglich, nur Abholung vor Ort." Die Seite kann auch 'delivery' und 'table'.
  spiceLevels: ['mild', 'medium', 'hot', 'veryhot'], // ANNAHME: Stufen vom Vorbild übernommen
  maxGuests: 40,

  /* Kati, 26.12.2026: "Reis und Brot sind mit inklusive bei der Hauptspeise. Bei Vorspeisen und Dessert nicht." Getränke extra. */
  notes: {
    included: { en: 'Rice and bread are included with every main course.', tr: 'Pilav ve ekmek her ana yemeğe dahildir.', de: 'Reis und Brot sind bei jedem Hauptgericht inklusive.' },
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

  images: {
    hero: { src: 'bilder/curry-1.webp', alt: 'Chicken curry in a steel bowl, seen from above' },
    plates: [
      { src: 'bilder/curry-2.webp', alt: 'Chicken curry with ginger, onion and fresh coriander' },
      { src: 'bilder/reis.webp', alt: 'Rice with peas and carrot in a steel bowl' },
      { src: 'bilder/brot.webp', alt: 'Freshly baked flatbread' }
    ],
    rooms: [
      { src: 'bilder/raum-saal.webp', alt: 'Dining room with dark wooden beams, yellow lamps and tables by the garden windows', w: 720, h: 960 },
      { src: 'bilder/raum-tisch.webp', alt: 'Laid table by the garden windows with the restaurant’s napkin holder', w: 720, h: 960 }
    ]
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
    Speisekarte. Pro Gericht: n = Name, p = Preis, d = Zusatz von der Karte,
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
        { n: 'Pakora', d: 'Vegetable', p: 300, v: true },
        { n: 'Samosa', p: 300 },
        { n: 'Onion Bhaji', p: 300 },
        { n: 'Chicken Pakora', p: 400 },
        { n: 'Poppadom', d: 'Each', p: 100, extra: true }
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
        { n: 'Chicken Korma', d: 'Cream & coconut', p: 750 },
        { n: 'Chicken Dopiaza', d: 'Onion & tomato', p: 750 },
        { n: 'Chicken Bhuna', p: 750 },
        { n: 'Chicken Pasanda', d: 'Yoghurt / cream', p: 750 },
        { n: 'Chicken Saag', d: 'Spinach', p: 750 },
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
        { n: 'Beef Saag', d: 'Spinach', p: 950 },
        { n: 'Beef Achara', d: 'Lime pickle', p: 950 },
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
        { n: 'Lamb Saag', d: 'Spinach', p: 1200 },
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
          { n: 'Chicken Breast', d: 'Mushrooms / brandy', p: 700 },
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
