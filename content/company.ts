const whatsappLabel = "+974 5009 1006";
const whatsappNumber = whatsappLabel.replace(/\D/g, "");
const whatsappBaseUrl = `https://wa.me/${whatsappNumber}`;

export const defaultWhatsappMessage = [
  "Hello Biz Link Qatar,",
  "",
  "I just visited your website and would like to know more about your services.",
  "",
  "Could you please share the details and assist me with my requirements?",
  "",
  "Thank you!",
].join("\n");

export function buildWhatsAppUrl(topicOrMessage?: string, replaceFullBody = false) {
  if (!topicOrMessage?.trim()) {
    return `${whatsappBaseUrl}?text=${encodeURIComponent(defaultWhatsappMessage)}`;
  }
  const body = replaceFullBody
    ? topicOrMessage.trim()
    : `${defaultWhatsappMessage}\n\nInquiry Topic: ${topicOrMessage.trim()}`;
  return `${whatsappBaseUrl}?text=${encodeURIComponent(body)}`;
}

export const company = {
  name: "BIZLINK TRADING AND CONTRACTING SERVICES WLL.",
  shortName: "BizLink Qatar",
  registration: "CR No. 206520",
  postBox: "Post Box No. 13710",
  group: "PATHAS GROUP OF COMPANIES",
  footprint: "QATAR • INDIA • UAE • CHINA",
  since: "2010",
  tagline: "ONE ROOF. MULTIPLE SOLUTIONS. ONE TRUSTED PARTNER.",
  slogan: "ALL BUSINESS SOLUTIONS UNDER ONE ROOF",
  subTagline: "One Roof. Multiple Solutions. One Trusted Partner.",
  intro:
    "BizLink Trading and Contracting Services WLL provides comprehensive enterprise and personal solutions across Business & Corporate, Digital & Creative, Trading & Supply, Facility Management, and Automotive Care in Qatar.",
  aboutSubhead: "Your Trusted Partner for Integrated Business Solutions in Qatar, UAE, and Global Markets",
  about:
    "BizLink Trading and Contracting Services W.L.L. is a diversified service provider in Qatar UAE and other parts of the world , offering business consultancy, trading, facility management, automotive and digital solutions. Part of Pathas Group of Companies, with operations across India, Qatar, UAE and China, we bring diverse expertise and reliable services under one roof.",
  aboutParagraph2:
    "Since 2010, we have been committed to simplifying business operations and delivering quality products and professional solutions to individuals and organizations.",
  email: "info@bizlinkqatar.com",
  supportEmail: "bizlink.qa@gmail.com",
  secondaryEmail: "bizlink.qatar@gmail.com",
  website: "www.bizlinkqatar.com",
  whatsappLabel,
  whatsappNumber,
  whatsappBaseUrl,
  defaultWhatsappMessage,
  whatsappQrImage: "/images/bizlink-whatsapp-qr.webp",
  whatsappUrl: `${whatsappBaseUrl}?text=${encodeURIComponent(defaultWhatsappMessage)}`,
  landline: "+974 4412 1001",
  phones: [
    { label: "+974 5009 1006", href: "tel:+97450091006", primary: true, note: "Hotline" },
    { label: "+974 7766 1037", href: "tel:+97477661037", primary: false, note: "Sales & Support" },
    { label: "+974 7008 1001", href: "tel:+97470081001", primary: false, note: "Corporate Desk" },
    { label: "+974 30003 916", href: "tel:+97430003916", primary: false, note: "Services Team" },
    { label: "+974 30003 821", href: "tel:+97430003821", primary: false, note: "Operations" },
    { label: "+974 559 29 821", href: "tel:+97455929821", primary: false, note: "Support" },
  ],
  socialUsername: "BizLink Services Qatar",
} as const;

export const featuredHighlights = [
  {
    id: "wps-payroll",
    eyebrow: "Corporate Compliance",
    title: "WPS & Payroll Services",
    summary:
      "Fully managed and outsourced Wage Protection System (WPS) & payroll handling, SIF file generation, and timely monthly salary compliance.",
    href: "/services/business-corporate#bank-wps-assistance",
  },
  {
    id: "bank-account-support",
    eyebrow: "Banking Facilitation",
    title: "Bank Account Opening Aid & Support",
    summary:
      "Personal & corporate account opening assistance from documentation to approval — fast, hassle-free, reliable end-to-end KYC guidance.",
    href: "/services/business-corporate#bank-wps-assistance",
  },
  {
    id: "visa-travel-services",
    eyebrow: "Mobility & Entry Permits",
    title: "Visa & Travel Services",
    summary:
      "Qatar Tourist Visa 1-Month Extension (30 more days), Saudi Multiple Entry & Visit/Business/Work Visas, and Hayya Visa documentation support.",
    href: "/services/business-corporate#qatar-tourist-visa-extension",
  },
  {
    id: "mobile-automotive",
    eyebrow: "Doorstep Fleet & Care",
    title: "Pathas Car Wash & Prime Glass",
    summary:
      "Pathas Mobile Car Wash (Any Where Any Time) alongside Prime Glass certified mobile windshield replacement across Doha.",
    href: "/services/automotive#mobile-car-wash",
  },
] as const;

export const principles = [
  {
    title: "Our Business Purpose",
    badge: "Purpose",
    body: "To bridge business opportunities and provide end-to-end solutions in trading, facility, automotive, digital and corporate services — making business simple, transparent, and seamless for clients and partners in Qatar.",
  },
  {
    title: "Our Vision",
    badge: "Vision",
    body: "To become a leading integrated business solutions provider, recognized for excellence, innovation and customer satisfaction across Qatar and international markets.",
  },
  {
    title: "Our Mission",
    badge: "Mission",
    body: "To deliver reliable, high-quality and affordable business solutions through professional expertise, innovative approaches and long-term customer relationships.",
  },
] as const;

export const values = [
  {
    title: "Integrity",
    description: "Transparency & Ethics across every transaction and government engagement.",
  },
  {
    title: "Quality",
    description: "Standard Excellence and rigorous quality compliance for all deliverables.",
  },
  {
    title: "Reliability",
    description: "Punctual & Accountable partnership you can depend on at every phase.",
  },
  {
    title: "Innovation",
    description: "Forward Systems, AI-powered digital media, and modern workflows.",
  },
  {
    title: "Customer Focus",
    description: "Client-Centric Success tailored to your exact business objectives.",
  },
] as const;

export const sisterConcerns = [
  {
    name: "PATHAS GALLERY",
    arabicName: "",
    tagline: "LIVE ON FASHION",
    since: "SINCE 2010",
    location: "SAFARI MALL, ABU HAMOUR, DOHA QATAR",
    category: "Fashion & Lifestyle Retail",
    badgeColor: "from-amber-500 to-orange-600",
    image: "/images/sister-companies/pathas-gallery-bg.webp",
    logo: "/images/sister-companies/pathas-gallery-logo.webp",
    description: "Premium fashion, designer garments, and lifestyle apparel showroom serving Qatar since 2010.",
  },
  {
    name: "aapco Limousine W.L.L",
    arabicName: "ابكو ليموزين ذ.م.م",
    tagline: "EXECUTIVE & CHAUFFEUR TRANSPORT",
    since: "",
    location: "SOUQ NAIF, EAST INDUSTRIAL ROAD, AIN KHALID, DOHA QATAR",
    category: "Luxury Mobility & Limousine",
    badgeColor: "from-orange-500 to-red-600",
    image: "/images/sister-companies/aapco-limousine-bg.webp",
    logo: "/images/sister-companies/aapco-limousine-logo.webp",
    description: "VIP executive chauffeur, luxury fleet mobility, and corporate transfer solutions across Qatar.",
  },
  {
    name: "PATHAS IMPORTS & SERVICES",
    arabicName: "",
    tagline: "GLOBAL SOURCING & TRADE",
    since: "SINCE 2010",
    location: "SOUQ NAIF, EAST INDUSTRIAL ROAD, AIN KHALID, DOHA QATAR",
    category: "Import, Export & Logistics",
    badgeColor: "from-blue-600 to-cyan-600",
    image: "/images/sister-companies/pathas-imports-bg.webp",
    logo: "/images/sister-companies/pathas-imports-logo.webp",
    description: "International trading, global procurement, cargo logistics, and supply distribution network.",
  },
] as const;

export const reasons = [
  {
    title: "Integrated Single Point of Contact",
    tagline: "One Roof Accountability",
    body: "Eliminate multiple fragmented vendors. Access 35+ professional corporate, facility, automotive, and creative services through a single trusted partner.",
    image: "/images/about/luxury_boardroom_skyline.webp",
    stat: "35+ Services",
  },
  {
    title: "Complete Regulatory & WPS Compliance",
    tagline: "Full Qatar Legal Standing",
    body: "CR No. 206520 with direct liaison to Qatari ministries, MOFA, embassies, labor departments, and certified WPS wage protection systems.",
    image: "/images/about/doha-corporate.webp",
    stat: "100% Compliant",
  },
  {
    title: "Proven Regional Strength Since 2010",
    tagline: "Pathas Group Network",
    body: "Backed by the multi-country logistics, sourcing, and trade capabilities of Pathas Group of Companies across Qatar, India, UAE, and China.",
    image: "/images/about/executive_handshake_bg.webp",
    stat: "4 Global Hubs",
  },
] as const;

export const branches = [
  {
    id: "head-office",
    title: "Head Office",
    role: "Corporate Headquarters & Management",
    lines: [
      "Building #43, Zone #56, Street # 100",
      "Souq Naif, East Industrial Area Road",
      "Ain Khalid, Doha, Qatar",
    ],
    zone: "Zone #56, Street # 100",
    building: "Building #43, Souq Naif",
    coordinates: "25.2150, 51.4480",
    dms: "25°12'54.0\"N 51°26'52.8\"E",
    mapsQuery: "Building 43, Street 100, Souq Naif, East Industrial Area Road, Ain Khalid, Doha, Qatar",
    mapEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=51.4340%2C25.2060%2C51.4620%2C25.2240&layer=mapnik&marker=25.2150%2C51.4480",
    mapsDirectUrl:
      "https://www.google.com/maps/search/?api=1&query=Building+43+Street+100+Souq+Naif+Ain+Khalid+Doha+Qatar",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Building+43+Street+100+Souq+Naif+East+Industrial+Area+Road+Ain+Khalid+Doha+Qatar",
  },
  {
    id: "typing-centre",
    title: "Typing Centre",
    role: "Government Documentation & PRO Center",
    lines: [
      "Building # 28, Unit # 7, Zone # 22, Street # 342",
      "Al Jazeera Street, Main Road, Bin Mahmoud",
      "Doha, Qatar (Post Box # 13710)",
    ],
    zone: "Zone # 22, Street # 342",
    building: "Building # 28, Unit # 7, Al Jazeera Street, Main Road",
    coordinates: "25.284164, 51.513042",
    dms: "25°17'03.0\"N 51°30'47.0\"E",
    mapsQuery: "25.284164,51.513042",
    mapEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=51.506042%2C25.279664%2C51.520042%2C25.288664&layer=mapnik&marker=25.284164%2C51.513042",
    mapsDirectUrl:
      "https://www.google.com/maps/search/?api=1&query=25.284164%2C51.513042",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=25.284164%2C51.513042",
  },
] as const;
