import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Cog,
  ExternalLink,
  FileText,
  FlaskConical,
  Handshake,
  HelpCircle,
  Keyboard,
  Landmark,
  Languages,
  Laptop,
  Layers,
  Megaphone,
  MessageCircle,
  Monitor,
  PenTool,
  Phone,
  Plane,
  Share2,
  ShieldCheck,
  ShoppingBag,
  ShoppingBasket,
  ShoppingCart,
  Sparkles,
  Store,
  TrendingUp,
  Truck,
  Users,
  Video,
  Zap,
  LayoutGrid,
  Armchair,
  Car,
  MapPin,
  Maximize2,
  Shield,
  ThumbsUp,
  ChevronDown,
} from "lucide-react";
import { services, type ServiceDivision } from "@/content/services";
import { company } from "@/content/company";
import { siteUrl } from "@/lib/site";
import { MobileBottomActionDock } from "@/components/shared/marketing-sections";
import {
  ServicesIncludedSlider,
  ProcessAccordionCard,
  ServiceFaqAccordion,
} from "@/components/services/service-wireframe-sections";

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

function getSubServiceIcon(id: string) {
  switch (id) {
    case "company-formation": return <Users className="size-5 text-cyan-400" />;
    case "cr-licensing": return <FileText className="size-5 text-cyan-400" />;
    case "qatari-sponsorship": return <Handshake className="size-5 text-cyan-400" />;
    case "typing-pro-services": return <Keyboard className="size-5 text-cyan-400" />;
    case "translation-attestation": return <Languages className="size-5 text-cyan-400" />;
    case "bank-wps-assistance": return <Landmark className="size-5 text-cyan-400" />;
    case "auditing-bookkeeping": return <TrendingUp className="size-5 text-cyan-400" />;
    case "ecommerce-setup": return <ShoppingCart className="size-5 text-cyan-400" />;
    case "digital-marketing-seo": return <Megaphone className="size-5 text-cyan-400" />;
    case "content-ai-video": return <Video className="size-5 text-cyan-400" />;
    case "web-ecommerce-development": return <Laptop className="size-5 text-cyan-400" />;
    case "branding-graphic-design": return <PenTool className="size-5 text-cyan-400" />;
    case "social-media-management": return <Share2 className="size-5 text-cyan-400" />;
    case "digital-retainer-packages": return <Layers className="size-5 text-cyan-400" />;
    case "general-wholesale-trading": return <ShoppingBasket className="size-5 text-cyan-400" />;
    case "bulk-procurement-cargo": return <Truck className="size-5 text-cyan-400" />;
    case "department-lifestyle": return <ShoppingBag className="size-5 text-cyan-400" />;
    case "perfumes-fragrances": return <FlaskConical className="size-5 text-cyan-400" />;
    case "vehicle-spare-parts": return <Cog className="size-5 text-cyan-400" />;
    case "hypermarket-supply": return <Store className="size-5 text-cyan-400" />;
    case "facility-hospitality-management": return <Building2 className="size-5 text-cyan-400" />;
    case "cleaning-pest-control": return <Sparkles className="size-5 text-cyan-400" />;
    case "gypsum-glass-partitions": return <Layers className="size-5 text-cyan-400" />;
    case "electrical-plumbing": return <Zap className="size-5 text-cyan-400" />;
    case "floor-tiling-polishing": return <LayoutGrid className="size-5 text-cyan-400" />;
    case "property-maintenance-amc": return <Calendar className="size-5 text-cyan-400" />;
    case "mobile-car-wash": return <Car className="size-5 text-cyan-400" />;
    case "windshield-replacement": return <Maximize2 className="size-5 text-cyan-400" />;
    case "car-detailing-interior": return <Armchair className="size-5 text-cyan-400" />;
    case "onsite-auto-glass": return <MapPin className="size-5 text-cyan-400" />;
    case "auto-glass-repair": return <Shield className="size-5 text-cyan-400" />;
    case "corporate-fleet-care": return <Car className="size-5 text-cyan-400" />;
    case "qatar-tourist-visa-extension":
    case "saudi-multiple-entry-visa":
    case "saudi-visa-service":
    case "hayya-visa-service":
      return <Plane className="size-5 text-cyan-400" />;
    case "ecommerce-trading-supply":
      return <ShoppingCart className="size-5 text-cyan-400" />;
    case "bizlink-computer-center":
      return <Monitor className="size-5 text-cyan-400" />;
    default: return <Sparkles className="size-5 text-cyan-400" />;
  }
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.id,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  if (!service) return { title: "Service Not Found" };

  const canonicalUrl = new URL(`/services/${service.id}`, siteUrl).href;

  return {
    title: `${service.title} in Qatar · BizLink`,
    description: `${service.tagline} ${service.brochureIntro.slice(0, 140)}...`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${service.title} | BizLink Qatar`,
      description: service.tagline,
      url: canonicalUrl,
      siteName: "BizLink Qatar",
      images: [
        {
          url: service.brochureMainImage,
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
      type: "article",
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);

  if (!service) {
    notFound();
  }

  const currentIndex = services.findIndex((s) => s.id === slug);
  const prevService = currentIndex > 0 ? services[currentIndex - 1] : services[services.length - 1];
  const nextService = currentIndex < services.length - 1 ? services[currentIndex + 1] : services[0];

  const subServiceIcons = Object.fromEntries(
    service.subServices.map((sub) => [sub.id, getSubServiceIcon(sub.id)])
  );

  const divisionSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.brochureIntro,
    serviceType: service.description,
    url: new URL(`/services/${service.id}`, siteUrl).href,
    provider: {
      "@type": "LocalBusiness",
      name: company.name,
      telephone: "+97450091006",
      email: company.email,
    },
    areaServed: "Qatar",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title,
      itemListElement: service.subServices.map((sub) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: sub.title,
          description: sub.tagline,
        },
      })),
    },
  };

  return (
    <main id="main-content" className="min-h-screen bg-[#070B14] pb-24 md:pb-16 text-white selection:bg-cyan-500 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(divisionSchema) }}
      />

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 01: HERO — Full-width image with H1 and CTA button
         ═══════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="service-hero-title"
        style={{ paddingTop: "var(--site-navbar-height, 96px)" }}
        className="relative min-h-[64vh] sm:min-h-[72vh] flex flex-col justify-between overflow-hidden"
      >
        {/* Full-width Background Image */}
        <Image
          src={service.brochureMainImage}
          alt={service.title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/65 to-[#070B14]/35 pointer-events-none" />

        {/* Breadcrumb bar in normal flow below dynamic navbar height */}
        <div className="relative z-20 pt-4 sm:pt-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#070B14]/50 hover:bg-[#070B14]/70 px-4 py-2 text-xs sm:text-sm font-bold text-white backdrop-blur-md transition-all w-fit"
              >
                <ArrowLeft size={16} aria-hidden="true" className="text-cyan-400 group-hover:-translate-x-1 transition-transform" />
                <span>All Services</span>
              </Link>

              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/70">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                <ChevronRight size={13} aria-hidden="true" className="text-white/40" />
                <Link href="/services" className="hover:text-white transition-colors">Services</Link>
                <ChevronRight size={13} aria-hidden="true" className="text-white/40" />
                <span className="text-cyan-300 font-semibold">{service.name}</span>
              </nav>
            </div>
          </div>
        </div>

        {/* Hero content at bottom */}
        <div className="relative z-10 w-full pt-8 pb-12 sm:pb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-cyan-300 backdrop-blur-md">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  Division {service.number}
                </span>
              </div>

              <h1
                id="service-hero-title"
                className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-[1.08]"
              >
                {service.title}
              </h1>

              <p className="text-base sm:text-lg font-semibold text-cyan-300">
                {service.tagline}
              </p>

              <a
                href={`${company.whatsappUrl}?text=${encodeURIComponent(service.whatsappMessage)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0056B3] via-[#0088CE] to-[#00B4FF] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <MessageCircle size={18} aria-hidden="true" className="text-[#25D366]" />
                <span>Get Free Consultation</span>
              </a>
            </div>
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════════
          SECTION 02: SERVICE OVERVIEW — Card with intro, image & tags
         ═══════════════════════════════════════════════════════════════ */}
      <section aria-labelledby="service-overview-heading" className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0F1D30]/90 via-[#0B1B36]/80 to-[#070B14]/90 p-6 sm:p-10 shadow-xl backdrop-blur-xl overflow-hidden">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              {/* Left: Title, Small Image & Copy */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-black uppercase tracking-[0.2em] text-cyan-400">
                    Overview
                  </span>
                  <h2
                    id="service-overview-heading"
                    className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight"
                  >
                    {service.title}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-amber-400 uppercase tracking-wider">
                    &ldquo;{service.highlight}&rdquo;
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-start gap-5">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-2xl overflow-hidden border border-white/15 shadow-md">
                    <Image
                      src={service.brochureMainImage}
                      alt={`${service.name} overview`}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  </div>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {service.brochureIntro}
                  </p>
                </div>

                {/* Commitment callout */}
                <div className="rounded-2xl border border-cyan-400/20 bg-cyan-950/30 p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <ShieldCheck size={20} className="text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[11px] font-black uppercase tracking-wider text-cyan-300 block mb-1">
                        Our Commitment
                      </span>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {service.brochureCommitment}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tag row */}
                <div className="flex flex-wrap gap-2">
                  {service.items.slice(0, 6).map((item) => (
                    <span key={item} className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-slate-300">
                      {item}
                    </span>
                  ))}
                  {service.items.length > 6 && (
                    <a
                      href="#sub-services"
                      className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-[11px] font-bold text-cyan-300 hover:bg-cyan-400/20 transition-colors"
                    >
                      +{service.items.length - 6} more below
                    </a>
                  )}
                </div>
              </div>

              {/* Right: Big Image */}
              <div className="lg:col-span-5 relative">
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 shadow-xl">
                  <Image
                    src={service.imageCard}
                    alt={service.title}
                    fill
                    sizes="(min-width: 1024px) 500px, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 z-10">
                    <span className="rounded-full bg-[#070B14]/70 border border-white/15 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                      {service.name}
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════════
          SECTION 03: SERVICES INCLUDED — Carousel with unique photos
         ═══════════════════════════════════════════════════════════════ */}
      <ServicesIncludedSlider subServices={service.subServices} />


      {/* ═══════════════════════════════════════════════════════════════
          SECTION 04: PROCESS — Dark card, accordion steps left, image right
         ═══════════════════════════════════════════════════════════════ */}
      <ProcessAccordionCard
        title={service.name}
        image={service.brochureMainImage}
        process={service.process}
        whatsappUrl={`${company.whatsappUrl}?text=${encodeURIComponent(service.whatsappMessage)}`}
      />


      {/* ═══════════════════════════════════════════════════════════════
          SECTION 05: WHY IT MATTERS — Sticky title left, stacked cards right
         ═══════════════════════════════════════════════════════════════ */}
      <section
        id="sub-services"
        aria-labelledby="sub-services-heading"
        className="py-14 sm:py-20 bg-gradient-to-b from-[#070B14] to-[#091526]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

            {/* Left Sticky Title & Summary */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-cyan-400">
                Detailed Scope
              </span>
              <h2
                id="sub-services-heading"
                className="text-2xl sm:text-4xl font-black text-white leading-tight"
              >
                Sub-Services &amp; Deliverables
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Every service comes with clearly defined deliverables, compliance standards, and direct WhatsApp inquiry.
              </p>
              <div className="pt-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-cyan-300">
                  {service.subServices.length} Specialized Capabilities
                </span>
              </div>
            </div>

            {/* Right Stacked Cards */}
            <div className="lg:col-span-8 space-y-6">
              {service.subServices.map((sub, idx) => (
                <article
                  key={sub.id}
                  id={sub.id}
                  className="group rounded-3xl border border-white/10 bg-[#0F182A]/80 p-6 sm:p-8 hover:border-cyan-400/40 transition-all shadow-lg backdrop-blur-md"
                >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-cyan-400/15 border border-cyan-400/30 text-xs font-black text-cyan-300">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {sub.badge && (
                        <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 bg-amber-400/10 border border-amber-400/25 px-2.5 py-0.5 rounded-md">
                          {sub.badge}
                        </span>
                      )}
                      {sub.categoryGroup && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-200 bg-cyan-500/10 border border-cyan-400/25 px-2.5 py-0.5 rounded-md">
                          {sub.categoryGroup}
                        </span>
                      )}
                    </div>
                    <span className="flex size-11 items-center justify-center rounded-xl bg-cyan-950/70 border border-cyan-400/30 text-cyan-300 shrink-0">
                      {getSubServiceIcon(sub.id)}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-black text-white group-hover:text-cyan-300 transition-colors">
                    {sub.title}
                  </h3>
                  <p className="text-xs font-bold text-cyan-300 mt-1 uppercase tracking-wider">
                    {sub.tagline}
                  </p>

                  <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {sub.description}
                  </p>

                  {/* Optional Key Highlights / Features */}
                  {sub.highlights && sub.highlights.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {sub.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="inline-flex items-center rounded-full border border-cyan-400/25 bg-cyan-950/40 px-3 py-1 text-[11px] font-semibold text-cyan-200"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Deliverables */}
                  <div className="mt-5 pt-4 border-t border-white/10 space-y-2.5">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block mb-2">
                      Key Deliverables &amp; Scope:
                    </span>
                    {sub.deliverables.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-start gap-2.5 text-xs text-slate-200">
                        <CheckCircle2 size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Optional Required Documents & Process Steps */}
                  {(sub.requiredDocuments?.length || sub.processSteps?.length) && (
                    <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {sub.requiredDocuments && sub.requiredDocuments.length > 0 && (
                        <div className="rounded-2xl border border-amber-400/20 bg-amber-500/5 p-3.5">
                          <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 block mb-2">
                            Required Documents
                          </span>
                          <ul className="space-y-1.5 text-xs text-slate-200">
                            {sub.requiredDocuments.map((doc) => (
                              <li key={doc} className="flex items-start gap-2">
                                <FileText size={13} className="text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                                <span>{doc}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {sub.processSteps && sub.processSteps.length > 0 && (
                        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/5 p-3.5">
                          <span className="text-[10px] font-black uppercase tracking-wider text-cyan-300 block mb-2">
                            Processing Steps
                          </span>
                          <ol className="space-y-1.5 text-xs text-slate-200">
                            {sub.processSteps.map((stepText, stepIdx) => (
                              <li key={stepText} className="flex items-start gap-2">
                                <span className="font-mono text-[10px] font-bold text-cyan-400 mt-0.5 shrink-0">
                                  {stepIdx + 1}.
                                </span>
                                <span>{stepText}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Footer */}
                  <div className="mt-5 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    {sub.compliance ? (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
                        <ShieldCheck size={14} />
                        <span>{sub.compliance}</span>
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400">Direct Delivery in Doha</span>
                    )}

                    <a
                      href={`${company.whatsappUrl}?text=${encodeURIComponent(
                        `Hello BizLink Qatar, I am interested in your ${sub.title} under ${service.title}.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-cyan-300 hover:text-white transition-colors w-fit"
                    >
                      <span>Inquire via WhatsApp</span>
                      <ArrowRight size={13} />
                    </a>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════════
          SECTION 06: FAQ — Centered title, interactive accordion rows
         ═══════════════════════════════════════════════════════════════ */}
      <ServiceFaqAccordion faqs={service.faqs} />


      {/* ═══════════════════════════════════════════════════════════════
          SECTION 07: CTA BAND + NAVIGATION
         ═══════════════════════════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 bg-[#0B1B36] border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* CTA Block */}
          <div className="text-center max-w-2xl mx-auto space-y-6">
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Ready to Get Started?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Contact our team for a free consultation. We&apos;ll guide you through every step of {service.title.toLowerCase()} in Qatar.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`${company.whatsappUrl}?text=${encodeURIComponent(service.whatsappMessage)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0056B3] via-[#0088CE] to-[#00B4FF] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <MessageCircle size={18} className="text-[#25D366]" />
                <span>WhatsApp Consultation</span>
              </a>

              <a
                href={company.phones[0].href}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.07] px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all"
              >
                <Phone size={16} className="text-cyan-400" />
                <span>{company.phones[0].label}</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3.5 text-sm font-semibold text-slate-300 hover:text-white hover:border-white/30 transition-colors"
              >
                <span>Request Quotation</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Previous / Next Navigation */}
          <div className="mt-16 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href={`/services/${prevService.id}`}
              className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 hover:bg-white/[0.08] hover:border-cyan-400/40 transition-all flex items-center gap-4"
            >
              <ArrowLeft size={20} className="text-cyan-400 group-hover:-translate-x-1.5 transition-transform" />
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Previous · Division {prevService.number}
                </span>
                <span className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {prevService.title}
                </span>
              </div>
            </Link>

            <Link
              href={`/services/${nextService.id}`}
              className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 hover:bg-white/[0.08] hover:border-cyan-400/40 transition-all flex items-center justify-between gap-4 text-right"
            >
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Next · Division {nextService.number}
                </span>
                <span className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {nextService.title}
                </span>
              </div>
              <ArrowRight size={20} className="text-cyan-400 group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </div>

        </div>
      </section>

      {/* Mobile Action Dock */}
      <MobileBottomActionDock />
    </main>
  );
}
