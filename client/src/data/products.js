// Product catalogue for Affan Food & Beverage.
// Ingredients and directions are taken from the printed pack artwork.
// PRICES ARE SAMPLE VALUES — replace them with the client's real prices.

export const COMPANY = {
  name: 'Affan Food & Beverage',
  nameBn: 'আফফান ফুড এন্ড বেভারেজ',
  address: 'Tengra, Sreepur, Gazipur, Bangladesh',
  addressBn: 'টেংরা, শ্রীপুর, গাজীপুর',
  phone: '[Phone number]',
  whatsapp: '[WhatsApp number]',
  email: '[Email address]',
  hours: '[Office hours]',
  merchantNumber: '[01XXXXXXXXX]',
};

/* Demo About-us details. Replace with the client's real information. */
export const ABOUT = {
  facts: [
    ['Established', '2018'],
    ['Location', 'Tengra, Sreepur, Gazipur'],
    ['Business', 'Manufacturer & marketer'],
    ['Products', 'Tea, coffee & fruit-drink premix'],
    ['Licence', 'BSTI approved (demo)'],
    ['Team', '40+ people'],
  ],
};
/* Demo certificate details. Replace numbers, issuers and add `file` (image of the certificate) with the real documents. */
export const CERTS = [
  { group: 'Government licences', items: [
    { id: 'trade', title: 'Trade Licence', issuer: 'Sreepur Upazila / Union Parishad', logo: '/img/bd-govt.png', file: '' },
    { id: 'tin', title: 'Company TIN', issuer: 'NBR Bangladesh', logo: '/img/bd-govt.png', file: '' },
    { id: 'bin', title: 'VAT (BIN)', issuer: 'NBR Bangladesh', logo: '/img/bd-govt.png', file: '' },
  ] },
  { group: 'Quality certifications', items: [
    { id: 'bsti', title: 'BSTI Certification', issuer: 'Ministry of Industries, BD', logo: '/img/bsti.png', file: '' },
  ] },
];
export const JOURNEY = [
  ['2018', 'Founded', 'Affan Food & Beverage starts packing milk tea in Tengra, Sreepur.'],
  ['2020', 'Kara & Tension', 'Kara Milk Tea and Tension Kulfi Tea reach local shops and tong stalls.'],
  ['2022', 'Coffee & fruit drinks', 'Fu Coffee 3 in 1, C Orange and C Mango join the range.'],
  ['2024', '1 kg packs', 'Kara and Fu in 1 kg packs for shops, offices and dealers.'],
];
export const FOUNDER = {
  name: 'Md. Affan Rahman',
  role: 'Founder & Managing Director',
  initials: 'AR',
  photo: 'https://images.unsplash.com/photo-1723990720514-65968a7d517b?ixlib=rb-4.1.0&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=800',
  quote: 'We started with one idea: a good cup of tea should not need a kettle, a strainer or half an hour. Every sachet we pack is a promise that the taste will be the same on the first cup and the thousandth.',
};

export const DELIVERY = {
  in: { label: 'Inside Dhaka', fee: 60, eta: '1–2 days' },
  out: { label: 'Outside Dhaka', fee: 120, eta: '2–4 days' },
};
export const FREE_DELIVERY_AT = 500;

export const PAYMENTS = {
  cod: { label: 'Cash on delivery', sub: 'Pay when it arrives', mark: '৳', color: '#141A15' },
  bkash: { label: 'bKash', sub: 'Send money first', mark: 'b', color: '#D12053' },
  nagad: { label: 'Nagad', sub: 'Send money first', mark: 'N', color: '#E8541E' },
};

export const PRODUCTS = [
  {
    id: 'tension', brand: 'Tension', bnBrand: 'টেনশন', name: 'Tension Kulfi Tea', bn: 'টেনশন কুলফি টি প্রিমিক্স',
    cat: 'tea', word: 'TENSION', collection: 'Kulfi tea collection', type: 'Kulfi-flavoured milk tea premix',
    bg: '#FBF3EE', deep: '#1E5B2A', accent: '#2E8B3A', img: 'tension', decor: 'tea', scene: '/img/scene-tension-2.webp', scenePacks: true, sceneRatio: '864/1152',
    desc: 'The taste of kulfi in a hot cup of tea. Rich, creamy and refreshing, with a hint of cardamom.',
    about: 'Tension brings the taste of kulfi into a cup of milk tea. Full-cream milk powder gives it body, instant tea gives it strength and cardamom gives it the classic kulfi aroma. Every sachet makes one cup with just water.',
    chips: ['Full-cream milk', 'Instant tea', 'Cardamom'],
    ing: 'Sugar, full-cream milk powder, skimmed milk powder, non-dairy creamer, instant tea powder, cardamom extract powder.',
    bnIng: 'চিনি, ফুল ক্রিম মিল্ক পাউডার, স্কিম মিল্ক পাউডার, নন ডেইরি ক্রিমার, ইন্সট্যান্ট টি পাউডার এবং এলাচ এক্সট্র্যাক্ট পাউডার।',
    bnHow: 'টেনশন কুলফি টি প্রিমিক্স একটি কাপে ঢালুন, ১২ গ্রামের সাথে ৮০ মিলি পানি, ১৪ গ্রামের সাথে ৯০ মিলি পানি এবং ২০ গ্রামের সাথে ১৫০ মিলি পানি যোগ করে ভালোভাবে নাড়ুন এবং পান করুন।',
    sizes: [{ g: 12, ml: 80, price: 10 }, { g: 14, ml: 90, price: 12 }, { g: 20, ml: 150, price: 15 }],
  },
  {
    id: 'kara', brand: 'KARA', bnBrand: 'কড়া', name: 'Kara Milk Tea', bn: 'কড়া মিল্ক টি প্রিমিক্স',
    cat: 'tea', word: 'KARA', collection: 'Milk tea collection', type: 'Milk tea premix',
    bg: '#ECEAE4', deep: '#2B2F33', accent: '#6B6F73', img: 'kara', decor: 'milk', scene: '/img/scene-kara.webp', scenePacks: true, sceneRatio: '864/1152',
    desc: 'Strong, milky, tong-stall style tea. The cup that starts every Bangladeshi morning.',
    about: 'Kara is everyday milk tea, made strong and creamy the way it is served at the tong stall. It comes in single-cup sachets for home and office, and in a 1 kg pack for shops and tea stalls.',
    chips: ['Skimmed milk', 'Instant tea', 'Creamy'],
    ing: 'Sugar, non-dairy creamer, skimmed milk powder, instant tea powder.',
    bnIng: 'চিনি, নন ডেইরি ক্রিমার, স্কিমড মিল্ক পাউডার, ইন্সট্যান্ট টি।',
    bnHow: 'কড়া মিল্ক টি প্রিমিক্স একটি কাপে ঢালুন, ১২ গ্রামের সাথে ৮০ মিলি পানি, ১৪ গ্রামের সাথে ৯০ মিলি পানি এবং ২০ গ্রামের সাথে ১৫০ মিলি পানি যোগ করে ভালোভাবে নাড়ুন এবং পান করুন।',
    sizes: [{ g: 12, ml: 80, price: 10 }, { g: 14, ml: 90, price: 12 }, { g: 20, ml: 150, price: 15 }, { g: 1000, price: 650, bulk: true }],
  },
  {
    id: 'fu', brand: 'FU', bnBrand: 'ফু', name: 'Fu Coffee 3 in 1', bn: 'ফু কফি প্রিমিক্স',
    cat: 'coffee', word: 'COFFEE', collection: 'Coffee collection', type: '3-in-1 coffee premix',
    bg: '#F3D9D3', deep: '#8E1520', accent: '#C3242F', img: 'fu', scene: '/img/scene-fu.webp', scenePacks: true, sceneRatio: '864/1152', decor: 'coffee',
    desc: 'Coffee, creamer and sugar, perfectly balanced. “Three in one”, ready in seconds.',
    about: 'Fu is a 3-in-1 coffee: instant coffee, creamer and sugar mixed in the right balance, so every cup tastes the same. As the pack says, একের ভিতরে তিন. Available in sachets and a 1 kg pack.',
    chips: ['Instant coffee', 'Creamer', '3 in 1'],
    ing: 'Sugar, non-dairy creamer, instant coffee.',
    bnIng: 'চিনি, নন-ডেইরি ক্রিমার ও ইন্সট্যান্ট কফি।',
    bnHow: 'ফু কফি ৩ ইন ১ একটি কাপে ঢালুন, ১২ গ্রামের সাথে ৮০ মিলি পানি, ১৪ গ্রামের সাথে ৯০ মিলি পানি এবং ২০ গ্রামের সাথে ১৫০ মিলি পানি যোগ করে ভালোভাবে নাড়ুন এবং পান করুন।',
    sizes: [{ g: 12, ml: 80, price: 12 }, { g: 14, ml: 90, price: 14 }, { g: 20, ml: 150, price: 18 }, { g: 1000, price: 850, bulk: true }],
  },
  {
    id: 'c-orange', brand: 'C', bnBrand: 'সি', name: 'C Orange Drink', bn: 'সি প্রিমিক্স পাউডার · অরেঞ্জ',
    cat: 'drink', word: 'ORANGE', collection: 'Flavoured drinks', type: 'Orange-flavoured drink powder',
    bg: '#FFE2BF', deep: '#A44A00', accent: '#F28C1C', img: 'c-orange', scene: '/img/scene-c-orange.webp', scenePacks: true, sceneRatio: '864/1152', decor: 'orange',
    desc: 'A bright orange drink with chia seeds and isabgol. Stir into warm water and refresh.',
    about: 'C Orange is a fruit drink powder with chia seeds and isabgol (psyllium husk), plus ascorbic acid (vitamin C). One 10 g sachet makes a 200 ml cup with hot water.',
    chips: ['Chia seeds', 'Isabgol', 'Vitamin C'],
    ing: 'Sugar, citric acid, ascorbic acid, non-dairy creamer, sodium citrate, silicon dioxide, isabgol, chia seeds, permitted orange-red colour, permitted clouding agent, permitted orange flavour and permitted stabiliser.',
    bnIng: 'চিনি, সাইট্রিক এসিড, এসকরবিক এসিড, নন ডেইরি ক্রিমার, সোডিয়াম সাইট্রেট, সিলিকন ডাই অক্সাইড, ইসবগুল, চিয়া সীড, অনুমোদিত অরেঞ্জ রেড কালার, অনুমোদিত ক্লাউডি এজেন্ট, অনুমোদিত অরেঞ্জ ফ্লেভার এবং অনুমোদিত স্ট্যাবিলাইজার।',
    bnHow: 'সি টি প্রিমিক্স পাউডার অরেঞ্জ ফ্লেভার একটি কাপে ঢালুন, ২০০ মিলি গরম পানির সাথে মিশিয়ে ভালভাবে নাড়ুন এবং পান করুন।',
    sizes: [{ g: 10, ml: 200, price: 10, hot: true }],
  },
  {
    id: 'c-mango', brand: 'C', bnBrand: 'সি', name: 'C Mango Drink', bn: 'সি প্রিমিক্স পাউডার · ম্যাঙ্গো',
    cat: 'drink', word: 'MANGO', collection: 'Flavoured drinks', type: 'Mango-flavoured drink powder',
    bg: '#FFEDB0', deep: '#7A5000', accent: '#F2B705', img: 'c-mango', scene: '/img/scene-c-mango.webp', scenePacks: true, sceneRatio: '864/1152', decor: 'mango',
    desc: 'Sweet mango flavour with chia seeds and isabgol, ready in one stir.',
    about: 'C Mango is a sweet mango drink powder with chia seeds and isabgol (psyllium husk), plus ascorbic acid (vitamin C). One 10 g sachet makes a 200 ml cup with hot water.',
    chips: ['Chia seeds', 'Isabgol', 'Vitamin C'],
    ing: 'Sugar, citric acid, ascorbic acid, non-dairy creamer, sodium citrate, silicon dioxide, isabgol, chia seeds, permitted orange-red colour, permitted clouding agent, permitted mango flavour and permitted stabiliser.',
    bnIng: 'চিনি, সাইট্রিক এসিড, এসকরবিক এসিড, নন ডেইরি ক্রিমার, সোডিয়াম সাইট্রেট, সিলিকন ডাই অক্সাইড, ইসবগুল, চিয়া সীড, অনুমোদিত অরেঞ্জ রেড কালার, অনুমোদিত ক্লাউডি এজেন্ট, অনুমোদিত ম্যাঙ্গো ফ্লেভার এবং অনুমোদিত স্ট্যাবিলাইজার।',
    bnHow: 'সি টি প্রিমিক্স পাউডার ম্যাঙ্গো ফ্লেভার একটি কাপে ঢালুন, ২০০ মিলি গরম পানির সাথে মিশিয়ে ভালভাবে নাড়ুন এবং পান করুন।',
    sizes: [{ g: 10, ml: 200, price: 10, hot: true }],
  },
];

export const byId = (id) => PRODUCTS.find((p) => p.id === id);
export const isMulti = (p) => p.sizes.filter((s) => !s.bulk).length > 1;
export const imgFor = (p, s) =>
  '/img/' + (s && s.bulk ? `${p.img}-1kg` : isMulti(p) ? `${p.img}-${s ? s.g : 20}` : p.img) + '.webp';
export const sizeLabel = (s) => (s.bulk ? '1 kg pack' : `${s.g} g sachet`);
export const tk = (n) => '৳' + Number(n).toLocaleString('en-IN');

/* How the packs are sold.
   Sachets leave the factory by the carton: one carton holds CARTON sachets and is
   bought whole. Only the 1 kg bags are sold one at a time. The sachet price on a
   pack (s.price) stays the printed MRP; the carton price is what the buyer pays. */
export const CARTON = 60;
export const isCarton = (s) => !s.bulk;
export const unitPrice = (s) => (s.bulk ? s.price : s.price * CARTON);
export const unitLabel = (s) => (s.bulk ? '1 kg pack' : `Carton of ${CARTON}`);
export const unitNoun = (s) => (s.bulk ? 'pack' : 'carton');
export const unitNote = (s) => (s.bulk ? `${s.g / 1000} kg bag` : `${CARTON} × ${s.g} g · ${tk(s.price)} each`);
export const unitOf = (s, n) => `${n} ${unitNoun(s)}${n === 1 ? '' : 's'}`;

// The photographed pack shot, used on cards and tiles.
export const cardImg = (p, s) => (s && s.bulk ? `/img/${p.img}-1kg.webp` : p.scene || imgFor(p, s));

export const SKUS = PRODUCTS.flatMap((p) => p.sizes.map((s) => ({ p, s, key: `${p.id}-${s.g}` })));
export const skuOf = (key) => SKUS.find((x) => x.key === key);

// Every word of the query has to appear in the pack's English or Bangla details.
export const findSkus = (q) => {
  const words = q.toLowerCase().trim().split(/\s+/);
  return SKUS.filter(({ p, s }) => {
    const text = `${p.name} ${p.brand} ${p.bn} ${p.type} ${p.cat} ${sizeLabel(s)}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
};

export const CATEGORY_LABEL = { tea: 'Tea', coffee: 'Coffee', drink: 'Flavoured drink' };


/* SAMPLE reviews. These are written for the layout, not by real customers.
   Replace every one of them with real feedback before the site is advertised. */
export const REVIEWS_ARE_SAMPLES = true;
export const REVIEWS = [
  { id: 'r1', name: 'Mahmudul Hasan', place: 'Tea stall owner, Sreepur', stars: 5, text: 'I keep a carton of Kara behind the counter. One sachet, hot water, done — no kettle, no straining. Customers say the taste is the same every single cup.' },
  { id: 'r2', name: 'Nusrat Jahan', place: 'Mirpur, Dhaka', stars: 5, text: 'Tension tastes like kulfi in a tea cup. My husband used to skip breakfast tea because it took too long. Now he makes it himself in half a minute.' },
  { id: 'r3', name: 'Rakibul Islam', place: 'Grocery shop, Gazipur', stars: 4, text: 'The cartons move fast, especially the 14 g. Margin is fair and the packs do not tear in the box. Delivery to my shop came in two days.' },
  { id: 'r4', name: 'Sadia Afrin', place: 'Chattogram', stars: 5, text: 'I bought C Orange for my daughter thinking she would not like it. She finished the carton in three weeks. The chia seeds settle nicely at the bottom.' },
  { id: 'r5', name: 'Tanvir Ahmed', place: 'Office manager, Uttara', stars: 5, text: 'We used to buy instant coffee jars for the office. Fu 3 in 1 is cheaper per cup and nobody argues about sugar any more.' },
  { id: 'r6', name: 'Shahana Begum', place: 'Narsingdi', stars: 4, text: 'The 1 kg Kara bag lasts our family almost two months. I wish the scoop came inside the bag, but the tea itself is strong and milky.' },
];

/* The story blocks on the home page. */
export const STORY = {
  eyebrow: 'Made in Gazipur',
  title: 'It started with one complaint: tea takes too long.',
  body: [
    'In 2018, in a rented room in Tengra, Sreepur, a small team started blending milk tea powder by hand. The idea was simple — a tea stall should not lose a customer because the kettle is still on the stove.',
    'Eight years later the same blends leave that road in sealed sachets. Kara for the morning cup, Tension for the ones who want kulfi in their tea, Fu for the office desk, and C for the afternoon when tea feels too heavy.',
  ],
  stats: [['2018', 'Year we started'], ['5', 'Premix blends'], ['30s', 'From sachet to cup'], ['1 kg', 'Bags for shops']],
  photo: '/img/factory.webp',
  moment: {
    photo: '/img/couple.webp',
    eyebrow: 'One carton, many cups',
    title: 'The same cup at home, at the shop and at the desk.',
    body: 'A carton of sixty sachets sits in the kitchen drawer, under the counter of a tong stall, or in an office pantry. Whoever tears it open gets the same measured blend — the first cup and the sixtieth taste alike.',
    cta: ['See the cartons', '/products'],
  },
};
