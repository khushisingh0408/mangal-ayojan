/* ==========================================================================
   Mangal Ayojan — Bharat / Gaon-Friendly Extension Pack
   Adds Hindi/English i18n, Tent/Halwai/Band-Baja/Bus/Generator/Bartan services,
   budget-friendly rural listings, phone/WhatsApp contacts & token advance data
   ========================================================================== */

(function () {
  const D = window.MANGAL_DATA;
  if (!D) return;

  /* ---------- Add Hindi-friendly extra cities / districts ---------- */
  const extraDistricts = [
    "Varanasi / Purvanchal",
    "Prayagraj",
    "Gorakhpur",
    "Patna / Bihar",
    "Kanpur",
    "Agra",
    "Indore",
    "Bhopal",
    "Meerut",
    "Azamgarh",
    "Jaunpur",
    "Sultanpur",
    "Ayodhya",
    "Ghazipur",
    "Ballia",
    "Mirzapur",
    "Bareilly",
    "Jhansi",
    "Mathura",
    "Aligarh",
    "Moradabad",
    "Saharanpur",
    "Gaya",
    "Muzaffarpur",
    "Darbhanga",
    "Bhagalpur",
    "Ranchi",
    "Jamshedpur",
    "Dhanbad",
    "Jabalpur",
    "Gwalior",
    "Ujjain",
    "Kota",
    "Jodhpur",
    "Bikaner",
    "Ajmer",
    "Surat",
    "Vadodara",
    "Rajkot",
    "Nagpur",
    "Nashik",
    "Aurangabad",
    "Kolkata",
    "Chandigarh",
    "Amritsar",
    "Ludhiana",
    "Dehradun",
    "Haridwar",
    "Noida",
    "Gurugram",
    "Ghaziabad",
    "Faridabad",
    "Chennai",
    "Kochi",
    "Visakhapatnam",
    "Guwahati"
  ];
  extraDistricts.forEach(c => {
    if (!D.cities.includes(c)) D.cities.push(c);
  });

  /* ---------- Add Real Village / Kasba Service Categories ---------- */
  const ruralCategories = [
    { id: "tent", name: "Tent House & Shamiana", hi: "टेंट हाउस व शामियाना", icon: "building", desc: "Shamiana, kursi, gadda, stage & fan" },
    { id: "band", name: "Band-Baja, Ghodi & DJ", hi: "बैंड-बाजा, घोड़ी व डीजे", icon: "music", desc: "Baraat band, ghodi, dhol & DJ trolley" },
    { id: "transport", name: "Barat Bus & Gadi", hi: "बारात बस व गाड़ी", icon: "grid", desc: "Dulhe ki car, Bolero, Scorpio & bus" },
    { id: "bartan", name: "Bartan & Generator", hi: "बर्तन व जनरेटर", icon: "flame", desc: "Bhagone, gas chulha, light & generator" }
  ];
  ruralCategories.forEach(rc => {
    if (!D.categories.find(c => c.id === rc.id)) {
      D.categories.push(rc);
    }
  });

  /* ---------- Enrich existing categories with Hindi labels ---------- */
  const catHiMap = {
    all: "सभी सेवाएँ",
    venue: "मैरिज लॉन / हॉल / धर्मशाला",
    decor: "फूल व मंडप सजावट",
    catering: "हलवाई व खाना-पीना",
    photography: "फ़ोटो व वीडियो",
    pandit: "पंडित जी व पूजा सामग्री",
    makeup: "मेकअप, मेहंदी व नाई",
    bakery: "केक व मिठाई",
    entertainment: "संगीत, डीजे व ढोल",
    planner: "पूरा कार्यक्रम प्रबंधक"
  };
  D.categories.forEach(c => {
    if (catHiMap[c.id]) c.hi = catHiMap[c.id];
  });

  /* ---------- Add Janeu / Chhathi / Tilak village ritual occasion ---------- */
  if (!D.occasions.find(o => o.id === "chhathi-janeu")) {
    D.occasions.push({
      id: "chhathi-janeu",
      name: "Chhathi, Tilak & Janeu",
      hindi: "छठी, तिलक व जनेऊ",
      group: "baby",
      icon: "flame",
      color: "#b45309",
      gradient: "linear-gradient(135deg, #f59e0b 0%, #9a3412 100%)",
      image: "assets/griha-pravesh.jpg",
      count: "1,540+ experts",
      description: "Gaon aur kasbe ke sabhi sanskar — Tilak, Chhathi, Janeu, Barsauni & Katha ke liye Pandit Ji, Tent, Halwai aur Dhol."
    });
  }

  /* ---------- Add Realistic Village / Small-Town Online Bookable Listings ---------- */
  const ruralListings = [
    {
      id: "r1",
      name: "Kisan Tent House & Shamiana",
      hiName: "किसान टेंट हाउस व शामियाना",
      type: "tent",
      city: "Varanasi / Purvanchal",
      area: "Block Road, Chiraigaon (Gaon Delivery)",
      rating: 4.9,
      reviews: 342,
      price: 8500,
      priceUnit: "per event set",
      advanceAmount: 500,
      priceBand: "budget",
      capacity: "100 – 1,000 guests",
      maxGuests: 1000,
      phone: "+919800001122",
      verified: true,
      featured: true,
      ruralPopular: true,
      occasions: ["wedding", "engagement", "haldi-mehendi", "griha-pravesh", "puja-katha", "namkaran", "chhathi-janeu", "birthday"],
      image: "assets/banquet-venue.jpg",
      summary: "Gaon aur kasbe mein seedha delivery & fitting: waterproof shamiana, stage, 200 kursiyan, gadda-razai, pankhe/cooler aur dining table.",
      hiSummary: "गाँव में सीधी डिलीवरी और फिटिंग: शामियाना, स्टेज, 200 कुर्सियाँ, गद्दा-रजाई, कूलर/पंखे और खाने की मेज।",
      highlights: ["Seedha Gaon Mein Delivery", "Rain-Proof Shamiana", "Gadda, Razai & Kursi", "Advance Sirf ₹500"],
      packages: [
        { name: "Chhota Puja / Namkaran Set (100 log)", price: "₹8,500" },
        { name: "Tilak / Griha Pravesh Shamiana (250 log)", price: "₹18,000" },
        { name: "Full Shaadi Tent + Stage + Gate (500+ log)", price: "₹45,000" }
      ],
      sampleReviews: [
        { author: "Ramesh Yadav", event: "Beti Ki Shaadi", rating: 5, text: "Online ₹500 dekar book kiya tha. Samay se pehle gaon aa kar sab tent aur kursi laga diye." }
      ]
    },
    {
      id: "r2",
      name: "Bhola Halwai & Desi Ghee Rasoiya",
      hiName: "भोला हलवाई व देसी घी रसोइया",
      type: "catering",
      city: "Prayagraj",
      area: "Phulpur & Aas-Paas Ke Sabhi Gaon",
      rating: 4.9,
      reviews: 418,
      price: 260,
      priceUnit: "per plate (or per day)",
      advanceAmount: 1000,
      priceBand: "budget",
      capacity: "50 – 2,000 log",
      maxGuests: 2000,
      phone: "+919800002233",
      verified: true,
      featured: true,
      ruralPopular: true,
      occasions: ["wedding", "engagement", "griha-pravesh", "puja-katha", "namkaran", "chhathi-janeu", "anniversary", "birthday"],
      image: "assets/haldi-mehendi.jpg",
      summary: "Shuddh shakahari gaon-style bhoj aur desi ghee mithai (boondi laddoo, gulab jamun, kheer, puri-sabji). Apne bartan aur gas chulha ke sath!",
      hiSummary: "शुद्ध शाकाहारी भोज व देसी घी मिठाई (लड्डू, गुलाब जामुन, खीर, पूरी-सब्ज़ी)। बर्तन व गैस चूल्हा साथ में।",
      highlights: ["Pure Desi Ghee Mithai", "Sirf Majdoori Option Available", "Pattal-Dona & Serve Staff", "Advance Sirf ₹1,000"],
      packages: [
        { name: "Sirf Halwai Team (Saman Aapka, 2 Din)", price: "₹11,000" },
        { name: "Satvik Katha / Chhathi Bhoj (100 log)", price: "₹26,000" },
        { name: "Grand Shaadi Bhoj + Mithai (300 log)", price: "₹95,000" }
      ],
      sampleReviews: [
        { author: "Suresh Tiwari", event: "Satyanarayan Katha & Bhoj", rating: 5, text: "Khana bahut swadisht aur saaf-suthra tha. Bina kisi jhanjhat ke sabka pet bhar gaya." }
      ]
    },
    {
      id: "r3",
      name: "Shahi Band-Baja, Ghodi & DJ Trolley",
      hiName: "शाही बैंड-बाजा, घोड़ी व डीजे ट्रॉली",
      type: "band",
      city: "Gorakhpur",
      area: "Sahjanwa & Purvanchal Region",
      rating: 4.8,
      reviews: 287,
      price: 12000,
      priceUnit: "per baraat",
      advanceAmount: 500,
      priceBand: "budget",
      capacity: "11-Piece Band + Ghodi + DJ",
      maxGuests: 1500,
      phone: "+919800003344",
      verified: true,
      featured: true,
      ruralPopular: true,
      occasions: ["wedding", "engagement", "haldi-mehendi", "sangeet", "chhathi-janeu", "birthday", "festive"],
      image: "assets/wedding-mandap.jpg",
      summary: "Baraat ke liye saji hui safed ghodi, 11 logo ka brass band, dhol, road-light aur high-bass DJ trolley — poore ilake mein samay par service.",
      hiSummary: "बारात के लिए सजी हुई घोड़ी, ब्रास बैंड, ढोल, रोड-लाइट और डीजे ट्रॉली — गाँव-गाँव समय पर बुकिंग।",
      highlights: ["Saji Hui Safed Ghodi", "Road Light & Umbrella", "DJ Trolley + Generator", "Advance Sirf ₹500"],
      packages: [
        { name: "Punjabi Dhol + Haldi/Chhathi Music", price: "₹5,500" },
        { name: "Band-Baja + Safed Ghodi (Baraat)", price: "₹12,000" },
        { name: "Full Baraat Pack: Band + Ghodi + DJ + Light", price: "₹24,000" }
      ],
      sampleReviews: [
        { author: "Vikas Verma", event: "Bhai Ki Baraat", rating: 5, text: "Ghodi bahut sundar saji thi aur DJ trolley mein gaon ke sabhi log khoob naache!" }
      ]
    },
    {
      id: "r4",
      name: "Gramin Yatra — Barat Bus & Dulha Car",
      hiName: "ग्रामीण यात्रा — बारात बस व दूल्हा कार",
      type: "transport",
      city: "Patna / Bihar",
      area: "Danapur, Bihta & Sabhi Prakhand",
      rating: 4.8,
      reviews: 196,
      price: 4500,
      priceUnit: "per vehicle/day",
      advanceAmount: 500,
      priceBand: "budget",
      capacity: "Car, Bolero, Tempo & 52-Seat Bus",
      maxGuests: 52,
      phone: "+919800004455",
      verified: true,
      featured: false,
      ruralPopular: true,
      occasions: ["wedding", "engagement", "griha-pravesh", "puja-katha", "anniversary"],
      image: "assets/banquet-venue.jpg",
      summary: "Dulhe ke liye phoolon se saji Swift/Innova, rishtedaron ke liye Bolero/Scorpio aur baraat ke liye 40–52 seat AC/Non-AC bus online book karein.",
      hiSummary: "दूल्हे के लिए सजी हुई कार, रिश्तेदारों के लिए बोलेरो/स्कॉर्पियो और बारात के लिए 40–52 सीटर बस।",
      highlights: ["Phool Decoration Available", "Anubhavi Driver", "All-Bihar & UP Permits", "Online Pakki Rasid"],
      packages: [
        { name: "Bolero / Scorpio (Baraat 12 Hr)", price: "₹4,500 + diesel" },
        { name: "Dulha Car + Flower Decoration", price: "₹6,500" },
        { name: "52-Seater Barat Bus (Local Roundtrip)", price: "₹14,500" }
      ],
      sampleReviews: [
        { author: "Manoj Kumar", event: "Baraat Transport", rating: 5, text: "2 bus aur 1 dulha car ek hi jagah se book ho gayi. Koi extra charge nahi liya." }
      ]
    },
    {
      id: "r5",
      name: "Shakti Generator, Light & Bartan Bhandar",
      hiName: "शक्ति जनरेटर, लाइट व बर्तन भंडार",
      type: "bartan",
      city: "Kanpur",
      area: "Bithoor & Gramin Kshetra",
      rating: 4.9,
      reviews: 234,
      price: 3500,
      priceUnit: "per day",
      advanceAmount: 500,
      priceBand: "budget",
      capacity: "Silent DG, LED Gate & 500-Guest Bartan",
      maxGuests: 1000,
      phone: "+919800005566",
      verified: true,
      featured: false,
      ruralPopular: true,
      occasions: ["wedding", "griha-pravesh", "puja-katha", "chhathi-janeu", "namkaran", "festive", "haldi-mehendi"],
      image: "assets/griha-pravesh.jpg",
      summary: "Bade bhagone, parat, karahi, commercial gas bhatti, silent generator, halogens, ghar ki jhalar lighting aur sound mike — ek hi call par.",
      hiSummary: "बड़े भगौने, कड़ाही, गैस भट्टी, साइलेंट जनरेटर, घर की झालर लाइटिंग और माइक-साउंड किराए पर।",
      highlights: ["Silent Diesel Generator", "Pure Home Jhalar Light", "Bade Halwai Bartan", "Urgent Same-Day Supply"],
      packages: [
        { name: "Puja / Chhathi Bartan + Gas Bhatti Set", price: "₹3,500" },
        { name: "Ghar Jhalar Light + Sound Mike (2 Din)", price: "₹6,500" },
        { name: "Shaadi Generator + LED Gate + Full Light", price: "₹16,000" }
      ],
      sampleReviews: [
        { author: "Harish Gupta", event: "Griha Pravesh & Katha", rating: 5, text: "Bijli jaane ka dar hi khatam ho gaya. Pure ghar mein bahut khoobsurat light lagayi." }
      ]
    },
    {
      id: "r6",
      name: "Gramin Dharmshala & Shubh Vivah Lawn",
      hiName: "शुभ विवाह लॉन व सामुदायिक भवन",
      type: "venue",
      city: "Indore",
      area: "Sanwer Road (Highway Touch)",
      rating: 4.8,
      reviews: 173,
      price: 18000,
      priceUnit: "per day (poora lawn + kamre)",
      advanceAmount: 1000,
      priceBand: "budget",
      capacity: "100 – 800 log",
      maxGuests: 800,
      phone: "+919800006677",
      verified: true,
      featured: false,
      ruralPopular: true,
      occasions: ["wedding", "engagement", "haldi-mehendi", "griha-pravesh", "puja-katha", "chhathi-janeu", "birthday", "anniversary"],
      image: "assets/banquet-venue.jpg",
      summary: "Kifayati rate mein poora lawn, hall, 6 AC/Non-AC kamre aur badi parking — bahar se apna halwai ya tent laane ki poori azaadi!",
      hiSummary: "किफ़ायती दाम में पूरा लॉन, हॉल, 6 कमरे और बड़ी पार्किंग। अपना हलवाई या टेंट लाने की पूरी आज़ादी।",
      highlights: ["Bahar Ka Halwai Allowed", "6 Kamre + Baraat Parking", "Saaf Pani & Backup DG", "Seedhi Advance Booking"],
      packages: [
        { name: "Daytime Puja / Birthday Hall (1 Din)", price: "₹9,500" },
        { name: "Complete Marriage Lawn + 6 Rooms (24 Hr)", price: "₹18,000" },
        { name: "2-Day Shaadi + Hall + Tent Basic Pack", price: "₹34,000" }
      ],
      sampleReviews: [
        { author: "Devendra Patel", event: "Bete Ki Shaadi", rating: 5, text: "Itne kam daam mein itna bada lawn aur parking milna mushkil hai. Bahut badiya vyavastha." }
      ]
    }
  ];

  /* Attach friendly default phone & token advance to all existing listings too */
  D.listings.forEach((l, i) => {
    if (!l.phone) l.phone = `+91980010${String(1000 + i * 111)}`;
    if (!l.advanceAmount) l.advanceAmount = l.priceBand === "luxury" ? 5000 : l.priceBand === "premium" ? 2000 : 1000;
  });

  /* Put rural-friendly listings in catalog alongside existing ones */
  ruralListings.forEach(rl => {
    if (!D.listings.find(x => x.id === rl.id)) {
      D.listings.unshift(rl);
    }
  });

  /* ---------- Add Village Budget Combo Packs ---------- */
  const ruralPackages = [
    {
      id: "pkg-gaon-shaadi",
      occasionId: "wedding",
      badge: "Village Special · Best Rate",
      title: "Sampurna Gaon Shaadi Combo",
      subtitle: "Tent House + Halwai + Band-Baja/Ghodi + Lighting — Ek hi booking mein!",
      price: "₹68,000",
      savings: "Save ₹14,000",
      advanceAmount: 2000,
      includes: [
        "Shamiana, Stage, 250 Kursiyan & Gadda-Razai",
        "Halwai Team + Gas Bhatti + Bartan Set (2 Din)",
        "Band-Baja + Saji Hui Ghodi + Road Light",
        "Silent Generator + Ghar Ki Jhalar Lighting"
      ],
      image: "assets/banquet-venue.jpg"
    },
    {
      id: "pkg-sanskar",
      occasionId: "chhathi-janeu",
      badge: "Only ₹500 Token",
      title: "Chhathi / Mundan / Katha Pack",
      subtitle: "Ghar par har chhote-bade sanskar ke liye sabse asaan booking",
      price: "₹14,999",
      savings: "Save 16%",
      advanceAmount: 500,
      includes: [
        "Pandit Ji + Poori Puja & Hawan Samagri",
        "Chhota Shamiana + 50 Kursi + Genda Phool Toran",
        "50 Logon Ka Shuddh Satvik Prasad & Bhoj",
        "Dhol / Bhajan Sound Mike System"
      ],
      image: "assets/griha-pravesh.jpg"
    }
  ];
  ruralPackages.forEach(p => {
    if (!D.packages.find(x => x.id === p.id)) D.packages.unshift(p);
  });

  /* ---------- Add Hindi/English UI Dictionary ---------- */
  window.MANGAL_I18N = {
    hi_en: {
      stripText: "🙏 गाँव हो या शहर — अब शादी, टेंट हाउस, हलवाई, पंडित जी, बैंड-बाजा और बस सब कुछ <strong>ऑनलाइन बुक करें</strong> (सिर्फ ₹500 टोकन या नकद!)",
      stripBtn: "Village Special Combos →",
      navHome: "Home",
      navExplore: "Book Services",
      navPackages: "Combos",
      navPlanner: "Planner",
      navInvites: "E-Invites",
      navStories: "Real Stories",
      shortlistBtn: "My Bookings",
      listBizBtn: "Add Shop",
      heroBadge: "बिना लॉगिन • बिना झंझट • गाँव-शहर हर जगह ऑनलाइन बुकिंग",
      heroTitle: "शादी, पूजा, टेंट, हलवाई —<br /><em>अब सब कुछ घर बैठे बुक करें।</em>",
      heroSub: "अपना गाँव या शहर चुनें, सही रेट देखें और <strong>सिर्फ ₹500–₹1,000 टोकन या कार्यक्रम पर नकद</strong> से टेंट हाउस, हलवाई, पंडित जी, बैंड-बाजा, डीजे, बस और मैरिज हॉल ऑनलाइन बुक करें।",
      searchOccLbl: "कार्यक्रम का प्रकार",
      searchCatLbl: "क्या बुक करना है?",
      searchCityLbl: "शहर / ज़िला / गाँव",
      searchBtn: "Check Rates &amp; Book",
      howTitle: "सिर्फ 3 आसान स्टेप में ऑनलाइन बुकिंग",
      howSub: "मोबाइल चलाना आसान है तो बुकिंग भी आसान है — कोई ईमेल या पासवर्ड नहीं चाहिए!",
      step1Title: "1. कार्यक्रम व गाँव चुनें",
      step1Desc: "शादी, गृह प्रवेश, मुंडन, छठी या बर्थडे चुनकर अपने ज़िले की सेवाएँ देखें।",
      step2Title: "2. टेंट, हलवाई, पंडित पसंद करें",
      step2Desc: "सही दाम, फोटो और परिवारों के भरोसेमंद रिव्यू देखकर चीज़ें चुनें।",
      step3Title: "3. ऑनलाइन पक्की रसीद पाएँ",
      step3Desc: "अपना मोबाइल नंबर डालें — UPI टोकन या नकद चुनें और WhatsApp पर पर्ची पाएँ।",
      bookNow: "Book Online",
      callNow: "Call",
      viewDetails: "View Details",
      helpBannerText: "ऑनलाइन बुकिंग में कोई दिक्कत हो रही है? हमारी सहायता टीम से सीधे बात करें:"
    },
    hi: {
      stripText: "🙏 गाँव हो या शहर — अब शादी, टेंट हाउस, हलवाई, पंडित जी, बैंड-बाजा और बस सब कुछ <strong>ऑनलाइन बुक करें</strong> (सिर्फ ₹500 टोकन या नकद!)",
      stripBtn: "गाँव स्पेशल पैकेज →",
      navHome: "होम",
      navExplore: "सभी सेवाएँ व बुकिंग",
      navPackages: "बजट पैकेज",
      navPlanner: "लिस्ट व बजट",
      navInvites: "कार्ड बनाएँ",
      navStories: "असली कार्यक्रम",
      shortlistBtn: "मेरी बुकिंग",
      listBizBtn: "दुकान जोड़ें",
      heroBadge: "बिना लॉगिन • बिना झंझट • गाँव-शहर हर जगह ऑनलाइन बुकिंग",
      heroTitle: "शादी, पूजा, टेंट, हलवाई —<br /><em>अब सब कुछ घर बैठे बुक करें।</em>",
      heroSub: "अपना गाँव या शहर चुनें, रेट देखें और <strong>सिर्फ ₹500–₹1,000 टोकन या कार्यक्रम पर नकद</strong> से टेंट हाउस, हलवाई, पंडित जी, बैंड-बाजा, डीजे, बस और मैरिज हॉल पक्का बुक करें।",
      searchOccLbl: "कार्यक्रम (Function)",
      searchCatLbl: "क्या बुक करना है?",
      searchCityLbl: "आपका ज़िला / शहर",
      searchBtn: "रेट देखें व बुक करें",
      howTitle: "सिर्फ 3 आसान स्टेप में ऑनलाइन बुकिंग",
      howSub: "मोबाइल चलाना आसान है तो बुकिंग भी आसान है — कोई ईमेल या पासवर्ड नहीं चाहिए!",
      step1Title: "1. कार्यक्रम व गाँव चुनें",
      step1Desc: "शादी, गृह प्रवेश, मुंडन, छठी या बर्थडे चुनकर अपने ज़िले की सेवाएँ देखें।",
      step2Title: "2. टेंट, हलवाई, पंडित पसंद करें",
      step2Desc: "सही दाम, फोटो और परिवारों के भरोसेमंद रिव्यू देखकर चीज़ें चुनें।",
      step3Title: "3. ऑनलाइन पक्की रसीद पाएँ",
      step3Desc: "अपना मोबाइल नंबर डालें — UPI टोकन या नकद चुनें और WhatsApp पर पर्ची पाएँ।",
      bookNow: "अभी बुक करें",
      callNow: "कॉल करें",
      viewDetails: "रेट व जानकारी",
      helpBannerText: "ऑनलाइन बुकिंग में कोई दिक्कत हो रही है? हमारी सहायता टीम से सीधे बात करें:"
    },
    en: {
      stripText: "🙏 Village or City — now book <strong>Weddings, Tent House, Halwai, Pandit Ji, Band-Baja &amp; Buses online</strong> (₹500 token or Cash on Event!)",
      stripBtn: "Village Special Combos →",
      navHome: "Home",
      navExplore: "Book Services",
      navPackages: "Combos",
      navPlanner: "Planner",
      navInvites: "E-Invites",
      navStories: "Real Stories",
      shortlistBtn: "My Bookings",
      listBizBtn: "Add Shop",
      heroBadge: "No Login Needed • Easy Booking For Every Village &amp; Town",
      heroTitle: "Tent, Halwai, Pandit, Wedding —<br /><em>Book Everything Online.</em>",
      heroSub: "Choose your village or district, check clear rates, and book Tent House, Halwai, Pandit Ji, Band-Baja, DJ, Buses &amp; Halls with <strong>₹500 token UPI or Cash on Event</strong>.",
      searchOccLbl: "Function Type",
      searchCatLbl: "What To Book?",
      searchCityLbl: "District / City",
      searchBtn: "Check Rates &amp; Book",
      howTitle: "Online Booking in 3 Simple Steps",
      howSub: "Made simple for every family — no complicated email, password, or paperwork!",
      step1Title: "1. Choose Function &amp; Village",
      step1Desc: "Select Wedding, Griha Pravesh, Mundan, Chhathi or Birthday in your district.",
      step2Title: "2. Pick Trusted Services",
      step2Desc: "Compare honest rates for Tent, Halwai, Pandit Ji, Band-Baja, DJ &amp; Buses.",
      step3Title: "3. Get Instant Booking Slip",
      step3Desc: "Enter mobile number, pick UPI token or Cash on Event, and share slip on WhatsApp.",
      bookNow: "Book Online",
      callNow: "Call",
      viewDetails: "Rates &amp; Details",
      helpBannerText: "Need help booking online? Call our family support desk directly:"
    }
  };
})();
