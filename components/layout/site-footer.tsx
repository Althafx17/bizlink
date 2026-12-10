import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { company, branches } from "@/content/company";
import { SocialLinks } from "@/components/layout/social-links";
import { WhatsAppQrCard } from "@/components/shared/whatsapp-qr-card";

export function SiteFooter() {
  return (
    <footer className="relative bg-[#050B14] text-white overflow-hidden border-t border-[#23384E]">
      {/* Decorative Top Multi-Color Accent Gradient */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 shadow-[0_0_15px_rgba(56,189,248,0.5)]"
      />

      {/* Ambient Aurora Glow in Footer */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 size-[320px] rounded-full bg-cyan-500/15 blur-[120px]" />
        <div className="absolute -bottom-20 -right-20 size-[320px] rounded-full bg-violet-600/15 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        {/* Featured social media links above the footer content */}
        <section
          aria-labelledby="footer-social-heading"
          className="mb-12 rounded-3xl border border-cyan-400/20 bg-gradient-to-r from-cyan-950/45 via-[#0d1c33]/80 to-indigo-950/45 p-5 shadow-[0_16px_45px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.12)] sm:p-7"
        >
          <div className="mb-5 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.28em] text-cyan-300">Stay Connected</p>
            <h2 id="footer-social-heading" className="mt-2 text-xl font-black text-white sm:text-2xl">
              Follow BizLink Qatar
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-sky-100/70 sm:text-sm">
              Follow our latest business updates, creative work, trading solutions, and service announcements.
            </p>
          </div>
          <SocialLinks featured />
        </section>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Col 1: Brand & Identity */}
          <div className="lg:col-span-3">
            <Link
              href="/"
              aria-label="BizLink Qatar Home - Trading & Contracting Services WLL"
              className="inline-flex items-center gap-3 group"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-white p-2 shadow-md">
                <Image
                  src="/images/bizlink-logo-transparent-1.webp"
                  alt="BizLink Logo"
                  width={90}
                  height={90}
                  className="size-8 object-contain"
                />
              </span>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight text-white">
                  BizLink<span className="text-[#0088CE]">.</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-sky-300">
                  Trading & Contracting Services WLL
                </span>
              </div>
            </Link>

            <p className="mt-4 text-xs sm:text-sm text-sky-100/80 leading-relaxed max-w-sm">
              {company.subTagline} Integrated solutions under Pathas Group of Companies (Qatar, India, UAE, China) serving Doha with corporate, visa, trading, facility, automotive, and creative services.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-sky-200">
              <span className="rounded-full bg-white/10 px-3 py-1">
                {company.registration}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1">
                {company.postBox}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1">
                Founded {company.since}
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0088CE]">
              Quick Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link
                  href="/"
                  className="text-sky-100/80 hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sky-100/80 hover:text-white transition-colors"
                >
                  About BizLink & Group
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sky-100/80 hover:text-white transition-colors"
                >
                  Our 5 Core Divisions
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sky-100/80 hover:text-white transition-colors"
                >
                  Branches & Contact
                </Link>
              </li>
              <li><Link href="/privacy" className="text-sky-100/80 hover:text-white">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Col 3: Direct Contacts & Addresses */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0088CE]">
              Doha Headquarters & Contact
            </h3>
            <ul className="mt-4 space-y-3 text-xs sm:text-sm">
              <li className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <Phone size={15} className="text-[#0088CE] shrink-0" aria-hidden="true" />
                <a
                  href="tel:+97477661037"
                  className="text-sky-100/90 hover:text-white font-bold"
                >
                  +974 7766 1037
                </a>
                <span className="text-white/30">|</span>
                <a
                  href="tel:+97450091006"
                  className="text-sky-100/90 hover:text-white font-bold"
                >
                  +974 5009 1006
                </a>
                <span className="text-white/30">|</span>
                <a
                  href="tel:+97470081001"
                  className="text-sky-100/90 hover:text-white font-bold"
                >
                  +974 7008 1001
                </a>
              </li>

              <li className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <Mail size={15} className="text-[#0088CE] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${company.email}`}
                  className="text-sky-100/90 hover:text-white font-medium"
                >
                  {company.email}
                </a>
                <span className="text-white/30">|</span>
                <a
                  href={`mailto:${company.supportEmail}`}
                  className="text-sky-100/85 hover:text-white font-medium"
                >
                  {company.supportEmail}
                </a>
              </li>

              <li className="flex items-start gap-2 pt-1">
                <MapPin size={15} className="text-[#0088CE] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-xs text-sky-100/80 leading-relaxed">
                  <p className="font-bold text-white">Head Office (Ain Khalid):</p>
                  <p>Bldg #43, Zone #56, St #100, Souq Naif, Ain Khalid, Doha</p>
                  <p className="font-bold text-white mt-1.5">Typing &amp; PRO Centre (Bin Mahmoud):</p>
                  <p>Bldg # 28, Unit # 7, Zone # 22, St # 342, Al Jazeera St, Main Road, Bin Mahmoud (Post Box # 13710)</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Col 4: WhatsApp Business QR Code */}
          <div className="lg:col-span-3 flex flex-col">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0088CE] mb-4">
              WhatsApp Direct
            </h3>
            <WhatsAppQrCard variant="footer" className="w-full sm:w-auto" />
          </div>
        </div>

        {/* Category Band from Flyer */}
        <div className="mt-10 rounded-2xl bg-white/5 py-3 px-4 text-center text-[10px] sm:text-xs font-black uppercase tracking-widest text-sky-200 border border-white/10">
          BUSINESS & CORPORATE · DIGITAL & CREATIVE · TRADING & SUPPLY · FACILITY MANAGEMENT · AUTOMOTIVE CARE
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-sky-200/70">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
