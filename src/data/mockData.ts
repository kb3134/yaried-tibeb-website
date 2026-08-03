import { Product, Weaver, Order, BespokeRequest, CurrencyRate, BrandingImages, ContactMessage, StudioCategory, StudioImage } from '../types';

export const CURRENCY_RATES: Record<string, CurrencyRate> = {
  ETB: { code: 'ETB', symbol: 'ETB ', rateToUSD: 1 },
};

// Relative paths to our generated high-res luxury Ethiopian fashion hero images
export const HERO_IMAGE_PRIMARY = '/src/assets/images/ethiopian_luxury_hero_1785390172994.jpg';
export const HERO_IMAGE_CAMPAIGN = '/src/assets/images/ethiopian_couture_campaign_1785390186014.jpg';
export const HABESHA_KEMIS_IMAGE = '/src/assets/images/ethiopian_habesha_kemis_1785527313511.jpg';
export const MENS_ATTIRE_IMAGE = '/src/assets/images/ethiopian_mens_attire_1785527326767.jpg';
export const BRIDAL_COUTURE_IMAGE = '/src/assets/images/ethiopian_bridal_couture_1785527342813.jpg';
export const OROMO_DRESS_IMAGE = '/src/assets/images/ethiopian_oromo_dress_1785527355539.jpg';

export const DEFAULT_BRANDING_IMAGES: BrandingImages = {
  logoUrl: '',
  heroBannerUrl: HERO_IMAGE_PRIMARY,
  heroSecondaryUrl: HERO_IMAGE_CAMPAIGN,
  heroTertiaryUrl: HABESHA_KEMIS_IMAGE,
  aboutUsUrl: HABESHA_KEMIS_IMAGE,
  craftsmanshipUrl: MENS_ATTIRE_IMAGE,
  promotionalBannerUrl: BRIDAL_COUTURE_IMAGE,
  lookbookUrls: [
    HERO_IMAGE_PRIMARY,
    HERO_IMAGE_CAMPAIGN,
    HABESHA_KEMIS_IMAGE,
    BRIDAL_COUTURE_IMAGE
  ],
  socialLinks: {
    facebook: 'https://www.facebook.com/share/1FvXdXCEnC/',
    instagram: 'https://www.instagram.com/yared_tibeb?igsh=MW5hNXI5NXQyd3Q4NA==',
    tiktok: 'https://www.tiktok.com/@yared_tibeb_',
    telegram: 'https://t.me/+251923095380'
  }
};

export const MOCK_WEAVERS: Weaver[] = [
  {
    id: 'w-1',
    name: 'Ato Kassahun Tadesse',
    amharicTitle: 'የሸማ ጥበብ መምህር ካሳሁን',
    region: 'Shiro Meda, Addis Ababa',
    experienceYears: 32,
    specialty: 'Royal Gold Leaf Tibeb & Axum Geometric Weaving',
    activeLooms: 3,
    rating: 4.98,
    photoUrl: MENS_ATTIRE_IMAGE,
    bio: 'Third-generation master weaver from Chencha, Gamo highlands. Renowned for crafting bespoke royal Kemis for diplomatic banquets and state events.'
  },
  {
    id: 'w-2',
    name: 'Woyzero Genet Tesfaye',
    amharicTitle: 'እመቤት ገነት ተስፋዬ',
    region: 'Gondar Heritage Atelier',
    experienceYears: 24,
    specialty: 'Silk-Thread Embroidery & Empress Zewditu Motif',
    activeLooms: 2,
    rating: 4.95,
    photoUrl: HABESHA_KEMIS_IMAGE,
    bio: 'Specializes in double-sided hand spinning fine Ethiopian cotton with pure silk accents for luxury wedding attire.'
  },
  {
    id: 'w-3',
    name: 'Ato Yonas Assefa',
    amharicTitle: 'ዮናስ አሰፋ - የወንዶች ኩቱር',
    region: 'Dorze Highland Weavers Guild',
    experienceYears: 19,
    specialty: 'Heavy Shemma Draped Kuta & Ceremonial Men Suits',
    activeLooms: 4,
    rating: 4.92,
    photoUrl: HERO_IMAGE_CAMPAIGN,
    bio: 'Pioneer of contemporary Ethiopian menswear, blending traditional Dorze loom textures with sharp Parisian tailoring.'
  }
];

export const MOCK_PRODUCTS: Product[] = [];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-2026-8812',
    customerName: 'Saba Hailu',
    email: 'saba.hailu@luxuryboutique.com',
    phone: '+251 91 123 4567',
    address: 'Bole Atlas, Villa 45',
    city: 'Addis Ababa',
    country: 'Ethiopia',
    items: [],
    totalUSD: 1450,
    currency: 'ETB',
    totalInCurrency: 1450,
    paymentMethod: 'Credit Card',
    status: 'In Loom Weaving',
    createdAt: '2026-07-28',
    trackingNumber: 'DHL-ETH-992184'
  },
  {
    id: 'ORD-2026-8813',
    customerName: 'Marcus Sterling',
    email: 'marcus.sterling@fashionweekly.co.uk',
    phone: '+44 7700 900077',
    address: '14 Mayfair Square',
    city: 'London',
    country: 'United Kingdom',
    items: [],
    totalUSD: 2120,
    currency: 'ETB',
    totalInCurrency: 2120,
    paymentMethod: 'Credit Card',
    status: 'Quality Control',
    createdAt: '2026-07-26',
    trackingNumber: 'DHL-UK-441092'
  }
];

export const MOCK_BESPOKE_REQUESTS: BespokeRequest[] = [
  {
    id: 'BSP-2026-004',
    customerName: 'Helina Kebede',
    email: 'helina.k@gmail.com',
    phone: '+1 202 555 0199',
    garmentType: 'Empress Taytu Bridal Couture Gown',
    fabricGrade: 'Superfine Hand-spun Cotton',
    tibebPatternColor: '24k Axum Gold with Deep Crimson Leaf',
    measurements: {
      bustChest: '36 in',
      waist: '28 in',
      hips: '39 in',
      shoulderToFloor: '58 in',
      sleeveLength: '24 in'
    },
    eventDate: '2026-09-15',
    specialNotes: 'Wedding ceremony at Holy Trinity Cathedral, Addis Ababa. Requesting extra long Netela drape.',
    status: 'Artisan Assigned',
    createdAt: '2026-07-27',
    estimatedCompletion: '2026-08-20',
    assignedWeaverId: 'w-1'
  },
  {
    id: 'BSP-2026-005',
    customerName: 'Dr. Tedros Berhanu',
    email: 'tedros.b@ethiopianembassy.org',
    phone: '+251 91 888 7766',
    garmentType: 'Menelik Royal Embroidered Kuta & Suit',
    fabricGrade: 'Heavy Gold Thread Shemma',
    tibebPatternColor: 'Imperial Gold & Onyx Black',
    measurements: {
      bustChest: '44 in',
      waist: '36 in',
      hips: '42 in',
      shoulderToFloor: '61 in',
      sleeveLength: '26 in'
    },
    eventDate: '2026-08-30',
    specialNotes: 'State Banquet at National Palace.',
    status: 'In Loom Weaving',
    createdAt: '2026-07-25',
    estimatedCompletion: '2026-08-15',
    assignedWeaverId: 'w-3'
  }
];

export const LOOKBOOK_HOTSPOTS = [
  {
    id: 'lb-1',
    title: 'Imperial Gala 2026 Collection',
    tagline: 'Hand-loomed in Shiro Meda, worn worldwide.',
    imageUrl: HERO_IMAGE_PRIMARY,
    products: []
  },
  {
    id: 'lb-2',
    title: 'The Modern Menswear Atelier',
    tagline: 'Precision tailoring with 3,000 years of Ethiopian heritage.',
    imageUrl: HERO_IMAGE_CAMPAIGN,
    products: []
  }
];

export const MOCK_CONTACT_MESSAGES: ContactMessage[] = [
  {
    id: 'msg-101',
    fullName: 'Solomon Tekle',
    subject: 'Bespoke Wedding Kemis Inquiry for November Ceremony',
    email: 'solomon.t@gmail.com',
    phone: '+251 91 123 4567',
    message: 'Greetings! I would like to inquire about ordering 4 matching bespoke traditional Habesha dresses for an upcoming wedding in Addis Ababa. Do you support international DHL delivery or studio fitting?',
    createdAt: '2026-07-30T10:15:00Z',
    read: false
  },
  {
    id: 'msg-102',
    fullName: 'Hannah Birhanu',
    subject: 'Custom Axumite Gold Thread Male Suit Sizing',
    email: 'hannah.birhanu@yahoo.com',
    phone: '+1 202 555 0192',
    message: 'Hello Yared Tibeb team, I am based in Washington DC and would like to order the Axumite Emperor Suit for my husband. How do we submit accurate shoulder and arm length measurements online?',
    createdAt: '2026-07-29T14:40:00Z',
    read: true
  },
  {
    id: 'msg-103',
    fullName: 'Dr. Meron Assefa',
    subject: 'Cultural Exhibition & Diplomatic Gala Partnership',
    email: 'meron.a@addis-art.org',
    phone: '+251 92 888 7766',
    message: 'We are organizing an Ethiopian Heritage & Textile Couture Gala at the Sheraton Addis next month. We would love to discuss featuring Yared Tibeb loom craftsmanship in our runway showcase.',
    createdAt: '2026-07-28T09:20:00Z',
    read: false
  }
];

export const DEFAULT_STUDIO_CATEGORIES: StudioCategory[] = [
  { id: 'sc-wedding', name: 'Wedding', slug: 'wedding', description: 'Royal Habesha bridal and groom wedding attire' },
  { id: 'sc-mens', name: "Men's", slug: 'mens', description: 'Bespoke Men’s Kuta, suits, and ceremonial wear' },
  { id: 'sc-womens', name: "Women's", slug: 'womens', description: 'Handmade luxury Habesha Kemis gowns' },
  { id: 'sc-family', name: 'Family', slug: 'family', description: 'Matching family traditional ensemble sets' },
  { id: 'sc-baby', name: 'Baby', slug: 'baby', description: 'Artisanal traditional wear for children & infants' },
  { id: 'sc-traditional-dresses', name: 'Traditional Dresses', slug: 'traditional-dresses', description: 'Heritage Ethiopian hand-woven dresses & robes' },
  { id: 'sc-modern-traditional', name: 'Modern Traditional Wear', slug: 'modern-traditional-wear', description: 'Contemporary runway Ethiopian fashion blends' },
  { id: 'sc-accessories', name: 'Accessories', slug: 'accessories', description: 'Traditional Meskel crosses, Lemat baskets & leather crafts' },
  { id: 'sc-jewelry', name: 'Jewelry', slug: 'jewelry', description: '24K gold-plated Ethiopian filigree jewelry sets' },
  { id: 'sc-scarves', name: 'Scarves', slug: 'scarves', description: 'Hand-woven Netela and Gabi scarves & shawls' },
  { id: 'sc-cultural-events', name: 'Cultural Events', slug: 'cultural-events', description: 'Enkutatash, Genna, Meskel & Timkat festival couture' },
  { id: 'sc-behind-the-scenes', name: 'Behind the Scenes', slug: 'behind-the-scenes', description: 'Shiro Meda Master Weavers at work on the looms' }
];

export const MOCK_STUDIO_IMAGES: StudioImage[] = [];

