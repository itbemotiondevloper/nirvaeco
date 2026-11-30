import type { CSSProperties } from "react";

export interface ProductSpec {
  size: string;
  dimensions: string;
}

export interface ProductItem {
  n: string;
  tag: string;
  name: string;
  img: string;
  card: string;
  specs: ProductSpec[];
}

export interface HeroLabel {
  text: string;
  dot?: boolean;
  style: CSSProperties;
}

export interface CertBadge {
  src: string;
  alt: string;
}

export interface FeatureRow {
  title: string;
  description: string;
}

export interface IconItem {
  title: string;
  path: string;
  subtitle?: string;
}

export interface QualityProofItem {
  num: string;
  tab: string;
  lead: string;
  em: string;
  description: string;
  img: string;
  card: string;
  badge: string;
  metrics: { label: string; value: string }[];
}

export interface TestimonialItem {
  num: string;
  context: string;
  quoteLead: string;
  quoteEm: string;
  quoteTail: string;
  author: string;
  role: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const NAV_LINKS = [
  { href: "#story", label: "About" },
  { href: "#hs", label: "Products" },
  { href: "#benefits", label: "Benefits" },
  { href: "#why", label: "Quality" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faq", label: "FAQ" },
] as const;

export const CERTIFICATIONS: CertBadge[] = [
  { src: "/images/cert-brc.webp", alt: "BRC" },
  { src: "/images/cert-iso9001.webp", alt: "ISO 9001" },
  { src: "/images/cert-iso14001.webp", alt: "ISO 14001" },
  { src: "/images/cert-fda.webp", alt: "FDA" },
];

export const HERO_LABELS: HeroLabel[] = [
  { text: "Spec // CL-9×9", style: { top: "8%", left: "6%" } },
  { text: "Plant-based", dot: true, style: { top: "24%", right: "5%" } },
  { text: "Compostable", dot: true, style: { bottom: "22%", left: "5%" } },
  { text: "Microwave · Freezer", style: { bottom: "8%", right: "6%" } },
];

export const MARQUEE_ITEMS = [
  "Plastic-free",
  "Plant-based",
  "Compostable",
  "Oil resistant",
  "Microwave friendly",
  "Freezer friendly",
  "Food-grade",
  "Sugarcane bagasse",
] as const;

export const STORY_STATEMENT =
  "We turn a renewable agricultural by-product into thoughtfully designed food packaging.";

export const STORY_CHIPS = [
  "Plastic-free",
  "Plant-based",
  "Food-grade",
  "Hygienic",
] as const;

export const PRODUCTS: ProductItem[] = [
  {
    n: "01",
    tag: "Hinged · Food-service",
    name: "3-compartment clamshells",
    img: "/images/prod-3comp-cutout.webp",
    card: "/images/prod-3comp-card.webp",
    specs: [
      { size: "8″ × 8″", dimensions: "205 × 210 × 45 mm" },
      { size: "9″ × 9″", dimensions: "230 × 230 × 50 mm" },
    ],
  },
  {
    n: "02",
    tag: "Hinged · Takeaway",
    name: "Plain clamshells",
    img: "/images/prod-plain-cutout.webp",
    card: "/images/prod-plain-card.webp",
    specs: [
      { size: "8″ × 8″", dimensions: "205 × 210 × 45 mm" },
      { size: "9″ × 9″", dimensions: "230 × 230 × 45 mm" },
      { size: "9″ × 6″", dimensions: "155 × 230 × 45 mm" },
    ],
  },
  {
    n: "03",
    tag: "Drinks · Hot & cold",
    name: "Coffee cup lids",
    img: "/images/prod-lids-cutout.webp",
    card: "/images/prod-lids-card.webp",
    specs: [
      { size: "90 ml flat lid", dimensions: "90 mm" },
      { size: "90 ml sipper lid", dimensions: "90 mm" },
      { size: "80 ml flat lid", dimensions: "80 mm" },
      { size: "80 ml sipper lid", dimensions: "80 mm" },
    ],
  },
];

export const BEYOND_ROWS: FeatureRow[] = [
  {
    title: "Made from sugarcane bagasse",
    description: "Renewable plant fibre, plastic-free and plant-based.",
  },
  {
    title: "Biodegradable & compostable",
    description: "Breaks down naturally in a short time.",
  },
  {
    title: "Strong & durable",
    description: "Designed for everyday food-service use.",
  },
  {
    title: "Oil & water resistant",
    description: "Keeps meals intact from kitchen to table.",
  },
  {
    title: "Hot & cold foods",
    description: "Suited to both, microwave and freezer friendly.",
  },
  {
    title: "Food-grade & hygienic",
    description: "Lightweight and convenient for takeaway.",
  },
];

export const BENEFITS: IconItem[] = [
  {
    title: "Bagasse fibre",
    path: "M5 19c0-8 5-13 14-14 0 9-5 14-13 14zM5 19l7-7",
  },
  {
    title: "Compostable",
    path: "M4 12a8 8 0 0 1 14-5M20 12a8 8 0 0 1-14 5M18 3v4h-4M6 21v-4h4",
  },
  {
    title: "Strong & durable",
    path: "M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12",
  },
  {
    title: "Oil & water resistant",
    path: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
  },
  {
    title: "Hot & cold foods",
    path: "M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z",
  },
  {
    title: "Microwave & freezer",
    path: "M12 3v18M4 7.5l16 9M4 16.5l16-9",
  },
  {
    title: "Food-grade",
    path: "M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4",
  },
  {
    title: "Takeaway ready",
    path: "M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0",
  },
];

export const CYCLE_STEPS: IconItem[] = [
  {
    title: "Harvest",
    subtitle: "Sugarcane",
    path: "M12 21V6M12 12c-3 0-5-2-5-5M12 15c3 0 5-2 5-5M12 6c0-2 1-3 2-3",
  },
  {
    title: "Bagasse",
    subtitle: "Juice & pulp",
    path: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
  },
  {
    title: "Pulpboard",
    subtitle: "Moldable",
    path: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5",
  },
  {
    title: "Molded",
    subtitle: "Tableware",
    path: "M3 11h18a9 9 0 0 1-18 0zM8 21h8",
  },
  {
    title: "Composted",
    subtitle: "Back to soil",
    path: "M12 21v-9M12 12c0-4 3-6 7-6 0 4-3 6-7 6zM12 15c0-3-2-5-6-5 0 3 2 5 6 5z",
  },
];

export const QUALITY_PROOFS: QualityProofItem[] = [
  {
    num: "01",
    tab: "Thermal & liquid barrier",
    lead: "Built for real",
    em: "hot & cold service.",
    description:
      "High-pressure molded bagasse walls hold gravies, oils, and piping-hot meals from microwave to freezer without softening.",
    img: "/images/prod-3comp-cutout.webp",
    card: "/images/prod-3comp-card.webp",
    badge: "-20°C to 220°C",
    metrics: [
      { label: "Microwave & oven", value: "Up to 220°C" },
      { label: "Freezer ready", value: "Down to -20°C" },
      { label: "Barrier", value: "Oil & water resistant" },
    ],
  },
  {
    num: "02",
    tab: "Certified manufacturing",
    lead: "Pressed clean in",
    em: "Ankleshwar.",
    description:
      "Every batch is thermoformed from hygienic plant pulp under BRC, ISO 9001, ISO 14001, and FDA-aligned food-contact controls.",
    img: "/images/prod-plain-cutout.webp",
    card: "/images/prod-plain-card.webp",
    badge: "BRC · ISO · FDA",
    metrics: [
      { label: "Quality system", value: "ISO 9001 & 14001" },
      { label: "Food safety", value: "BRC & FDA compliant" },
      { label: "Composition", value: "100% plastic-free" },
    ],
  },
  {
    num: "03",
    tab: "Snap-fit precision",
    lead: "Seals tight for",
    em: "every delivery.",
    description:
      "Engineered rim geometry and positive hinge locks keep takeaway meals and hot beverages secure from kitchen counter to doorstep.",
    img: "/images/prod-lids-cutout.webp",
    card: "/images/prod-lids-card.webp",
    badge: "80 mm · 90 mm · CL",
    metrics: [
      { label: "Clamshell lock", value: "Dual-tab closure" },
      { label: "Cup lid fit", value: "80 ml & 90 ml" },
      { label: "End of life", value: "100% compostable" },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    num: "01",
    context: "Cloud Kitchen Chain · Mumbai",
    quoteLead: "Switched 14 outlets to NIRVAECO 9″×9″ clamshells—",
    quoteEm: "hot curries arrive crisp",
    quoteTail: " with zero leaks or soggy lids.",
    author: "Rohan Mehta",
    role: "Head of Procurement · SpiceRoute Kitchens",
  },
  {
    num: "02",
    context: "Packaging Distributor · Ahmedabad",
    quoteLead: "Consistent molding thickness across every pallet. Restaurants reorder because ",
    quoteEm: "the hinge lock actually holds",
    quoteTail: " in delivery bags.",
    author: "Ananya Patel",
    role: "Director · GreenPack Supply Co.",
  },
  {
    num: "03",
    context: "Specialty Café Group · Bengaluru",
    quoteLead: "The 80 ml and 90 ml bagasse sipper lids seal cleanly on hot brews ",
    quoteEm: "without any plastic aftertaste.",
    quoteTail: "",
    author: "Vikram Nair",
    role: "Operations Lead · Roast & Co.",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What is sugarcane bagasse, and is NIRVAECO packaging 100% plastic-free?",
    answer:
      "Bagasse is the fibrous plant residue left after sugarcane juice is extracted. We mold that renewable fibre under heat and pressure into rigid tableware with zero plastic lining or synthetic coatings.",
  },
  {
    question: "Can clamshells and lids handle hot oil, gravies, microwaves, and freezers?",
    answer:
      "Yes. Our molded bagasse products are oil- and water-resistant, safe for hot and cold foods, and built for both microwave reheating and freezer storage without warping or soaking through.",
  },
  {
    question: "What sizes and product formats do you supply?",
    answer:
      "Our core range covers 3-compartment clamshells (8″×8″ and 9″×9″), plain clamshells (8″×8″, 9″×9″, and 9″×6″), and flat or sipper coffee cup lids in 80 ml (80 mm) and 90 ml (90 mm) sizes.",
  },
  {
    question: "How long does NIRVAECO bagasse tableware take to break down?",
    answer:
      "Because it is pressed purely from plant fibre, our tableware is biodegradable and compostable—breaking down naturally into organic matter within a short composting cycle without leaving microplastics.",
  },
  {
    question: "Which food-safety and quality certifications do you maintain?",
    answer:
      "Manufactured at our GIDC Ankleshwar, Gujarat facility (Est. 2024), our production adheres to BRC, ISO 9001, ISO 14001, and FDA food-contact standards for hygienic commercial food service.",
  },
  {
    question: "How can distributors or hospitality buyers request samples and pricing?",
    answer:
      "Email Info@nirvartayaind.com with the SKUs and quantities you need, or reach our Ankleshwar team directly at +91 92271 11761.",
  },
];

export const KITCHEN_CHIPS = [
  "Restaurants",
  "Caterers",
  "Food service",
  "Retailers",
  "Distributors",
] as const;

export const CONTACT_INFO = {
  email: "Info@nirvartayaind.com",
  phoneDisplay: "+91 92271 11761",
  phoneHref: "tel:+919227111761",
  locationShort: "GIDC, Ankleshwar, Gujarat",
} as const;
