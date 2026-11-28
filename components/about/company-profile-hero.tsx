import Image from "next/image";
import { ArrowDown, Download, Globe2 } from "lucide-react";
import { company } from "@/content/company";

interface CompanyProfileHeroProps {
  imageSrc?: string;
}

export function CompanyProfileHero({
  imageSrc = "/images/doha-daytime.webp",
}: CompanyProfileHeroProps) {
  return (
    <section
      id="profile-cover"
      aria-labelledby="about-hero-heading"
      style={{ paddingTop: "var(--site-navbar-height, 96px)" }}
      className="relative overflow-hidden bg-[#071525] border-b border-[#23384E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Editorial Corporate Typography & Verified Credentials */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 rounded-md border border-[#23384E] bg-[#0D2038] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#22D3EE]">
              <span>Corporate Profile · {company.registration} · Est. {company.since}</span>
            </div>

            <div className="space-y-2">
              <h1
                id="about-hero-heading"
                className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#F8FAFC] leading-[1.06]"
              >
                COMPANY PROFILE
              </h1>
              <p className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#22D3EE]">
                {company.name}
              </p>
            </div>

            <p className="text-sm sm:text-base lg:text-lg text-[#A8B6C7] leading-relaxed max-w-xl">
              An established integrated enterprise under {company.group.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}, delivering excellence across corporate operations, industrial supply, facility engineering, and digital systems.
            </p>

            {/* Geographic Corridor Presence */}
            <div className="inline-flex items-center gap-2.5 rounded-lg border border-[#23384E] bg-[#0A101D] px-4 py-2 text-xs font-bold tracking-[0.18em] text-[#F8FAFC]">
              <Globe2 size={15} className="text-[#22D3EE] shrink-0" aria-hidden="true" />
              <span>{company.footprint}</span>
            </div>

            {/* Action CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#about"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#087FC9] hover:bg-[#0990E3] px-6 py-3 text-sm font-bold uppercase tracking-wider text-[#F8FAFC] transition-colors cursor-pointer"
              >
                <span>Explore Overview</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>

              <a
                href={`${company.whatsappUrl}?text=${encodeURIComponent(
                  "Hello BizLink Qatar, please send me your Official Company Profile PDF."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#23384E] bg-[#0D2038] hover:border-[#22D3EE]/50 px-6 py-3 text-sm font-bold uppercase tracking-wider text-[#F8FAFC] transition-colors"
              >
                <Download size={15} className="text-[#22D3EE]" aria-hidden="true" />
                <span>Get Profile PDF</span>
              </a>
            </div>
          </div>

          {/* RIGHT: Doha Skyline Architectural Photography with Natural Dark Navy Blend */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#23384E] bg-[#0A101D] shadow-2xl">
              <Image
                src={imageSrc}
                alt="Doha Corporate Architecture and Commercial Skyline — BizLink Qatar"
                fill
                priority
                sizes="(min-width: 1024px) 580px, 100vw"
                className="object-cover object-center"
              />
              {/* Natural dark navy edge blending */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-[#071525]/85 via-[#071525]/20 to-transparent pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#071525]/70 to-transparent pointer-events-none"
              />

              {/* Subtle Architectural Caption Bar */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-lg border border-[#23384E] bg-[#071525]/90 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#22D3EE]">
                    Doha Corporate Hub
                  </p>
                  <p className="text-xs font-semibold text-[#F8FAFC]">
                    Ain Khalid Head Office &amp; Bin Mahmoud Desk
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-[#A8B6C7] shrink-0">
                  {company.registration}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CompanyProfileHero;
