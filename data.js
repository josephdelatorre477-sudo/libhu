/* =====================================================================
   LIBHU HILL RESORT — SITE CONTENT
   Ito ang PINAGMUMULAN ng lahat ng laman ng site (index.html).
   I-edit ito gamit ang admin.html — huwag direktang i-edit dito maliban
   kung sanay ka sa code. Pagkatapos mag-edit sa admin.html, i-download
   ang bagong bersyon nito at i-upload/replace sa hosting mo.
   ===================================================================== */

window.LIBHU_DATA = {
  __protected: true,

  meta: {
    siteTitle: "Libhu Hill Resort & Sports Complex — Maasin City, Southern Leyte",
    description: "Libhu Hill Resort & Sports Complex sa Brgy. Libhu, Maasin City, Southern Leyte — 3 swimming pools, comfortable rooms, restaurant, function hall, at sports area. Book direct o via Booking.com.",
    keywords: "Libhu Hill Resort, Maasin City resort, Southern Leyte resort, swimming pool Maasin, function hall Maasin City, Leyte resort with pool",
    canonicalUrl: "https://libhuhillresort.com/",
    ogImage: "image/libhu-logo.jpg"
  },

  brand: {
    name: "Libhu Hill Resort",
    sub: "& Sports Complex",
    phone: "+639075915558",
    phoneDisplay: "0907 591 5558"
  },

  hero: {
    tagline: "Relax • Refresh • Reconnect with Nature",
    title: "Libhu Hill Resort & Sports Complex",
    lede: "Set in the hills of Maasin City, our resort is where adventure meets relaxation. Rooms, restaurant, pool, function hall, and sports area — everything ready for your visit.",
    facts: [
      { num: "8.3", lbl: "Guest Rating (23 reviews)" },
      { num: "3", lbl: "Swimming Pools" },
      { num: "6", lbl: "Room Types" },
      { num: "2", lbl: "On-Site Restaurants" }
    ]
  },

  about: {
    eyebrow: "About Us",
    title: "A quiet hilltop escape",
    intro: "Located in Barangay Libhu, Maasin City, our resort brings together comfortable stays, great food, and beautiful mountain views.",
    cards: [
      { title: "Comfortable Rooms", text: "Family rooms with air-conditioning, private bathroom, garden view, work desk, wardrobe, and free toiletries." },
      { title: "Complete Facilities", text: "Garden, terrace, restaurant, bar, free WiFi, lounge, outdoor fireplace, outdoor seating, and a children's playground." },
      { title: "Dining Experience", text: "A family-friendly restaurant serving Chinese, American, Korean, local, Asian, and BBQ grill cuisine. Breakfast options include American, buffet, à la carte, vegetarian, and Asian." },
      { title: "Activities & Location", text: "Walking, bike, and hiking tours. Free on-site private parking. Approx. 137km from Mactan-Cebu International Airport." }
    ],
    chips: ["3 Swimming Pools","Non-smoking Rooms","Free Parking","Room Service","2 Restaurants","Free WiFi","Family Rooms","Breakfast"]
  },

  reviews: {
    score: "8.3",
    title: "Very Good",
    subtitle: "23 reviews on Booking.com",
    rows: [
      { label: "Staff", value: 9.8 },
      { label: "Free WiFi", value: 10 },
      { label: "Location", value: 8.3 },
      { label: "Cleanliness", value: 8.2 },
      { label: "Facilities", value: 8.1 },
      { label: "Value for money", value: 8.1 },
      { label: "Comfort", value: 7.9 }
    ]
  },

  services: [
    { title: "Restaurant & Café/Bar", text: "A relaxed atmosphere for great meals, refreshing drinks, and quality service." },
    { title: "Swimming Pools", text: "Separate pools for kids and adults, safe and comfortable for all ages." },
    { title: "Rooms", text: "Comfortable, peaceful stays, ideal for families, couples, or solo travelers." },
    { title: "Function Hall", text: "A spacious venue for weddings, birthdays, meetings, and other special occasions." },
    { title: "Catering", text: "Professional catering services for all types of events." },
    { title: "Sports Area", text: "A space for games, exercise, and recreational activities for all ages." },
    { title: "Camping", text: "A peaceful outdoor experience, close to nature and fresh air." },
    { title: "Music & Karaoke", text: "Lively entertainment for evenings of celebration and togetherness." }
  ],

  rooms: [
    { name: "Bungalow – Water Front", cap: "1 full bed · 2 guests", amen: "Aircon · Private bathroom · Water-front view" },
    { name: "Family Suite", cap: "1 queen bed · 2 guests", amen: "Aircon · Private bathroom · Garden view" },
    { name: "Mixed Dormitory Room", cap: "6 bunk beds · up to 6 guests", amen: "Aircon · Shared facilities · Budget-friendly" },
    { name: "Family Room with Balcony", cap: "8 bunk beds · up to 8 guests", amen: "Aircon · Private bathroom · Balcony" },
    { name: "6-Bed Mixed Dormitory Room", cap: "6 bunk beds · up to 6 guests", amen: "Aircon · Shared facilities · Great for groups" },
    { name: "Deluxe Queen Suite", cap: "1 queen bed · 2 guests", amen: "Aircon · Private bathroom · Landmark view" }
  ],
  roomsNote: "Rates depend on your check-in and check-out dates. Message us directly for the current price, or check live availability on our Booking.com listing. A refundable damage deposit of ₱1,000 (cash) is required on arrival — see Policies below.",

  restaurants: [
    { name: "Tent Area", cuisine: "American, Chinese, Korean, Local, Asian, Grill/BBQ", openFor: "Breakfast, Brunch, Lunch, Dinner", ambience: "Family-friendly, Traditional, Modern, Romantic", dietary: "Vegetarian options available" },
    { name: "Lantaw Area", cuisine: "American, Chinese, Indian, Japanese, Vietnamese, Local, Asian, International, Grill/BBQ", openFor: "Breakfast, Brunch, Lunch, Dinner", ambience: "Family-friendly, Traditional, Modern", dietary: "" }
  ],

  menu: [
    { title: "Breakfast Menu", items: [
      ["Combo 1 — Egg, Ham, Hotdog, Rice, Coffee/Milo","179"],
      ["Combo 2 — Egg, Ham, Dried Fish, Rice, Coffee/Milo","179"],
      ["Combo 3 — Corned Beef with Potato, Egg, Rice, Coffee/Milo","179"],
      ["Combo 4 — Mashed Potato, Sausage, Egg, Bread, Coffee/Milo","207"],
      ["Combo 5 — Pancake with Egg, Bacon, and Sausage, Coffee/Milo","235"],
      ["Omelet (with Cheese / Vegetable)","123"],
      ["Plain Omelet / Scrambled Egg Plain / Sunny Side Up / Over Easy","89"]
    ]},
    { title: "Rice", items: [
      ["Plain Rice Cup","39"],
      ["Plain Platter Rice","145"],
      ["Garlic Fried Rice Platter","162"],
      ["Egg Fried Rice","184"],
      ["Yangchow","207"],
      ["Black Rice with Mixed Seafoods","229"]
    ]},
    { title: "Noodles", items: [
      ["Pancit Canton","252"],
      ["Bihon","252"],
      ["Sotanghon Guisado","274"],
      ["Bam-E","274"],
      ["Birthday Noodles","274"]
    ]},
    { title: "Fish", items: [
      ["Sinigang","319"],
      ["Tinola","319"],
      ["Kinilaw","386"],
      ["Fish Fillet with Sweet & Sour","386"],
      ["Fish Fillet with Taosi Sauce","386"],
      ["Steamed Fish Soy Sauce / Garlic (200g)","408"]
    ]},
    { title: "Beef", items: [
      ["Beef with Oyster Sauce","386"],
      ["Beef with Taosi Sauce","386"],
      ["Beef Ampalaya","386"],
      ["Beef Curry Sauce","386"],
      ["Beef Steak","386"],
      ["Beef Chinese Style","386"],
      ["Beef Broccoli","429"]
    ]},
    { title: "Chicken", items: [
      ["Chicken Wings","240"],
      ["Lemon Chicken","274"],
      ["Chicken Curry","274"],
      ["Chicken Taosi","274"],
      ["Chicken with Cashew Nuts","274"],
      ["Stir-Fried Chicken in Thai Style","302"],
      ["Buttered Chicken","302"],
      ["Fried Chicken in HK Style","476"]
    ]},
    { title: "Sizzling", items: [
      ["Sliced Chicken with 2 Kinds Mushroom","302"],
      ["Sliced Chicken with Hot & Spicy","313"],
      ["Fish Fillet with Hot & Spicy","313"],
      ["Sisig","313"],
      ["Sliced Squid Hot & Spicy","313"],
      ["Sizzling Fish","313"]
    ]},
    { title: "Boodle Menu", items: [
      ["Set A — Calamares, Shrimp, Kinilaw na Isda, Mixed Seafoods Soup, Lechon Kawali, Coleslaw, Bam-E, 2 Platter Rice, Iced Tea","2,637"],
      ["Set B — Calamares, Shrimp, Kinilaw na Isda, Hototay, Crispy Pata, Sotanghon Guisado, Coleslaw, 2 Platter Rice, Iced Tea","2,660"]
    ]},
    { title: "Snacks", items: [
      ["French Fries / Homemade Sweet Potato Fries","140"],
      ["Cheeseburger","179"],
      ["Clubhouse","179"],
      ["Cheeseburger with Fries","218"],
      ["Clubhouse with Fries","218"],
      ["Lumpiang Shanghai","218"],
      ["Fish 'n Chips","364"],
      ["Kropeck","106"],
      ["Chicken Nuggets / Lionize Potato","218"],
      ["Spaghetti Bolognese / Carbonara","224"]
    ]},
    { title: "Rice Meal", items: [
      ["Chopsuey Rice","196"],
      ["Sweet & Sour Pork Rice","207"],
      ["Pork Steak Rice","207"],
      ["Chicken Curry Rice","207"],
      ["Chicken Taosi Rice","207"],
      ["Fish Fillet Taosi Rice","218"],
      ["Sweet & Sour Fish Fillet Rice","218"],
      ["Beef Curry Rice","240"],
      ["Beef Oyster Sauce Rice","240"]
    ]},
    { title: "Shrimp", items: [
      ["Salt & Pepper","313"],
      ["Hot Chile","313"],
      ["Crispy","313"],
      ["Sinigang","313"],
      ["Steamed","313"],
      ["Gambas","313"],
      ["Buttered Garlic","313"]
    ]},
    { title: "Salad", items: [
      ["Coleslaw","190"],
      ["Hot Chicken Salad","308"],
      ["Hot Spareribs Salad","308"],
      ["Hot Shrimp Salad","330"],
      ["Caesar Salad","296"],
      ["Chicken Salad","319"]
    ]},
    { title: "Soup", items: [
      ["Chicken Corn Soup","235"],
      ["Lomi","252"],
      ["Hototay","252"],
      ["Crab Meat Corn Soup","252"],
      ["Minced Seafood Corn","364"],
      ["Mixed Seafoods","386"],
      ["Chicken Mami Soup","252"],
      ["Chicken Arroz Caldo","252"],
      ["Beef Mami Soup","364"]
    ]},
    { title: "Vegetables", items: [
      ["Chopsuey","235"],
      ["Mixed Vegetables","218"],
      ["Sauteed Kangkong with Oyster Sauce or Garlic","218"]
    ]},
    { title: "Pork", items: [
      ["Sweet & Sour Pork","302"],
      ["Salt & Pepper Spareribs","319"],
      ["Lechon Kawali","319"],
      ["Pork Steak","302"],
      ["Sinigang","302"],
      ["Crispy Pata","532"]
    ]},
    { title: "Drinks", items: [
      ["Chivas Regal","151"],
      ["Spiced Rum","95"],
      ["Dark Rum","95"],
      ["Brandy","95"],
      ["Fundador","106"],
      ["Emperador","94"],
      ["Dry Martini","140"],
      ["San Mig Apple / San Mig Light","89"],
      ["SMB Pilsen","89"],
      ["Red Horse Stallion","89"],
      ["Red Horse Mucho / SMB Grande","189"],
      ["Emperador 750ml","339"],
      ["Tower Beer","349"],
      ["Beer Bucket","519"],
      ["Soda Bottle","44"],
      ["1.5 Liter Soda","134"],
      ["Pitcher Iced Tea","106"],
      ["Pitcher Four Season","229"],
      ["Pitcher Trop. Mixed Fruit Juice","128"],
      ["Pitcher Lemonade / Pitcher Cucumber","128"],
      ["Hot Lemonade Glass","100"],
      ["Coffee / Milo / Tea","50"],
      ["Mineral Water 500ml / 1000ml / 350ml","50"],
      ["Mango / Banana / Cucumber / Apple / Carrot / Choco / Strawberry / Mix Fruit Shake","106"],
      ["Mango Graham","117"],
      ["Dalgona Ice Coffee","105"],
      ["Ice Strawberry Coffee Latte / Oreo Ice Coffee Latte","115"],
      ["Spanish Latte / Ice Latte / Ice Mocha","95"],
      ["Caramel Macchiato / Irish Coffee","105"],
      ["Sex On The Resort / Frozen Margarita / Sherlock / Sangria / Tiw Tiw / Baily Gin / Cherry Bomb / Tequila Sunrise / Tom Collins / 3'Some / Marites / Perfink / Green Minded / Bro's Mix","140"]
    ]},
    { title: "Dessert", items: [
      ["Halo-Halo Regular","128"],
      ["Halo-Halo Special","140"],
      ["Ice Cream Cup","55"],
      ["Mixed Fresh Fruits (Small)","184"],
      ["Mixed Fresh Fruit (Big)","261"]
    ]}
  ],

  amenities: [
    { title: "Great For Your Stay", items: [
      "2 restaurants","Air conditioning","Free parking","Private bathroom","Free WiFi",
      "Pet friendly","Family rooms","Room service","View"
    ]},
    { title: "Swimming Pools (3)", items: [
      "Pool 1 – outdoor: open all year, all ages welcome, pool with view, shallow end, waterslide, fenced pool, swimming pool toys",
      "Pool 3 – outdoor (kids, additional charge): open all year, suitable for kids, pool with view, shallow end, waterslide, beach umbrellas",
      "Opening times vary by season — please confirm with us"
    ]},
    { title: "Spa & Wellness", items: [
      "Fitness area","Full-body massage","Hand / head / foot / neck / back massage","Couples' massage",
      "Beach chairs / loungers","Kids' pool (additional charge)","Public bath (additional charge)","Massage (additional charge)"
    ]},
    { title: "Room Features", items: [
      "Private bathroom, toilet, shower, bath or shower, bidet","Free toiletries, towels, toilet paper","Linens",
      "Landmark view, garden view","Socket near the bed","Drying rack for clothing","Towels/Sheets (extra fee)"
    ]},
    { title: "Outdoors", items: [
      "Outdoor fireplace","Picnic area","Outdoor furniture","Outdoor dining area","Terrace","Garden","BBQ facilities (additional charge)"
    ]},
    { title: "Activities & Entertainment", items: [
      "Hiking, biking, walking tours","Badminton & tennis equipment (additional charge)","Mini golf (additional charge)",
      "Darts & ping-pong (additional charge)","Karaoke (additional charge)","Evening entertainment & live music/performance","Playground",
      "Aerobics, happy hour, themed dinners (additional charge)"
    ]},
    { title: "Dining", items: [
      "Coffee house on site","Kid-friendly buffet","Kids' meals (additional charge)","Special diet meals on request",
      "Snack bar","Bar","Wine/Champagne (additional charge)"
    ]},
    { title: "Services", items: [
      "Daily housekeeping","Ironing & laundry service (additional charge)","Invoice provided","Private check-in/out","Concierge",
      "Fax/photocopying, meeting/banquet facilities (additional charge)","Shuttle service (additional charge)","Public transit tickets (additional charge)",
      "Free private parking, accessible parking","Free WiFi in all rooms"
    ]},
    { title: "Safety & General", items: [
      "Fire extinguishers","CCTV in common areas","24-hour security","Smoke-free property with designated smoking area",
      "Shared lounge/TV area","Non-smoking rooms","Soundproof rooms available","Car rental & packed lunches available"
    ]},
    { title: "Languages Spoken", items: [
      "English","Filipino","Norwegian","Swedish"
    ]}
  ],

  gallery: [
    { label: "Swimming Pool", img: "" },
    { label: "Bungalow – Water Front", img: "" },
    { label: "Function Hall", img: "" },
    { label: "Garden Terrace", img: "" },
    { label: "Restaurant", img: "" },
    { label: "Sports Area", img: "" },
    { label: "Camping Grounds", img: "" },
    { label: "Evening Karaoke", img: "" }
  ],

  policies: [
    { label: "Check-in", value: "2:00 PM – 6:00 PM" },
    { label: "Check-out", value: "11:00 AM – 12:00 PM" },
    { label: "Curfew", value: "Entrance closed between 10:00 PM and 6:00 AM" },
    { label: "Cancellation / prepayment", value: "Varies by room type — please confirm with us when booking" },
    { label: "Refundable damage deposit", value: "₱1,000, cash on arrival, refunded at check-out after inspection" },
    { label: "Children", value: "All ages welcome; extra bed ₱630/person/night (6+ years, subject to availability)" },
    { label: "Age requirement", value: "None — no minimum age for check-in" },
    { label: "Pets", value: "Allowed; additional charges may apply" },
    { label: "Groups", value: "Booking more than 3 rooms may carry different policies and fees" },
    { label: "Parties & events", value: "Not allowed in guest rooms — inquire about our Function Hall instead" }
  ],

  faq: [
    { q: "Do they serve breakfast?", a: "Yes. Breakfast is served daily as part of our restaurant service, with American, buffet, à la carte, vegetarian, and Asian options." },
    { q: "Is there a restaurant on site?", a: "Yes, we have 2 on-site restaurants — the Tent Area and the Lantaw Area — both open for breakfast, brunch, lunch, and dinner." },
    { q: "Is the swimming pool open?", a: "Yes. Our pools are open all year and suitable for all ages, including a dedicated kids' pool with a waterslide." },
    { q: "Can I park there?", a: "Yes, free private parking is available on site — no reservation needed." },
    { q: "Is there an airport shuttle service?", a: "A shuttle service can be arranged for an additional charge. Contact us ahead of your visit to set it up." },
    { q: "Are there rooms with a balcony?", a: "Yes — our Family Room with Balcony offers this option, good for up to 8 guests." },
    { q: "Are there rooms with a private bathroom?", a: "Yes, most of our room types include a private bathroom." },
    { q: "Are there rooms with a water view?", a: "Yes — our Bungalow – Water Front room offers a water-front view." },
    { q: "What are the check-in and check-out times?", a: "Check-in is from 2:00 PM to 6:00 PM. Check-out is from 11:00 AM to 12:00 PM." },
    { q: "What room types can I book?", a: "We offer the Bungalow – Water Front, Family Suite, Mixed Dormitory Room, Family Room with Balcony, 6-Bed Mixed Dormitory Room, and Deluxe Queen Suite." },
    { q: "What restaurants and attractions are nearby?", a: "Nearby dining includes Pagatpat Seafood Restaurant (8km) and Kyles Fastfood Grill House (9km). Public transit tickets can also be arranged for an additional charge." },
    { q: "What is there to do on site?", a: "Guests can enjoy hiking, biking, walking tours, badminton, tennis, mini golf, darts, ping-pong, karaoke, and evening entertainment." }
  ],

  nearby: "Nearby: Pagatpat Seafood Restaurant (8km), Kyles Fastfood Grill House (9km), Onangs Convenience Store (9km). Estimated distances — actual travel time may vary.",

  contact: {
    address: "Sitio Candiis, Brgy. Libhu, Maasin City, Southern Leyte 6600, Philippines",
    phone: "+639075915558",
    phoneDisplay: "0907 591 5558",
    email: "Libhuhillresort@gmail.com",
    facebook: "https://www.facebook.com/LIBHUHILLRESORT/",
    facebookDisplay: "facebook.com/LIBHUHILLRESORT",
    mapQuery: "Libhu Hill Resort and Sports Complex, Maasin City, Southern Leyte"
  },

  footer: {
    text: "© 2026 Libhu Hill Resort & Sports Complex, Brgy. Libhu, Maasin City."
  }
};
