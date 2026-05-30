export type Zone =
  | "Exterior"
  | "Interior"
  | "Wheels & Tires"
  | "Tools & Accessories";

// Display order for the lineup category groups.
export const zones: Zone[] = [
  "Exterior",
  "Interior",
  "Wheels & Tires",
  "Tools & Accessories",
];

export type Kit = {
  id: string;
  station: string; // assembly-line station number
  name: string; // the "drop" name
  subtitle: string; // descriptive line
  price: number;
  image: string;
  accent: string; // hex accent pulled from the label art
  zone: Zone;
  pieces: number;
  includes: string[];
  rating: number;
  reviews: number;
};

export const kits: Kit[] = [
  {
    id: "motor-city",
    station: "01",
    name: "Motor City",
    subtitle: "Ultimate Cleaning & Detailing Kit",
    price: 117.73,
    image: "/images/kit-motor-city.jpg",
    accent: "#ff5a00",
    zone: "Exterior",
    pieces: 12,
    includes: [
      "Premium Wash Bucket + Grit Guard",
      "Super Shine Exterior Car Wash",
      "Interior Speed Detailer",
      "2x Microfiber Wash Mitts",
      "Detailing Brush + Drying Towels",
    ],
    rating: 4.9,
    reviews: 412,
  },
  {
    id: "heavy-metal",
    station: "02",
    name: "Heavy Metal",
    subtitle: "Heavy-Duty Exterior Cleaning Kit",
    price: 97.04,
    image: "/images/kit-heavy-metal.jpg",
    accent: "#8b5cff",
    zone: "Exterior",
    pieces: 6,
    includes: [
      "Deep Purple Degreaser (gallon)",
      "Hot Pink Super Shine Wash (gallon)",
      "Heavy-Duty Wash Brushes",
      "Wash Mitt + Microfiber Towel",
    ],
    rating: 4.8,
    reviews: 287,
  },
  {
    id: "313",
    station: "03",
    name: "313",
    subtitle: "Wheel & Tire Cleaning Kit",
    price: 99.52,
    image: "/images/kit-313.jpg",
    accent: "#19e3ff",
    zone: "Wheels & Tires",
    pieces: 8,
    includes: [
      "Wheel & Tire Cleaner",
      "Tire Shine Dressing",
      "2x Wheel Detailing Brushes",
      "Applicator + Microfiber Towels",
    ],
    rating: 4.9,
    reviews: 198,
  },
  {
    id: "assembly-line",
    station: "04",
    name: "Assembly Line",
    subtitle: "Advanced Exterior Wash Kit",
    price: 87.33,
    image: "/images/kit-assembly-line.jpg",
    accent: "#ff2d8e",
    zone: "Exterior",
    pieces: 7,
    includes: [
      "Deep Purple Degreaser (gallon)",
      "Hot Pink Super Shine Wash (gallon)",
      "Bottle & Sprayer",
      "Wash Mitt + Detailing Brushes",
    ],
    rating: 4.8,
    reviews: 233,
  },
  {
    id: "clutch-factor",
    station: "05",
    name: "Clutch Factor",
    subtitle: "Versatile Interior Detailing Kit",
    price: 69.22,
    image: "/images/kit-clutch-factor.jpg",
    accent: "#19e3ff",
    zone: "Interior",
    pieces: 5,
    includes: [
      "Glass Cleaner",
      "Carpet & Upholstery Destroyer",
      "Interior Speed Detailer",
      "2x Microfiber Towels",
    ],
    rating: 4.7,
    reviews: 164,
  },
  {
    id: "day-one",
    station: "06",
    name: "Day One",
    subtitle: "Basic Car Wash Kit",
    price: 62.46,
    image: "/images/kit-day-one.jpg",
    accent: "#b6ff2e",
    zone: "Exterior",
    pieces: 5,
    includes: [
      "Premium Wash Bucket + Grit Guard",
      "Super Shine Exterior Car Wash",
      "Microfiber Wash Mitt",
      "Drying Towel",
    ],
    rating: 4.8,
    reviews: 309,
  },
  {
    id: "shift-change",
    station: "07",
    name: "Shift Change",
    subtitle: "Leather Interior Detailing Kit",
    price: 61.66,
    image: "/images/kit-shift-change.jpg",
    accent: "#ff7a00",
    zone: "Interior",
    pieces: 4,
    includes: [
      "Premium Leather Cleaner",
      "Leather Conditioner & Restorer",
      "Detailing Brush",
      "Microfiber Towels",
    ],
    rating: 4.9,
    reviews: 141,
  },
  {
    id: "union-mitt",
    station: "08",
    name: "Union Mitt",
    subtitle: "Chenille Microfiber Wash Mitt",
    price: 14.99,
    image: "/images/single-foam-blaster.jpg",
    accent: "#ffc400",
    zone: "Tools & Accessories",
    pieces: 1,
    includes: [
      "Plush chenille microfiber",
      "Scratch-free deep pile",
      "Elastic cuff, fits any hand",
      "Machine washable",
    ],
    rating: 4.8,
    reviews: 521,
  },
  {
    id: "the-vault",
    station: "09",
    name: "The Vault",
    subtitle: "Premium Wash Bucket + Grit Guard",
    price: 29.99,
    image: "/images/single-bucket.jpg",
    accent: "#19e3ff",
    zone: "Tools & Accessories",
    pieces: 2,
    includes: [
      "3.5-gallon wash bucket",
      "Mr Detroit branded",
      "Grit Guard insert",
      "Heavy-duty handle",
    ],
    rating: 4.9,
    reviews: 376,
  },
  {
    id: "pit-crew",
    station: "10",
    name: "Pit Crew",
    subtitle: "Applicator Pad Set",
    price: 9.99,
    image: "/images/single-applicator.jpg",
    accent: "#b6ff2e",
    zone: "Tools & Accessories",
    pieces: 2,
    includes: [
      "2x foam applicator pads",
      "For wax, sealant & dressing",
      "Streak-free finish",
      "Reusable & washable",
    ],
    rating: 4.7,
    reviews: 244,
  },
];

export const categories = [
  { name: "Car Care Kits", count: "7 builds", image: "/images/cat-kits.jpg", href: "#lineup" },
  { name: "Foam Blasters", count: "Cannons & guns", image: "/images/cat-foam.jpg", href: "#lineup" },
  { name: "Microfiber Towels", count: "Pro-grade", image: "/images/cat-towels.jpg", href: "#lineup" },
];

export const formatPrice = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });
