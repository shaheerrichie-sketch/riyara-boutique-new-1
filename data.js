/* Riyara Boutique — catalogue & settings
   ---------------------------------------------------------------
   Edit this file to change products, prices and contact details.

   PHOTOS: img is the path to a photo in the images folder, e.g. img:'images/products/rose-lehenga.jpg'
     u:<id> = a sample photo from the Unsplash CDN (Unsplash licence): replace with your own.
     Best size: about 1000 px wide, JPEG, under 300 KB. Portrait (3:4) works best for products.
   pos (optional) = CSS object-position for the crop, e.g. 'center 20%'.
   tag (optional) = New | Bestseller | Bridal
   from:true shows the price as "from ₹…" (made-to-order pieces).
*/
const SITE = {
  whatsapp: '919847000000',      // international format, no + or spaces  (SAMPLE NUMBER — replace)
  phone: '+91 98470 00000',
  email: 'hello@riyaraboutique.in',
  address: 'Main Road, Vadakara, Kozhikode District, Kerala 673101',
  instagram: 'https://www.instagram.com/',   // your Instagram profile URL
  instagramHandle: '@riyara.boutique',
  stitchingFee: 650,             // added when a dress material is ordered stitched
  newsletterAction: ''           // e.g. a Formspree / Mailchimp form URL; empty = demo mode
};

const CATS = {
  daily:    {name:'Daily Wear',      desc:'Breathable everyday wear in cotton, mulmul and linen. Pre-washed, colour-fast, sizes XS to 3XL.'},
  occasion: {name:'Occasion Wear',   desc:'For engagements, mehendi, haldi and receptions. Zari, mirror and thread work, tailored to you.'},
  bridal:   {name:'Bridal',          desc:'Hand-embroidered bridal couture, made to order with three personal fittings.'},
  sarees:   {name:'Sarees',          desc:'Kerala kasavu, Banarasi and silk sarees, each with a made-to-measure blouse.'},
  material: {name:'Dress Materials', desc:'Unstitched three-piece sets. Take the fabric home, or let our tailors stitch it to your measurements.'},
  jewellery:{name:'Jewellery',       desc:'Kundan, polki, temple and everyday gold-finish jewellery, styled to complete every Riyara look.'}
};

const DAILY_SUBS = {kurtis:'Kurtas & Kurtis', sets:'Kurta Sets', coords:'Co-ord Sets', office:'Workwear'};
const JW_SUBS = {bridal:'Bridal Sets', necklaces:'Necklaces', earrings:'Earrings', bangles:'Bangles'};

/* Occasion tags shown in the Occasion section; each maps to products below via occ:[...] */
const OCCASIONS = ['Engagement', 'Mehendi', 'Haldi', 'Reception', 'Festive'];

const FABRICS = {cotton:'Cotton', mulmul:'Mulmul', rayon:'Rayon', linen:'Linen', handloom:'Kerala handloom', chanderi:'Chanderi silk', georgette:'Georgette', silk:'Pure silk', velvet:'Velvet', net:'Net', organza:'Organza', 'cotton-silk':'Cotton silk', brocade:'Brocade'};

const PIECES = 'Top 2.5 m · Bottom 2.5 m · Dupatta 2.25 m';

const PRODUCTS = [
  // ---- Daily wear
  {id:'d1',  n:'Garden Print Co-ord Set',     cat:'daily', sub:'coords', fab:'cotton',      p:2890, img:'u:1769063382610-6be8acb7552f', tag:'New'},
  {id:'d2',  n:'Ivory Floral Tunic Set',      cat:'daily', sub:'sets',   fab:'mulmul',      p:2490, img:'u:1768478701597-bfcb51cd6cc2', tag:'Bestseller'},
  {id:'d3',  n:'Bloom Print Kurta',           cat:'daily', sub:'kurtis', fab:'cotton',      p:1490, img:'u:1765529374927-052599af9c82'},
  {id:'d4',  n:'Noir Floral Co-ord',          cat:'daily', sub:'coords', fab:'rayon',       p:2650, img:'u:1768651925875-d1523ed07cb6', tag:'New'},
  {id:'d5',  n:'Navy Floral Kurta & Pant',    cat:'daily', sub:'sets',   fab:'cotton',      p:2190, img:'u:1766994063823-ed214f883548'},
  {id:'d6',  n:'Rosewood Bell-sleeve Kurta',  cat:'daily', sub:'kurtis', fab:'rayon',       p:1790, img:'u:1763559046515-1b98e82bc6d4'},
  {id:'d7',  n:'Crimson Thread-work Kurta',   cat:'daily', sub:'kurtis', fab:'cotton',      p:1950, img:'u:1759840278276-fe8d58873dc3', tag:'Bestseller'},
  {id:'d8',  n:'Midnight Printed Kurta Set',  cat:'daily', sub:'sets',   fab:'cotton',      p:2350, img:'u:1708534419572-6e6614a53ca1', pos:'center 30%'},
  {id:'d9',  n:'Slate Shirt Kurta',           cat:'daily', sub:'office', fab:'linen',       p:2450, img:'u:1760287363750-1c888c75578f', tag:'New'},
  {id:'d10', n:'Plum Tunic & Stripe Pant',    cat:'daily', sub:'office', fab:'cotton-silk', p:2750, img:'u:1760287363699-a08d553fb8a9'},
  {id:'d11', n:'Scarlet Straight Kurta',      cat:'daily', sub:'office', fab:'cotton',      p:1690, img:'u:1759840278361-f1adc75529a1'},
  {id:'d12', n:'Maroon Printed Kurta Set',    cat:'daily', sub:'sets',   fab:'mulmul',      p:2290, img:'u:1708534246055-d7b149acb731', pos:'center 30%'},
  {id:'d13', n:'Ruby Embroidered Kurta',      cat:'daily', sub:'kurtis', fab:'cotton',      p:1890, img:'u:1765529374855-7353c3c47fc6'},
  {id:'d14', n:'Amethyst Kurta Set',          cat:'daily', sub:'sets',   fab:'rayon',       p:2190, img:'u:1708534246051-7f47b279e94b', pos:'center 30%'},

  // ---- Occasion / functional wear
  {id:'o1', n:'Champagne Zari Anarkali',      cat:'occasion', fab:'georgette', p:14500, img:'u:1571908599407-cdb918ed83bf', tag:'New', occ:['Engagement','Reception']},
  {id:'o2', n:'Antique Gold Gown',            cat:'occasion', fab:'net',       p:16800, img:'u:1571908599538-7e1e6e92b064', occ:['Reception','Engagement']},
  {id:'o3', n:'Sage Floral Lehenga',          cat:'occasion', fab:'organza',   p:12900, img:'u:1610048869310-d889ff25c374', tag:'New', occ:['Mehendi','Festive']},
  {id:'o4', n:'Wine Velvet Reception Gown',   cat:'occasion', fab:'velvet',    p:18900, img:'u:1756483509254-3cc48a5a15b2', occ:['Reception']},
  {id:'o5', n:'Maroon Mirror-work Lehenga',   cat:'occasion', fab:'silk',      p:21500, img:'u:1756483488645-5973a1a92e33', tag:'Bestseller', occ:['Engagement','Reception']},
  {id:'o6', n:'Haldi Yellow Silk Saree',      cat:'occasion', fab:'silk',      p:9800,  img:'u:1610189337543-1c5d8e64f574', occ:['Haldi','Festive']},
  {id:'o7', n:'Amethyst Silk Saree Duo',      cat:'occasion', fab:'silk',      p:8900,  img:'u:1610189026205-27510cfc52f8', occ:['Festive','Mehendi']},
  {id:'o8', n:'Dusk Organza Saree',           cat:'occasion', fab:'organza',   p:7450,  img:'u:1739429942851-9083ee185d3d', tag:'New', occ:['Mehendi','Festive']},

  // ---- Sarees
  {id:'s1', n:'Ivory Kasavu Saree',           cat:'sarees', fab:'handloom', p:5990,  img:'u:1678705730064-a7ecbab4b3fb', tag:'Bestseller'},
  {id:'s2', n:'Emerald Border Silk Saree',    cat:'sarees', fab:'silk',     p:8450,  img:'u:1770838447151-05a876cdee3d', tag:'New'},
  {id:'s3', n:'Royal Blue Kanjeevaram',       cat:'sarees', fab:'silk',     p:12400, img:'u:1610189012906-4c0aa9b9781e'},
  {id:'s4', n:'Saffron Tissue Saree',         cat:'sarees', fab:'organza',  p:6250,  img:'u:1663560455456-7c2fb0c8cfca'},
  {id:'s5', n:'Rust Banarasi Saree',          cat:'sarees', fab:'silk',     p:9800,  img:'u:1610030469983-98e550d6193c'},
  {id:'s6', n:'Festive Patola Saree',         cat:'sarees', fab:'silk',     p:11200, img:'u:1628477116196-48afe0d209e0'},

  // ---- Bridal (made to order)
  {id:'b1',  n:'Sindoor Zardozi Lehenga',     cat:'bridal', fab:'silk',    p:89000,  from:true, img:'u:1610173827043-9db50e0d8ef9', tag:'Bridal'},
  {id:'b2',  n:'Maroon & Ivory Bridal Lehenga',cat:'bridal', fab:'velvet', p:125000, from:true, img:'u:1740674570259-a47d713a2976', tag:'Bridal'},
  {id:'b3',  n:'Blush Gold Bridal Lehenga',   cat:'bridal', fab:'net',     p:98000,  from:true, img:'u:1721324807083-e9ddaa99310e', tag:'New'},
  {id:'b4',  n:'Rani Red Heirloom Lehenga',   cat:'bridal', fab:'silk',    p:115000, from:true, img:'u:1610047614256-023d7c028d0b', tag:'Bridal'},
  {id:'b5',  n:'Crimson Velvet Lehenga',      cat:'bridal', fab:'velvet',  p:135000, from:true, img:'u:1677691257363-eebd2abeafec'},
  {id:'b6',  n:'Vermilion Bridal Saree',      cat:'bridal', fab:'silk',    p:68000,  from:true, img:'u:1570212773364-e30cd076539e'},
  {id:'b7',  n:'Rose Ivory Bridal Lehenga',   cat:'bridal', fab:'net',     p:105000, from:true, img:'u:1610047520958-b42ebcd2f6cb'},
  {id:'b8',  n:'Heirloom Kanjeevaram Bridal', cat:'bridal', fab:'silk',    p:72000,  from:true, img:'u:1610047614301-13c63f00c032'},
  {id:'b9',  n:'Palace Red Lehenga',          cat:'bridal', fab:'silk',    p:145000, from:true, img:'u:1654764746225-e63f5e90facd'},
  {id:'b10', n:'Ruby Net Lehenga',            cat:'bridal', fab:'net',     p:92000,  from:true, img:'u:1677691257005-9d69ab23f485'},

  // ---- Dress materials (unstitched)
  {id:'m1', n:'Block-print Cotton Set',       cat:'material', fab:'cotton',   p:1290, img:'u:1779470703519-05af825e87cd', tag:'Bestseller'},
  {id:'m2', n:'Vintage Floral Silk Set',      cat:'material', fab:'chanderi', p:2490, img:'u:1792740805960-84d71e9f42cc', tag:'New'},
  {id:'m3', n:'Lemon Chikankari Georgette',   cat:'material', fab:'georgette',p:2790, img:'u:1717585679395-bbe39b5fb6bc'},
  {id:'m4', n:'Ruby Brocade Silk Set',        cat:'material', fab:'brocade',  p:3450, img:'u:1616756141603-6d37d5cde2a2'},
  {id:'m5', n:'Kasavu Silk Material',         cat:'material', fab:'silk',     p:3650, img:'u:1616756351484-798f37bdffa0'},
  {id:'m6', n:'Market Edit Handloom Set',     cat:'material', fab:'handloom', p:1590, img:'u:1762764214015-d5c22646465b'},

  // ---- Jewellery   (mat = metal / finish, shown in quick view)
  {id:'j1',  n:'Emerald Kundan Bridal Set',    cat:'jewellery', sub:'bridal',    mat:'Kundan, emerald drops, 22k gold finish', p:18500, img:'u:1722410180687-b05b50922362', tag:'Bridal'},
  {id:'j2',  n:'Ruby Kundan Necklace Set',     cat:'jewellery', sub:'bridal',    mat:'Kundan and ruby stones, antique gold finish', p:14900, img:'u:1600862754152-80a263dd564f', tag:'Bestseller'},
  {id:'j3',  n:'Pearl & Gold Bridal Necklace', cat:'jewellery', sub:'bridal',    mat:'Freshwater pearls, CZ, gold finish', p:16800, img:'u:1721103418312-b0057a8c31c2', tag:'New'},
  {id:'j4',  n:'Antique Choker & Jhumka Set',  cat:'jewellery', sub:'bridal',    mat:'Polki and pearl, antique gold finish', p:12400, img:'u:1722410180681-9f5a22d7ebb6'},
  {id:'j5',  n:'Antique Temple Necklace',      cat:'jewellery', sub:'necklaces', mat:'Temple work, matte gold finish', p:8900,  img:'u:1601121141461-9d6647bca1ed', tag:'Bestseller'},
  {id:'j6',  n:'Mango Mala Long Haram',        cat:'jewellery', sub:'necklaces', mat:'Kerala-style haram, gold finish', p:9600,  img:'u:1601121141461-920cb1993441'},
  {id:'j7',  n:'Polki Pendant Set',            cat:'jewellery', sub:'necklaces', mat:'Polki, green onyx, gold finish', p:7450,  img:'u:1722410180670-b6d5a2e704fa', tag:'New'},
  {id:'j8',  n:'Oxidised Turquoise Choker',    cat:'jewellery', sub:'necklaces', mat:'Oxidised silver, turquoise, pearl', p:3450,  img:'u:1767971958465-16d986fad8df'},
  {id:'j9',  n:'Antique Peacock Jhumkas',      cat:'jewellery', sub:'earrings',  mat:'Antique gold finish, ruby accents', p:2890,  img:'u:1651160670627-2896ddf7822f'},
  {id:'j10', n:'Ruby Teardrop Earrings',       cat:'jewellery', sub:'earrings',  mat:'Ruby and CZ, gold finish', p:3250,  img:'u:1671642883395-0ab89c3ac890', tag:'New'},
  {id:'j11', n:'Two-tone Jhumkas',             cat:'jewellery', sub:'earrings',  mat:'Silver and gold finish', p:2450,  img:'u:1714733831162-0a6e849141be'},
  {id:'j12', n:'Gold Chandbali Jhumkas',       cat:'jewellery', sub:'earrings',  mat:'Pearl drops, gold finish', p:2990,  img:'u:1648291531524-97afa1c2ac30', tag:'Bestseller'},
  {id:'j13', n:'Everyday Sculpted Hoops',      cat:'jewellery', sub:'earrings',  mat:'18k gold-plated sterling silver', p:1890,  img:'u:1727990865600-91f8cb8b0168'},
  {id:'j14', n:'Bridal Chooda Bangles',        cat:'jewellery', sub:'bangles',   mat:'Red lac and gold finish, set of 12', p:4250,  img:'u:1612945578381-6481cdd73b0a', tag:'Bridal'},
  {id:'j15', n:'Ruby Kundan Bangles',          cat:'jewellery', sub:'bangles',   mat:'Kundan and ruby, set of 4', p:5650,  img:'u:1617191880362-aac615de3c26'},
  {id:'j16', n:'Twisted Gold Bangles',         cat:'jewellery', sub:'bangles',   mat:'Gold finish, set of 6', p:2650,  img:'u:1611107683227-e9060eccd846'},
  {id:'j17', n:'Stone-set Kada Pair',          cat:'jewellery', sub:'bangles',   mat:'CZ stones, two-tone finish', p:3890,  img:'u:1679156271456-d6068c543ee7', tag:'New'},
  {id:'j18', n:'Teal Glass Bangle Stack',      cat:'jewellery', sub:'bangles',   mat:'Glass and metal, set of 24', p:1290,  img:'u:1723144290967-b9a692207d04'}
];

/* Jewellery gallery: styled looks shown alongside the jewellery products.
   s = which gallery filter it belongs to (bridal | necklaces | earrings | bangles | styled) */
const JW_LOOKS = [
  {img:'u:1600685890506-593fdf55949b', cap:'The bride in polki and kundan',       s:'bridal'},
  {img:'u:1594140700783-f9e70c7abc25', cap:'Layered haram with a red silk saree',  s:'bridal'},
  {img:'u:1679006831648-7c9ea12e5807', cap:'Temple gold on jade silk',            s:'necklaces'},
  {img:'u:1756483560049-e7b2208f99a0', cap:'Statement choker and maang tikka',    s:'styled'},
  {img:'u:1795504471634-bfa66e46a63d', cap:'Festive gold, styled with pink silk', s:'styled'},
  {img:'u:1779475546066-742c9a580de1', cap:'Jhumkas for the wedding morning',     s:'earrings'},
  {img:'u:1787831398033-d70495c1e8a4', cap:'Nath, jhumka and passa',              s:'bridal'},
  {img:'u:1763578590148-fbac0711f3b2', cap:'Earrings and bangles, stacked',       s:'bangles'},
  {img:'u:1778148046574-c1509f5a40d4', cap:'Oversized jhumkas with a cotton saree', s:'earrings'},
  {img:'u:1641699862936-be9f49b1c38d', cap:'Gold and amethyst for a reception',   s:'styled'},
  {img:'u:1686865604150-43f95d61416c', cap:'Henna, rings and bridal bangles',     s:'bangles'},
  {img:'u:1688382654723-a7366006519b', cap:'Everyday gold with sage silk',        s:'styled'}
];

/* Instagram grid (sample photos) */
const IG = ['u:1610047614301-13c63f00c032', 'u:1756483560049-e7b2208f99a0', 'u:1765529374927-052599af9c82', 'u:1722410180687-b05b50922362', 'u:1770838447151-05a876cdee3d', 'u:1779475546066-742c9a580de1'];
