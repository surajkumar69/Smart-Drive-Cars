export type VehicleCategory = "All" | "Hatchback" | "Compact SUV" | "Sedan" | "7-Seater";

export interface Vehicle {
  id: string;
  name: string;
  variant: string;
  displayName: string;
  category: Exclude<VehicleCategory, "All">;
  price: number;
  priceFormatted: string;
  rentalLabel: string;
  image: string;
  alt: string;
}

export interface DriverPackage {
  hours: number;
  duration: string;
  charge: number;
  chargeFormatted: string;
}

export interface CategoryRate {
  id: string;
  category: string;
  transmission: string;
  startingFrom: string;
  upTo: string;
  filterKey?: VehicleCategory;
}

export interface DriverTripPackage {
  id: string;
  service: string;
  subtitle: string;
  startingFrom: string;
  upTo: string;
}

export const BUSINESS = {
  name: "Smart Drive Cars",
  legalName: "Smart Drive Cars – Self Drive Cars & Car Driver Services",
  tagline: "Drive Smarter. Go Further.",
  secondaryTagline: "Your Trusted Driver Service Partner.",
  serviceArea: "Hyderabad Twin Cities",
  heroHeadline: "Your Journey. Your Rules.",
  heroSupportingText:
    "Experience convenient self-drive car rentals and professional driver services with Smart Drive Cars across Hyderabad Twin Cities. Drive smarter and travel further.",
  aboutContent:
    "Smart Drive Cars provides convenient self-drive car rental options and professional car driver services across Hyderabad Twin Cities. Our goal is to make every journey comfortable, reliable and convenient through quality vehicles and dependable service.",
  phones: [
    { display: "96529 83332", digits: "9652983332", waNumber: "919652983332", isPrimary: true },
    { display: "96526 83332", digits: "9652683332", waNumber: "919652683332", isPrimary: false },
    { display: "86886 05849", digits: "8688605849", waNumber: "918688605849", isPrimary: false },
  ],
  defaultWhatsAppNumber: "919652983332",
  defaultWhatsAppMessage: "hello",
  email: "smartdrive24x7@gmail.com",
  mapsUrl: "https://maps.app.goo.gl/MfC26kZbn7Q4T6oa7?g_st=iw",
  /**
   * Optional: Paste an official Google Maps "Embed a map" iframe src URL in
   * NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL to display the live embedded map directly.
   * No unverified street address or guessed coordinates are stored here.
   */
  mapsEmbedUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL || "",
  logo: "/images/smart-drive-logo.jpg",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://smartdrivecars.vercel.app",
} as const;

export function getWhatsAppUrl(phoneNumber: string = BUSINESS.defaultWhatsAppNumber): string {
  const encodedMessage = encodeURIComponent(BUSINESS.defaultWhatsAppMessage);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Self Drive Cars", href: "#fleet" },
  { label: "Driver Services", href: "#driver-services" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const SERVICES = [
  {
    id: "self-drive",
    title: "Self Drive Car Rentals",
    description:
      "Choose your favourite car and enjoy the freedom of driving at your own pace.",
    ctaLabel: "Explore Cars",
    href: "#fleet",
    image: "/images/service-self-drive.jpg",
    alt: "Modern silver hatchback parked outside a contemporary architectural driveway ready for self-drive rental",
  },
  {
    id: "driver-services",
    title: "Car Driver Services",
    description:
      "Professional, experienced and reliable drivers for your local and outstation journeys.",
    ctaLabel: "View Driver Packages",
    href: "#driver-services",
    image: "/images/service-driver.jpg",
    alt: "Professional uniformed chauffeur opening the rear door of a clean white car for Smart Drive Cars driver service",
  },
] as const;

export const VEHICLES: Vehicle[] = [
  {
    id: "maruti-swift-old-red",
    name: "Maruti Suzuki Swift",
    variant: "Older Generation, Red",
    displayName: "Maruti Suzuki Swift (Older Generation, Red)",
    category: "Hatchback",
    price: 1600,
    priceFormatted: "₹1,600",
    rentalLabel: "24 Hours",
    image: "/images/swift-old-red.jpg",
    alt: "Red older generation Maruti Suzuki Swift hatchback available for self-drive car rental",
  },
  {
    id: "tata-punch-red-black",
    name: "Tata Punch",
    variant: "Red with Black Roof",
    displayName: "Tata Punch (Red with Black Roof)",
    category: "Compact SUV",
    price: 2299,
    priceFormatted: "₹2,299",
    rentalLabel: "24 Hours",
    image: "/images/punch-red-black.jpg",
    alt: "Dual-tone red Tata Punch compact SUV with black roof available for self-drive rental",
  },
  {
    id: "tata-punch-foliage-green",
    name: "Tata Punch",
    variant: "Foliage Green",
    displayName: "Tata Punch (Foliage Green)",
    category: "Compact SUV",
    price: 2000,
    priceFormatted: "₹2,000",
    rentalLabel: "24 Hours",
    image: "/images/punch-foliage-green.jpg",
    alt: "Foliage green Tata Punch compact SUV available for self-drive car rental",
  },
  {
    id: "tata-punch-daytona-grey",
    name: "Tata Punch",
    variant: "Daytona Grey with Sunroof",
    displayName: "Tata Punch (Daytona Grey with Sunroof)",
    category: "Compact SUV",
    price: 2300,
    priceFormatted: "₹2,300",
    rentalLabel: "24 Hours",
    image: "/images/punch-daytona-grey.jpg",
    alt: "Daytona grey Tata Punch compact SUV with sunroof available for self-drive car rental",
  },
  {
    id: "maruti-swift-new-silver",
    name: "Maruti Suzuki Swift",
    variant: "New Generation, Silver",
    displayName: "Maruti Suzuki Swift (New Generation, Silver)",
    category: "Hatchback",
    price: 2200,
    priceFormatted: "₹2,200",
    rentalLabel: "24 Hours",
    image: "/images/swift-new-silver.jpg",
    alt: "Silver new generation Maruti Suzuki Swift hatchback available for self-drive car rental",
  },
  {
    id: "mahindra-xuv500-white",
    name: "Mahindra XUV500",
    variant: "White",
    displayName: "Mahindra XUV500 (White)",
    category: "7-Seater",
    price: 3999,
    priceFormatted: "₹3,999",
    rentalLabel: "24 Hours",
    image: "/images/xuv500-white.jpg",
    alt: "White Mahindra XUV500 7-seater SUV available for self-drive car rental",
  },
  {
    id: "maruti-dzire-silver",
    name: "Maruti Suzuki Dzire",
    variant: "Silver",
    displayName: "Maruti Suzuki Dzire (Silver)",
    category: "Sedan",
    price: 2199,
    priceFormatted: "₹2,199",
    rentalLabel: "24 Hours",
    image: "/images/dzire-silver.jpg",
    alt: "Silver Maruti Suzuki Dzire sedan available for self-drive car rental",
  },
  {
    id: "toyota-rumion-maruti-ertiga-white",
    name: "Toyota Rumion / Maruti Ertiga",
    variant: "White",
    displayName: "Toyota Rumion / Maruti Ertiga (White)",
    category: "7-Seater",
    price: 2899,
    priceFormatted: "₹2,899",
    rentalLabel: "24 Hours",
    image: "/images/rumion-ertiga-white.jpg",
    alt: "White Toyota Rumion / Maruti Ertiga 7-seater MPV available for self-drive car rental",
  },
  {
    id: "maruti-brezza-silver",
    name: "Maruti Suzuki Brezza",
    variant: "Silver",
    displayName: "Maruti Suzuki Brezza (Silver)",
    category: "Compact SUV",
    price: 2299,
    priceFormatted: "₹2,299",
    rentalLabel: "24 Hours",
    image: "/images/brezza-silver.jpg",
    alt: "Silver Maruti Suzuki Brezza compact SUV available for self-drive car rental",
  },
];

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  "All",
  "Hatchback",
  "Compact SUV",
  "Sedan",
  "7-Seater",
];

export const DRIVER_PACKAGES: DriverPackage[] = [
  { hours: 4, duration: "4 Hours", charge: 500, chargeFormatted: "₹500" },
  { hours: 5, duration: "5 Hours", charge: 600, chargeFormatted: "₹600" },
  { hours: 6, duration: "6 Hours", charge: 700, chargeFormatted: "₹700" },
  { hours: 7, duration: "7 Hours", charge: 800, chargeFormatted: "₹800" },
  { hours: 8, duration: "8 Hours", charge: 900, chargeFormatted: "₹900" },
  { hours: 9, duration: "9 Hours", charge: 1000, chargeFormatted: "₹1,000" },
  { hours: 10, duration: "10 Hours", charge: 1100, chargeFormatted: "₹1,100" },
  { hours: 11, duration: "11 Hours", charge: 1200, chargeFormatted: "₹1,200" },
  { hours: 12, duration: "12 Hours", charge: 1300, chargeFormatted: "₹1,300" },
];

export const DRIVER_TERMS = {
  headline: "Your Ride, Our Driver. Anywhere, Anytime!",
  supportingText:
    "Enjoy comfortable and reliable journeys with experienced professional drivers.",
  outstationLabel: "Outstation Driver Service",
  outstationPrice: "₹1,400 + Food & Accommodation",
  regularTimingLabel: "Regular Service Timing",
  regularTimingValue: "6:00 AM – 9:00 PM",
  nightChargeLabel: "Night / Extra Hour Charges",
  nightChargeValue: "₹100 for every extra hour after 9:00 PM",
} as const;

export const SELF_DRIVE_STARTING_PRICE = "₹999/-";

export const SELF_DRIVE_CATEGORIES: CategoryRate[] = [
  {
    id: "hatchback",
    category: "Hatchback",
    transmission: "Manual / Automatic",
    startingFrom: "₹999",
    upTo: "₹1,499",
    filterKey: "Hatchback",
  },
  {
    id: "sedan",
    category: "Sedan",
    transmission: "Manual / Automatic",
    startingFrom: "₹1,499",
    upTo: "₹1,999",
    filterKey: "Sedan",
  },
  {
    id: "suv",
    category: "SUV",
    transmission: "Manual / Automatic",
    startingFrom: "₹1,999",
    upTo: "₹2,999",
    filterKey: "Compact SUV",
  },
  {
    id: "premium-luxury",
    category: "Premium / Luxury Cars",
    transmission: "Automatic",
    startingFrom: "₹2,999",
    upTo: "₹3,500",
    filterKey: "7-Seater",
  },
];

export const SELF_DRIVE_HIGHLIGHTS = [
  { id: "well-maintained", label: "Well Maintained Cars", icon: "ShieldCheck" },
  { id: "flexible-options", label: "Flexible Rental Options", icon: "Settings" },
  { id: "insurance-included", label: "Insurance Included", icon: "FileCheck2" },
  { id: "roadside-support", label: "24/7 Roadside Support", icon: "LifeBuoy" },
] as const;

export const DRIVER_STARTING_PRICE = "₹350/-";

export const DRIVER_TRIP_PACKAGES: DriverTripPackage[] = [
  {
    id: "short-duration",
    service: "Short Duration",
    subtitle: "Upto 2 Hours",
    startingFrom: "₹350",
    upTo: "₹500",
  },
  {
    id: "4-hours",
    service: "4 Hours",
    subtitle: "Within City",
    startingFrom: "₹500",
    upTo: "₹800",
  },
  {
    id: "8-hours",
    service: "8 Hours",
    subtitle: "Within City",
    startingFrom: "₹800",
    upTo: "₹1,200",
  },
  {
    id: "12-hours",
    service: "12 Hours",
    subtitle: "Within City",
    startingFrom: "₹1,200",
    upTo: "₹1,600",
  },
];

export const DRIVER_QUALITIES = [
  "3+ Years Driving Experience",
  "Manual & Automatic Cars Driving",
  "Hyderabad Twin Cities Route Knowledge",
  "Local & Outstation Services",
  "Professional, Punctual & Well Behaved",
] as const;

export const BRAND_PROMISE_ITEMS = [
  { id: "self-drive-freedom", label: "Self Drive Freedom", icon: "CarFront" },
  { id: "professional-drivers", label: "Professional Drivers", icon: "UserCheck" },
  { id: "safe-reliable", label: "Safe & Reliable", icon: "ShieldCheck" },
  { id: "affordable-pricing", label: "Affordable Pricing", icon: "Wallet" },
  { id: "support-247", label: "24/7 Customer Support", icon: "Headphones" },
] as const;

export const FOOTER_TRUST_BADGES = [
  { id: "area", label: "Hyderabad Twin Cities", icon: "MapPin" },
  { id: "customers", label: "Thousands of Happy Customers", icon: "Users" },
  { id: "quality", label: "Quality Service You Can Trust", icon: "Star" },
] as const;

export const WHY_CHOOSE_FEATURES = [
  {
    id: "experienced-drivers",
    title: "Experienced Drivers",
    description:
      "Skilled and professional drivers trained for city commutes and highway travel.",
    icon: "UserCheck",
  },
  {
    id: "safe-reliable",
    title: "Safe & Reliable Service",
    description:
      "Dependable transportation focused on safety, composure and passenger comfort.",
    icon: "ShieldCheck",
  },
  {
    id: "on-time",
    title: "On-Time Service",
    description:
      "Punctual handovers and driver arrivals built around your travel schedule.",
    icon: "Clock",
  },
  {
    id: "local-outstation",
    title: "Local & Outstation Availability",
    description:
      "Flexible hourly local packages and outstation driver services tailored to your route.",
    icon: "MapPin",
  },
  {
    id: "clean-comfortable",
    title: "Clean & Comfortable Vehicles",
    description:
      "Well-kept hatchbacks, compact SUVs, sedans and 7-seaters for every group size.",
    icon: "Sparkles",
  },
  {
    id: "convenient-booking",
    title: "Convenient Booking",
    description:
      "Direct WhatsApp inquiry with clear, upfront 24-hour and hourly pricing.",
    icon: "MessageCircle",
  },
] as const;
