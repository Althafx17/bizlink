"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Clock,
  Compass,
  Globe2,
  Handshake,
  Lightbulb,
  MapPin,
  Phone,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import {
  branches,
  company,
  principles,
  reasons,
  sisterConcerns,
} from "@/content/company";

/* Distinct, non-overlapping corporate photography for the 3 Why-Partner cards */
const partnerCardPhotos = [
  "/images/about/luxury_boardroom_skyline.webp",
  "/images/about/doha-corporate.webp",
  "/images/about/trading-hub.webp",
] as const;

/* ═══════════════════════════════════════════════════════════════════════════
   PHASE 4: ABOUT BIZLINK (Editorial Two-Column Introduction)
   ═══════════════════════════════════════════════════════════════════════════ */
export function AboutIntroductionSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-intro-heading"
      className="scroll-mt-20 py-16 sm:py-24 bg-[#0D2038] border-b border-[#23384E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Structured Corporate Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#22D3EE]">
              ABOUT BIZLINK
            </p>
            <h2
              id="about-intro-heading"
              className="text-3xl sm:text-4xl font-black tracking-tight text-[#F8FAFC]"
            >
              About BizLink
            </h2>
            <p className="text-base sm:text-lg font-bold text-[#22D3EE] leading-snug">
              {company.aboutSubhead}
            </p>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#A8B6C7] max-w-2xl">
              <p>{company.about}</p>
              <p>{company.aboutParagraph2}</p>
            </div>

            {/* Verified Credential Tags */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#F8FAFC]">
              <span className="rounded-md border border-[#23384E] bg-[#071525] px-3.5 py-1.5">
                Founded {company.since}
              </span>
              <span className="rounded-md border border-[#23384E] bg-[#071525] px-3.5 py-1.5">
                {company.registration}
              </span>
              <span className="rounded-md border border-[#23384E] bg-[#071525] px-3.5 py-1.5">
                Pathas Group of Companies
              </span>
              <span className="rounded-md border border-[#22D3EE]/35 bg-[#12344A] px-3.5 py-1.5 text-[#22D3EE] tracking-wider uppercase">
                {company.footprint}
              </span>
            </div>
          </div>

          {/* RIGHT: Corporate Interior Photography + Verified Profile Summary */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#23384E] bg-[#071525]">
              <Image
                src="/images/about/interior-main.webp"
                alt="BizLink Corporate Executive Office Environment"
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071525]/60 via-transparent to-transparent pointer-events-none"
              />
            </div>

            {/* Corporate Fact Panel */}
            <div className="rounded-xl border border-[#23384E] bg-[#071525] p-5 grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="block text-[#A8B6C7] uppercase tracking-wider text-[10px] font-bold">
                  Legal Registration
                </span>
                <span className="mt-1 block font-bold text-[#F8FAFC]">
                  {company.registration} · {company.postBox}
                </span>
              </div>
              <div>
                <span className="block text-[#A8B6C7] uppercase tracking-wider text-[10px] font-bold">
                  Corporate Group
                </span>
                <span className="mt-1 block font-bold text-[#F8FAFC]">
                  Pathas Group
                </span>
              </div>
              <div>
                <span className="block text-[#A8B6C7] uppercase tracking-wider text-[10px] font-bold">
                  Regional Corridors
                </span>
                <span className="mt-1 block font-bold text-[#22D3EE]">
                  Qatar, India, UAE, China
                </span>
              </div>
              <div>
                <span className="block text-[#A8B6C7] uppercase tracking-wider text-[10px] font-bold">
                  Operational Since
                </span>
                <span className="mt-1 block font-bold text-[#F8FAFC]">
                  {company.since} in Doha
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PHASE 5: VISION AND MISSION (Two Balanced Editorial Panels)
   ═══════════════════════════════════════════════════════════════════════════ */
export function AboutVisionMissionSection() {
  return (
    <section
      aria-labelledby="vision-mission-heading"
      className="py-16 sm:py-20 bg-[#071525] border-b border-[#23384E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#22D3EE]">
            Strategic Direction
          </p>
          <h2
            id="vision-mission-heading"
            className="mt-2 text-2xl sm:text-4xl font-black text-[#F8FAFC]"
          >
            Vision, Mission &amp; Purpose
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#A8B6C7] leading-relaxed">
            {principles[0].body}
          </p>
        </div>

        {/* Two Large Editorial Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Our Vision */}
          <article className="group relative overflow-hidden rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-[#12344A] via-[#0D2038] to-[#071525] p-7 sm:p-9 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[#23384E] pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-lg border border-[#23384E] bg-[#12344A] text-[#22D3EE]">
                    <Compass size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-widest text-[#22D3EE]">
                      Guiding Direction
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-[#F8FAFC]">
                      {principles[1].title}
                    </h3>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-[#A8B6C7]">01</span>
              </div>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#F8FAFC]/90 font-medium">
                {principles[1].body}
              </p>
            </div>
          </article>

          {/* Our Mission */}
          <article className="group relative overflow-hidden rounded-3xl border border-blue-400/25 bg-gradient-to-br from-[#0E2242] via-[#12344A]/80 to-[#071525] p-7 sm:p-9 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[#23384E] pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-lg border border-[#23384E] bg-[#0D2038] text-[#22D3EE]">
                    <Target size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-widest text-[#22D3EE]">
                      Execution Focus
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-[#F8FAFC]">
                      {principles[2].title}
                    </h3>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-[#A8B6C7]">02</span>
              </div>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#F8FAFC]/90 font-medium">
                {principles[2].body}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PHASE 6: FIVE CORE VALUES (Five Equal Content Columns)
   ═══════════════════════════════════════════════════════════════════════════ */
export function AboutCoreValuesSection() {
  const coreValues = [
    {
      icon: ShieldCheck,
      title: "Integrity",
      description: "Transparency & Ethics",
    },
    {
      icon: Award,
      title: "Quality",
      description: "Standard Excellence",
    },
    {
      icon: Handshake,
      title: "Reliability",
      description: "Punctual & Accountable",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Forward Systems",
    },
    {
      icon: Users,
      title: "Customer Focus",
      description: "Client-Centric Success",
    },
  ] as const;

  return (
    <section
      aria-labelledby="core-values-heading"
      className="py-16 sm:py-20 bg-[#0A101D] border-b border-[#23384E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#22D3EE]">
            Foundational Principles
          </p>
          <h2
            id="core-values-heading"
            className="mt-2 text-2xl sm:text-4xl font-black text-[#F8FAFC]"
          >
            Our 5 Core Values
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {coreValues.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="group relative overflow-hidden hover-shimmer-effect rounded-2xl border border-[#23384E] bg-gradient-to-br from-[#12344A]/90 to-[#071525] p-6 flex flex-col justify-between shadow-lg hover:-translate-y-1 hover:border-[#22D3EE]/55"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex size-10 items-center justify-center rounded-lg border border-[#23384E] bg-[#071525] text-[#22D3EE]">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-mono font-bold text-[#A8B6C7]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#F8FAFC]">
                    {val.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#A8B6C7] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PHASE 7: SISTER COMPANIES (International Group Portfolio Layout)
   ═══════════════════════════════════════════════════════════════════════════ */
export function AboutSisterCompaniesSection() {
  return (
    <section
      aria-labelledby="sister-companies-heading"
      className="py-16 sm:py-24 bg-[#071525] border-b border-[#23384E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#22D3EE]">
              {company.group}
            </p>
            <h2
              id="sister-companies-heading"
              className="mt-2 text-2xl sm:text-4xl font-black text-[#F8FAFC]"
            >
              Our Sister Concern Companies
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#A8B6C7]">
              Established Presence Across Qatar — integrated affiliates supporting retail, executive transport, and global sourcing.
            </p>
          </div>
          <span className="rounded-md border border-[#23384E] bg-[#0D2038] px-4 py-2 text-xs font-bold text-[#A8B6C7] w-fit">
            Group Portfolio · 3 Sister Entities
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sisterConcerns.map((sister) => (
            <article
              key={sister.name}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#23384E] bg-[#0D2038] hover:border-[#22D3EE]/45 transition-colors"
            >
              <div>
                {/* Clean Top 16:9 Architectural / Facility Photo */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A101D] border-b border-[#23384E]">
                  <Image
                    src={sister.image}
                    alt={`${sister.name} — ${sister.category}`}
                    fill
                    sizes="(min-width: 768px) 380px, 100vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D2038]/65 via-transparent to-transparent pointer-events-none"
                  />
                  {sister.since && (
                    <span className="absolute top-3 right-3 rounded-md border border-[#23384E] bg-[#071525]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#22D3EE]">
                      {sister.since}
                    </span>
                  )}
                </div>

                {/* Company Identity & Copy */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-24 shrink-0 rounded-md bg-white p-1 overflow-hidden">
                      <Image
                        src={sister.logo}
                        alt={`${sister.name} Logo`}
                        fill
                        sizes="96px"
                        className="object-contain p-0.5"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#22D3EE] truncate">
                        {sister.category}
                      </span>
                      <span className="block text-xs font-semibold text-[#A8B6C7] truncate">
                        {sister.tagline}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-black text-[#F8FAFC]">
                      {sister.name}
                    </h3>
                    {sister.arabicName && (
                      <p className="text-xs font-bold text-[#A8B6C7] mt-0.5" dir="rtl">
                        {sister.arabicName}
                      </p>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-[#A8B6C7] leading-relaxed">
                    {sister.description}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[#23384E] bg-[#071525]/50 flex items-start gap-2 text-xs text-[#A8B6C7]">
                <MapPin size={14} className="shrink-0 text-[#22D3EE] mt-0.5" aria-hidden="true" />
                <span className="leading-snug">{sister.location}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PHASE 8 & 9: INTERNATIONAL NETWORK + VERIFIED COMPANY FACTS STRIP
   ═══════════════════════════════════════════════════════════════════════════ */
export function AboutInternationalNetworkSection() {
  const hubs = [
    {
      country: "Qatar",
      role: "Corporate Headquarters & GCC Operations",
      detail: "Ain Khalid Head Office & Bin Mahmoud Centre",
    },
    {
      country: "UAE",
      role: "Regional Trade & Commercial Corridor",
      detail: "Logistics & Gulf Distribution Hub",
    },
    {
      country: "India",
      role: "International Sourcing & Coordination",
      detail: "Manufacturing & Talent Network",
    },
    {
      country: "China",
      role: "Global Procurement & Factory Audit",
      detail: "Industrial & Wholesale Supply Chain",
    },
  ] as const;

  const factsStrip = [
    { label: "Pathas Group", value: `Since ${company.since}` },
    { label: company.registration, value: "MOCI Licensed" },
    { label: "35+ Services", value: "Under One Roof" },
    { label: "Global Footprint", value: "Qatar · UAE · India · China" },
    { label: "Compliance", value: "ISO & WPS Ready" },
  ] as const;

  return (
    <section
      aria-labelledby="international-network-heading"
      className="py-16 sm:py-20 bg-[#0A101D] border-b border-[#23384E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Phase 8: International Presence Panel with Subtle Corridor Map */}
        <div className="relative overflow-hidden rounded-xl border border-[#23384E] bg-[#071525] p-6 sm:p-10">
          {/* Subtle restrained regional vector network lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 320"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
            preserveAspectRatio="xMidYMid slice"
          >
            <path
              d="M210,165 Q310,130 390,155 T630,135"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
            <path
              d="M210,165 Q300,210 470,195 T630,135"
              fill="none"
              stroke="#087FC9"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
            <circle cx="210" cy="165" r="5" fill="#22D3EE" />
            <circle cx="275" cy="175" r="4" fill="#22D3EE" />
            <circle cx="470" cy="195" r="4" fill="#22D3EE" />
            <circle cx="630" cy="135" r="4" fill="#22D3EE" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#22D3EE]">
                <Globe2 size={16} aria-hidden="true" />
                <span>International Network</span>
              </div>
              <h2
                id="international-network-heading"
                className="text-2xl sm:text-4xl font-black text-[#F8FAFC]"
              >
                {company.group}
              </h2>
              <p className="text-sm font-bold tracking-wider text-[#22D3EE]">
                {company.footprint}
              </p>
              <p className="text-sm text-[#A8B6C7] leading-relaxed">
                Established {company.since} · 15+ Years Experience bridging Qatar enterprises with trusted trade, logistics, and operational offices across India, UAE, and China.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {hubs.map((hub) => (
                <div
                  key={hub.country}
                  className="rounded-lg border border-[#23384E] bg-[#0D2038]/85 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-black text-[#F8FAFC]">
                      {hub.country}
                    </span>
                    <span className="rounded bg-[#12344A] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#22D3EE]">
                      Active Hub
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-[#F8FAFC]/90">
                    {hub.role}
                  </p>
                  <p className="mt-1 text-xs text-[#A8B6C7]">{hub.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Phase 9: Clean Corporate Facts & Statistics Strip */}
        <div
          aria-label="Key company facts"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-[#23384E] rounded-xl bg-[#0D2038]/60 divide-y sm:divide-y-0 sm:divide-x divide-[#23384E]"
        >
          {factsStrip.map((fact) => (
            <div key={fact.label} className="px-5 py-4">
              <p className="text-sm sm:text-base font-black text-[#F8FAFC]">
                {fact.label}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#22D3EE]">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PHASE 10: WHY PARTNER WITH BIZLINK (No Duplicate Headers/Text)
   ═══════════════════════════════════════════════════════════════════════════ */
export function AboutWhyPartnerSection() {
  return (
    <section
      aria-labelledby="why-partner-heading"
      className="py-16 sm:py-24 bg-[#0D2038] border-b border-[#23384E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: Single Consolidated Title, Intro & CTA */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#22D3EE]">
              ENTERPRISE VALUE
            </p>
            <h2
              id="why-partner-heading"
              className="text-3xl sm:text-4xl font-black text-[#F8FAFC] leading-tight"
            >
              Why Partner With BizLink?
            </h2>
            <p className="text-sm sm:text-base text-[#A8B6C7] leading-relaxed">
              One partner, multiple solutions, endless possibilities. Here is why organizations across Qatar choose us.
            </p>

            <div className="rounded-lg border border-[#23384E] bg-[#071525] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#22D3EE]">
              {company.slogan}
            </div>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#087FC9] hover:bg-[#0990E3] px-6 py-2.5 text-sm font-bold text-[#F8FAFC] transition-colors"
              >
                <span>Connect With Our Desk</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* RIGHT: Three Balanced Editorial Benefit Panels with Unique Corporate Photos */}
          <div className="lg:col-span-8 space-y-5">
            {reasons.map((reason, idx) => (
              <article
                key={reason.title}
                className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center rounded-xl border border-[#23384E] bg-[#071525] p-5 hover:border-[#22D3EE]/45 transition-colors"
              >
                <div className="sm:col-span-4">
                  <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#23384E] bg-[#0A101D]">
                    <Image
                      src={partnerCardPhotos[idx] ?? reason.image}
                      alt={reason.title}
                      fill
                      sizes="(min-width: 640px) 220px, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="sm:col-span-8 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#22D3EE]">
                      0{idx + 1} · {reason.tagline}
                    </span>
                    <span className="rounded border border-[#23384E] bg-[#0D2038] px-2.5 py-0.5 text-xs font-bold text-[#F8FAFC]">
                      {reason.stat}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC]">
                    {reason.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#A8B6C7] leading-relaxed">
                    {reason.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PHASE 11: VISIT OUR DOHA OFFICES (Tabs, Address, Directions & Map)
   ═══════════════════════════════════════════════════════════════════════════ */
export function AboutOfficesSection() {
  const [selectedBranchId, setSelectedBranchId] = useState<string>("typing-centre");
  const activeBranch =
    branches.find((b) => b.id === selectedBranchId) ?? branches[0];

  return (
    <section
      id="offices-map"
      aria-labelledby="about-offices-heading"
      className="scroll-mt-20 py-16 sm:py-24 bg-[#071525] border-b border-[#23384E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#22D3EE]">
              Two Locations · Same Commitment
            </p>
            <h2
              id="about-offices-heading"
              className="mt-2 text-2xl sm:text-4xl font-black text-[#F8FAFC]"
            >
              Visit Our Doha Offices
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#A8B6C7]">
              Directly accessible in Ain Khalid (Head Office) and Bin Mahmoud (Typing Centre). Walk in or schedule a meeting.
            </p>
          </div>

          {/* Functional Branch Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Doha Office Locations"
            className="inline-flex rounded-lg border border-[#23384E] bg-[#0D2038] p-1 w-fit"
          >
            {branches.map((b) => {
              const isActive = b.id === activeBranch.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedBranchId(b.id)}
                  className={`min-h-[44px] rounded-md px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#087FC9] text-[#F8FAFC]"
                      : "text-[#A8B6C7] hover:text-[#F8FAFC]"
                  }`}
                >
                  {b.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Office Details Panel */}
          <div className="lg:col-span-5 rounded-xl border border-[#23384E] bg-[#0D2038] p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <span className="inline-block rounded border border-[#23384E] bg-[#12344A] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#22D3EE]">
                  {activeBranch.role}
                </span>
                <h3 className="mt-3 text-xl sm:text-2xl font-black text-[#F8FAFC]">
                  {activeBranch.title}
                </h3>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#23384E] bg-[#071525] text-[#22D3EE]">
                  <MapPin size={17} aria-hidden="true" />
                </span>
                <address className="text-xs sm:text-sm leading-relaxed text-[#A8B6C7] not-italic">
                  {activeBranch.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <span className="mt-1.5 inline-block font-mono text-[11px] font-semibold text-[#22D3EE]">
                    GPS: {activeBranch.coordinates} ({activeBranch.dms})
                  </span>
                </address>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#23384E] bg-[#071525] text-[#22D3EE]">
                  <Clock size={17} aria-hidden="true" />
                </span>
                <div className="text-xs sm:text-sm text-[#A8B6C7]">
                  <p className="font-bold text-[#F8FAFC]">Business Hours</p>
                  <p>Saturday – Thursday: 8:00 AM – 7:00 PM</p>
                  <p className="text-[11px] text-[#A8B6C7]/80">
                    Friday: Closed / On-Call Support
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#23384E] flex flex-wrap gap-3">
              <a
                href={activeBranch.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#087FC9] hover:bg-[#0990E3] px-5 py-2.5 text-xs font-bold text-[#F8FAFC] transition-colors"
              >
                <MapPin size={14} aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#23384E] bg-[#071525] hover:border-[#22D3EE]/50 px-5 py-2.5 text-xs font-bold text-[#F8FAFC] transition-colors"
              >
                <span>Contact Office</span>
              </Link>

              <a
                href="tel:+97450091006"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#23384E] bg-[#071525] hover:border-[#22D3EE]/50 px-4 py-2.5 text-xs font-bold text-[#22D3EE] transition-colors"
              >
                <Phone size={14} aria-hidden="true" />
                <span>+974 5009 1006</span>
              </a>
            </div>
          </div>

          {/* Interactive Map Embed */}
          <div className="lg:col-span-7 overflow-hidden rounded-xl border border-[#23384E] bg-[#0D2038] min-h-[340px] sm:min-h-[400px]">
            <iframe
              key={activeBranch.id}
              title={`Map of ${activeBranch.title}`}
              src={activeBranch.mapEmbedUrl}
              className="h-full w-full min-h-[340px] sm:min-h-[400px] border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
