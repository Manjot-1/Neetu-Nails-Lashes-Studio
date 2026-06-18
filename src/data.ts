import { Service, GalleryItem, Review, BeforeAfterPair, Booking } from "./types";

export const SERVICES: Service[] = [
  {
    id: "gel-extensions",
    name: "Luxury Gel Nail Extensions",
    category: "nails",
    description: "Premium builder gel extensions that provide a flawless, glossy, lightweight, and natural-feeling shell to your nails. Made with high-end, non-toxic Italian overlays that preserve nail bed health.",
    benefits: [
      "Lasts flawlessly for 4-5 weeks without chipping",
      "Flexible, lightweight, and completely natural appearance",
      "Odourless, non-toxic application process",
      "Protects and supports underlying natural nail growth"
    ],
    priceRange: "₹1,800 - ₹2,400",
    duration: "90 Mins",
    imageUrl: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80",
    cities: ["Rishikesh", "Dehradun", "Haridwar"]
  },
  {
    id: "acrylic-sculptures",
    name: "Hand-Sculpted Acrylic Extensions",
    category: "nails",
    description: "Highly durable, individually sculpted acrylic overlays perfect for adding length, reshaping, and correcting structurally weak nails. Finished with a luxury gel high-gloss top coat.",
    benefits: [
      "Maximum durability - perfect for active hands",
      "Custom shape options: Ballerina, Stiletto, Almond, Square",
      "Ideal for extreme length adjustments",
      "Excellent canvas for raised 3D nail artistry"
    ],
    priceRange: "₹2,200 - ₹3,000",
    duration: "105 Mins",
    imageUrl: "https://images.unsplash.com/photo-1632345031435-8797b2d58045?auto=format&fit=crop&w=800&q=80",
    cities: ["Rishikesh", "Dehradun"]
  },
  {
    id: "bridal-nails-gold",
    name: "Royal Bridal Couture Nails",
    category: "bridal",
    description: "Our signature high-luxury service designed specifically for brides. Incorporates subtle gold leaf, 3D pearl embellishments, hand-painted traditional/modern motifs, and genuine Swarovski stone encapsulation matching your bridal lehenga.",
    benefits: [
      "Includes premium hand hydration treatment",
      "Custom matched color scheme based on your wedding dress",
      "Dual gel reinforcement to ensure a pristine look during honeymoon",
      "Special complimentary crystal adjustment emergency advice"
    ],
    priceRange: "₹3,500 - ₹5,000",
    duration: "120 Mins",
    imageUrl: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=800&q=80",
    cities: ["Rishikesh", "Dehradun", "Haridwar"]
  },
  {
    id: "luxury-nail-art",
    name: "Custom Boutique Nail Artistry",
    category: "nails",
    description: "Turn your nails into a canvas of individual luxury. Featuring marble finishes, gold chrome lines, abstract line art, aura gradients, encapsulated fine glitter, and customized minimal line-ink art.",
    benefits: [
      "Uniquely customized for your personality",
      "Unlimited accent combinations allowed",
      "Utilizes premium Japanese gel paints for intense pigmentation",
      "Matte or super-gloss optional boutique finishes"
    ],
    priceRange: "₹1,200 - ₹2,200",
    duration: "75 Mins",
    imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    cities: ["Rishikesh"]
  },
  {
    id: "classic-lash-extensions",
    name: "Signature Classic Lash Extensions",
    category: "lashes",
    description: "An elegant, individual, 1:1 lash mapping technique that replicates the natural lash line with perfect length and curve. Ideal for daily professional elegance with zero dependency on mascara.",
    benefits: [
      "Lightweight silk fibers that look like natural mascara",
      "Perfect premium curve: C-Curl / D-Curl alignment",
      "Saves up to 15 minutes of makeup time daily",
      "Completely waterproof and hypoallergenic medical adhesive"
    ],
    priceRange: "₹2,000 - ₹2,800",
    duration: "90 Mins",
    imageUrl: "https://images.unsplash.com/photo-1582201942988-13e60e4556ee?auto=format&fit=crop&w=800&q=80",
    cities: ["Rishikesh", "Dehradun", "Haridwar"]
  },
  {
    id: "volume-lash-russian",
    name: "Russian Volume Glamour Lashes",
    category: "lashes",
    description: "An advanced multi-lash fan method (3D to 6D) custom bonded to every healthy natural lash, delivering rich depth, incredible density, and a dark eyeliner effect of unimaginable softness.",
    benefits: [
      "Ultra-fluffy density with extremely fine 0.05-0.07 lashes",
      "Custom fan crafting - no heavy pre-mades",
      "Camouflages gaps in sparse natural lashes gracefully",
      "Feather-light impact on underlying follicles"
    ],
    priceRange: "₹3,200 - ₹4,500",
    duration: "120 Mins",
    imageUrl: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
    cities: ["Rishikesh", "Dehradun"]
  },
  {
    id: "hybrid-couture-lashes",
    name: "Sultry Hybrid Lash Sculpt",
    category: "lashes",
    description: "The ultimate textured look combining classic 1:1 and Russian volume fans. Creates a wispy, spiked Kim-K inspired look showing off dynamic layered lengths and natural elegance.",
    benefits: [
      "The perfect balance of natural spacing and luxury fullness",
      "Textured and captivating modern lash contour",
      "Custom mapped to frame your specific eye anatomy",
      "Excellent longevity using extra-secure premium bonds"
    ],
    priceRange: "₹2,500 - ₹3,500",
    duration: "105 Mins",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
    cities: ["Rishikesh", "Haridwar"]
  },
  {
    id: "bridal-queen-package",
    name: "Royal At-Home Bridal Packages",
    category: "bridal",
    description: "The ultimate luxury doorstep pampering experience for your special day. Serviced directly at your wedding venue or home in Rishikesh, Dehradun, or Haridwar. Combines couture bride nails, full hybrid/volume lashes, and luxury skin soothing prep.",
    benefits: [
      "VIP doorstep artist arrival with dynamic mobile equipment",
      "Covers specialized matching bridal toenail art pedicure overlays",
      "Includes a complimentary emergency crystal and touch-up adhesive kit",
      "Personal professional counseling session 1 week prior to marriage"
    ],
    priceRange: "₹6,500 - ₹10,000",
    duration: "240 Mins",
    imageUrl: "https://images.unsplash.com/photo-1481988535861-271139e0646b?auto=format&fit=crop&w=800&q=80",
    cities: ["Rishikesh", "Dehradun", "Haridwar"]
  },
  {
    id: "pkg-bridal-ready",
    name: "Bridal Ready Lash & Nail Couture Duo",
    category: "package",
    description: "Our ultra-premium signature bundle combining Neetu's bespoke Royal Bridal Couture Nails with dense, wispy Hybrid Eyelash extensions. Perfect for modern brides in tapovan and valleys desiring flawless execution.",
    benefits: [
      "Combines full royal 3D Swarovski nail art & hybrid lash mapping",
      "Saves over ₹1,600 compared to booking treatments individually",
      "Includes clinical organic hand-hydration treatment prior to extensions",
      "Free 1-week emergency crystal adjustment counselor access"
    ],
    priceRange: "₹6,400",
    duration: "210 Mins",
    imageUrl: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=800&q=80",
    cities: ["Rishikesh", "Dehradun", "Haridwar"]
  },
  {
    id: "pkg-weekend-glow",
    name: "Weekend Glow & Flutter Boutique Bundle",
    category: "package",
    description: "Perfect for dynamic professionals, vacations, or general wellness prep. Combines Custom Boutique Gel Nail Artistry with Signature Classic 1:1 Eyelash mapping to give an effortless, daily mascara look.",
    benefits: [
      "Combines custom boutique marble/gold chrome art & classic lashes",
      "Saves ₹850 compared to individual booking rates",
      "Ideal featherweight daily wear with zero natural damage",
      "Meticulous non-toxic Italian overlays that support nail bed health"
    ],
    priceRange: "₹2,950",
    duration: "150 Mins",
    imageUrl: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80",
    cities: ["Rishikesh", "Dehradun"]
  },
  {
    id: "pkg-volume-empress",
    name: "Volume Empress Couture Glamour Package",
    category: "package",
    description: "The ultimate showstopping combination for high-profile gatherings. Integrates Hand-Sculpted Acrylic Extensions (known for unmatched durability) with full Russian Volume 4D-6D fluffy eyelash contouring.",
    benefits: [
      "Combines sculpted acrylic shapes (Almond, Ballerina) & Russian Volume fans",
      "Saves ₹1,350 with special bundled luxury rates",
      "Unmatched durability - ideal for active hand users and photography",
      "Intensifies eye depth with feather-soft lash-fans mapped to frame your face"
    ],
    priceRange: "₹4,950",
    duration: "220 Mins",
    imageUrl: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
    cities: ["Rishikesh", "Haridwar"]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    imageUrl: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80",
    category: "nail-art",
    title: "Luxury Gold Leaf Gel",
    description: "Fine gold leaf layered on warm milk-pink bases with hand-painted abstract accents."
  },
  {
    id: "gal-2",
    imageUrl: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=800&q=80",
    category: "bridal-nails",
    title: "Swarovski Bridal Glamour",
    description: "Rich custom maroon extensions encapsulates sparkly authentic crystal chains and gold dust."
  },
  {
    id: "gal-3",
    imageUrl: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
    category: "lash-extensions",
    title: "Dramatic Russian Volume",
    description: "Fluffy, deep black lashes offering a striking look with ultra-soft double curls."
  },
  {
    id: "gal-4",
    imageUrl: "https://images.unsplash.com/photo-1632345031435-8797b2d58045?auto=format&fit=crop&w=800&q=80",
    category: "nail-art",
    title: "Glossy Rose Quartz Acrylics",
    description: "Ethereals 3D quartz veins and gold metallic stripes mapping organic flow."
  },
  {
    id: "gal-5",
    imageUrl: "https://images.unsplash.com/photo-1582201942988-13e60e4556ee?auto=format&fit=crop&w=800&q=80",
    category: "lash-extensions",
    title: "Wispy Hybrid Whispers",
    description: "Soft classic and 3D volumes layered carefully for an airy, alluring daytime charm."
  },
  {
    id: "gal-6",
    imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    category: "transformations",
    title: "Uneven Bed Transformation",
    description: "Bespoke extensions correcting highly damaged, brittle nail beds to premium almond nails."
  },
  {
    id: "gal-7",
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
    category: "bridal-nails",
    title: "Delicate Lace-White Bridal",
    description: "Elegant pearl-white base with custom 3D hand-sculpted flowers and lace stamping."
  },
  {
    id: "gal-8",
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    category: "transformations",
    title: "Sparse Volume Restoration",
    description: "Restored empty lash gaps using safe individual curls to frame and highlight the iris."
  }
];

export const BEFORE_AFTER_PAIRS: BeforeAfterPair[] = [
  {
    id: "ba-1",
    label: "Advanced Gel Nail Architecture",
    beforeUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80", // standard short nails
    afterUrl: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80", // beautiful nail extensions
    category: "nails",
    description: "Transforming brittle, uneven natural nails into gorgeous, long-lasting glass-like gel architecture."
  },
  {
    id: "ba-2",
    label: "Premium Volume Wispy Extensions",
    beforeUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80", // short plain lashes look
    afterUrl: "https://images.unsplash.com/photo-1582201942988-13e60e4556ee?auto=format&fit=crop&w=800&q=80", // mesmerizing extensions
    category: "lashes",
    description: "Elevating short, sparse lashes with lightweight Russian Volume curls for a natural eyeliner gaze."
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Ananya Sharma",
    location: "Rishikesh, Tapovan",
    rating: 5.0,
    comment: "Absolutely in love with my bridal nails! Neetu did a marvellous job translating my outfit details into customized gold and stone-encapsulated nail art. It lasted over five weeks without a single crystal moving. Highly recommend her doorstep service; it was so convenient amidst all the wedding rush!",
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150",
    date: "2026-05-12"
  },
  {
    id: "rev-2",
    name: "Priyanka Bisht",
    location: "Dehradun, Rajpur Road",
    rating: 5.0,
    comment: "I have sparse natural lashes, but the Russian volume lashes Neetu created feel so soft and look extremely thick yet natural. Her clinic level hygiene while doing doorstep sessions is admirable. Absolute perfectionist!",
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150",
    date: "2026-06-02"
  },
  {
    id: "rev-3",
    name: "Shreya Gupta",
    location: "Haridwar, Kankhal",
    rating: 5.0,
    comment: "Neetu Nails and Lashes Studio is a hidden gem for everyone looking for luxury treatment at their home. Done gel overlay with stunning nude chrome art. She brought a beautiful UV lamp set, rich color palettes, and very gentle tools. Worth every single rupee!",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150",
    date: "2026-06-10"
  },
  {
    id: "rev-4",
    name: "Meenakshi Tomar",
    location: "Dehradun, GMS Road",
    rating: 5.0,
    comment: "The texturing in her Hybrid lash designs is out of this world! They looked fresh, dramatic, and got countless compliments. Neetu really guides you on lash care. Her 5.0 rating is absolutely deserved.",
    imageUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=150&h=150",
    date: "2026-06-14"
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: "B-2051",
    customerName: "Riya Rawat",
    customerPhone: "+91 98765 43210",
    customerEmail: "riya.rawat@test.com",
    city: "Rishikesh",
    serviceId: "gel-extensions",
    serviceName: "Luxury Gel Nail Extensions",
    date: "2026-06-20",
    timeSlot: "11:00 AM",
    status: "approved",
    message: "Need a light baby pink chrome finish.",
    createdAt: "2026-06-17T14:30:00Z"
  },
  {
    id: "B-2052",
    customerName: "Megha Singhal",
    customerPhone: "+91 87654 32109",
    customerEmail: "megha.s@test.com",
    city: "Dehradun",
    serviceId: "bridal-queen-package",
    serviceName: "Royal At-Home Bridal Packages",
    date: "2026-06-25",
    timeSlot: "02:00 PM",
    status: "pending",
    message: "Marriage is on 26th June. Please arrange early start.",
    createdAt: "2026-06-18T08:15:00Z"
  },
  {
    id: "B-2053",
    customerName: "Radhika Sharma",
    customerPhone: "+91 76543 21098",
    customerEmail: "sharmaradhika@test.com",
    city: "Haridwar",
    serviceId: "volume-lash-russian",
    serviceName: "Russian Volume Glamour Lashes",
    date: "2026-06-21",
    timeSlot: "04:30 PM",
    status: "pending",
    createdAt: "2026-06-18T09:45:00Z"
  }
];

export const TIME_SLOTS = [
  "09:30 AM",
  "11:00 AM",
  "12:30 PM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
  "06:30 PM"
];

export const ADMIN_CREDENTIALS = {
  password: "neetuadmin123" // Elegant direct pass for test access
};
