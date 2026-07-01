import { Service, Artist, GalleryItem, Testimonial } from "./types";

// Images generated via asset tools
export const BRAND_ASSETS = {
  logo: "/src/assets/images/karachi_salon_logo_1782938934287.jpg",
  hero: "/src/assets/images/luxury_salon_interior_hero_1782938957446.jpg",
  bridal: "/src/assets/images/elite_bridal_makeup_gallery_1782938974102.jpg",
  hair: "/src/assets/images/signature_hair_styling_1782938994038.jpg",
  facial: "/src/assets/images/advanced_skin_facial_1782939013003.jpg"
};

export const LUXURY_SERVICES: Service[] = [
  {
    id: "hair-styling",
    name: "Signature Hair Styling",
    category: "hair",
    priceMin: 2000,
    priceMax: 5000,
    duration: "45–60 mins",
    description: "Couture blowouts, customized cuts, and elegant styling designed to frame your face and reflect your elite presence.",
    features: [
      "Personal face-shape analysis",
      "Caviar oil hair wash & scalp massage",
      "French blow-dry or bespoke tong waves",
      "Premium texturizing sprays"
    ]
  },
  {
    id: "bridal-makeup",
    name: "Elite Bridal Makeup Package",
    category: "bridal",
    priceMin: 25000,
    priceMax: 75000,
    duration: "180 mins",
    description: "The gold standard for the modern South Asian bride. Achieve flawless, red-carpet-worthy, high-definition skin that endures the Karachi heat and radiates elegance.",
    features: [
      "Pre-wedding skin prep & consultation",
      "Airbrush or luxury HD base application",
      "Bespoke mink lash placement",
      "Dupatta, jewelry setting & hair draping",
      "Private VIP Bridal Suite access"
    ]
  },
  {
    id: "advanced-skin",
    name: "Advanced Skin Treatments",
    category: "skin",
    priceMin: 8000,
    priceMax: 15000,
    duration: "60–90 mins",
    description: "Non-invasive cellular renewal and medical-grade skin hydration targeted at dullness, hyperpigmentation, and atmospheric stress.",
    features: [
      "Detailed skin mapping & hydration analysis",
      "Deep ultrasonic pore extractions",
      "High-frequency oxygen infuser therapy",
      "Bespoke therapeutic nutrient cocktails"
    ]
  },
  {
    id: "keratin-therapy",
    name: "Keratin & Hair Repair Therapy",
    category: "hair",
    priceMin: 15000,
    priceMax: 25000,
    duration: "120–180 mins",
    description: "Deep, bond-rebuilding amino-infusion treatments that tame Pakistan's intense humidity, restoring exceptional shine, elasticity, and structure.",
    features: [
      "Formaldehyde-free organic formula",
      "Deep moisture-locking steam therapy",
      "Nano-gold smoothing flat-iron seal",
      "Complimentary take-home hair seal spray"
    ]
  },
  {
    id: "luxury-facials",
    name: "Luxury Facials & Gold Masks",
    category: "skin",
    priceMin: 5000,
    priceMax: 12000,
    duration: "75 mins",
    description: "Indulgent skin restoration featuring pure 24k gold leaf, white truffle essences, and calming lymphatic face massage for an immediate luminous glow.",
    features: [
      "Pure 24k gold leaf compression massage",
      "Jade-roller lymphatic drainage",
      "Luxury cooling botanical collagen mask",
      "Shoulder, neck, and hand reflexology"
    ]
  },
  {
    id: "vip-grooming",
    name: "VIP Grooming Experience",
    category: "vip",
    priceMin: 10000,
    priceMax: 18000,
    duration: "90 mins",
    description: "A comprehensive private service package including elite hair trim, royal pedicure, deep scalp hydration, and high-tech refreshments in our secure VIP salon wing.",
    features: [
      "Secure individual client suite",
      "Artisan-crafted herbal teas & French press coffee",
      "Four-hand signature manicure & pedicure",
      "Hot-stone shoulder fatigue release"
    ]
  }
];

export const SERVICE_ARTISTS: Artist[] = [
  {
    id: "creative-director",
    name: "Madame Amara",
    role: "Creative Director",
    experience: "15+ Years (Paris trained)",
    specialty: "Bridal Masterclass & Couture Cuts",
    priceModifier: 1.5
  },
  {
    id: "senior-stylist",
    name: "Zain Ali",
    role: "Senior Stylist",
    experience: "8 Years (Dubai luxury spa experience)",
    specialty: "Balayage, Keratin, & Micro-blending",
    priceModifier: 1.2
  },
  {
    id: "salon-artist",
    name: "Sarah Khan",
    role: "Salon Artist",
    experience: "5 Years (DHA elite clinic trained)",
    specialty: "High-Frequency Hydrafacials & Glam Makeup",
    priceModifier: 1.0
  }
];

export const LOOKBOOK_GALLERY: GalleryItem[] = [
  {
    id: "g1",
    title: "The Regal Bride",
    category: "bridal",
    image: BRAND_ASSETS.bridal,
    description: "Signature classic royal South Asian wedding makeup with matte finish, winged liner, and rich gold accents."
  },
  {
    id: "g2",
    title: "Signature Golden Blowout",
    category: "hair",
    image: BRAND_ASSETS.hair,
    description: "Glossy deep-honey highlighted blowout featuring soft beach waves and voluminous body."
  },
  {
    id: "g3",
    title: "Royal Caviar Hydrafacial",
    category: "skin",
    image: BRAND_ASSETS.facial,
    description: "Intense moisture-locking oxygen treatment and golden serum compression at our VIP facial clinic."
  },
  {
    id: "g4",
    title: "The Sanctuary",
    category: "interior",
    image: BRAND_ASSETS.hero,
    description: "Karachi Salon's state-of-the-art styling lounge with gold frames and private partition screens."
  }
];

export const ELITE_TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Ayesha Jahangir",
    role: "Karachi Elite Socialite & Entrepreneur",
    rating: 5,
    text: "Absolutely premium experience. Worth every rupee. The VIP Private Suite offered me complete privacy while Zain transformed my dry hair into pure silk. It is Dubai level treatment right in DHA Clifton.",
    serviceReceived: "Keratin Smooth & VIP Suite"
  },
  {
    id: "t2",
    name: "Nida Siddiqui",
    role: "Premium Bride of Karachi (Winter 2025)",
    rating: 5,
    text: "The best bridal makeup service in Karachi! Madame Amara worked absolute magic. My base did not crack or melt even after 8 hours under the heavy reception lights. My photos look completely flawless.",
    serviceReceived: "Elite Bridal Makeup Package"
  },
  {
    id: "t3",
    name: "Dr. Farah Naqvi",
    role: "Senior Consultant Dermatologist",
    rating: 5,
    text: "International-level salon quality in Pakistan. Their oxygen-infused advanced skin treatments are highly sterile, utilize authentic products, and respect cellular safety. The glowing results speak for themselves.",
    serviceReceived: "Advanced Oxygen Skin Renewal"
  }
];
