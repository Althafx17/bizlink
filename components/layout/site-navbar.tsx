"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { services } from "@/content/services";

interface NavSubLink {
  label: string;
  description: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  subLinks: NavSubLink[];
}

const uniqueServices = Array.from(
  new Map(services.map((s) => [s.id, s])).values()
);

const navLinks: NavItem[] = [
  {
    label: "Home",
    href: "/",
    subLinks: [
      { label: "Overview", description: "BizLink Qatar homepage", href: "/" },
      { label: "About Us", description: "Who we are since 2010", href: "/#about" },
      { label: "Vision & Mission", description: "Our purpose and values", href: "/#vision-mission" },
      { label: "Our Services", description: "5 core business divisions", href: "/#services" },
      { label: "Sister Concerns", description: "Pathas Group companies", href: "/#sister-companies" },
    ],
  },
  {
    label: "About",
    href: "/about",
    subLinks: [
      { label: "Company Profile", description: "CR No. 206520 · Pathas Group", href: "/about" },
      { label: "Why Partner With Us", description: "One roof accountability", href: "/about#why-title" },
      { label: "Doha Offices", description: "Ain Khalid & Bin Mahmoud", href: "/about#offices-map" },
      { label: "Interactive Profile", description: "Digital brochure overview", href: "/company-profile" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    subLinks: [
      ...uniqueServices.map((service) => ({
        label: `${service.number} · ${service.name}`,
        description: service.description,
        href: `/services/${service.id}`,
      })),
      {
        label: "Featured · WPS, Payroll & Bank Opening",
        description: "Outsourced WPS payroll & personal/corporate banking aid",
        href: "/services/business-corporate#bank-wps-assistance",
      },
      {
        label: "Featured · Visa & Travel Services",
        description: "Qatar 30-day extension, Saudi & Hayya visas",
        href: "/services/business-corporate#qatar-tourist-visa-extension",
      },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
    subLinks: [
      { label: "Request a Quotation", description: "Get in touch with our team", href: "/contact" },
      { label: "Visit Our Offices", description: "Doha locations & map", href: "/contact#offices-map" },
    ],
  },
];

export function SiteNavbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [hasScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  // Publish exact rendered navbar bottom offset as --site-navbar-height
  useEffect(() => {
    const syncNavbarHeight = () => {
      const header = headerRef.current;
      if (!header) return;
      const rect = header.getBoundingClientRect();
      const totalBottom = Math.ceil(rect.bottom);
      document.documentElement.style.setProperty("--site-navbar-height", `${totalBottom}px`);
    };

    syncNavbarHeight();
    const observer = new ResizeObserver(syncNavbarHeight);
    if (headerRef.current) observer.observe(headerRef.current);
    window.addEventListener("resize", syncNavbarHeight, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncNavbarHeight);
    };
  }, [pathname, hasScrolled]);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      // Change appearance immediately on the first scroll movement (> 20px)
      setIsScrolled(window.scrollY > 20);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const isScrolled = hasScrolled;

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Don't render inside the isolated hero preview page
  if (pathname === "/hero-preview") {
    return null;
  }

  return (
    <div
      className={`fixed z-50 left-0 right-0 max-w-full flex justify-center pointer-events-none transition-none md:transition-all md:duration-500 md:ease-[cubic-bezier(0.16,1,0.3,1)] ${isScrolled ? "top-0 md:top-3 md:sm:top-4" : "top-0"
        }`}
    >
      <header
        ref={headerRef}
        className={`site-header-glass pointer-events-auto relative flex items-center transition-none md:transition-all md:duration-500 md:ease-[cubic-bezier(0.16,1,0.3,1)] w-full max-w-full box-border rounded-none min-h-[60px] py-2 px-4 border-b border-white/10 bg-[#070B14]/95 backdrop-blur-xl shadow-md min-w-0 overflow-visible ${isScrolled
            ? "md:w-[calc(100%-1.5rem)] lg:w-[calc(100%-3rem)] md:max-w-6xl md:rounded-full md:bg-[#070B14]/85 md:border md:border-white/20 md:shadow-[0_8px_32px_rgba(0,0,0,0.6)] md:backdrop-blur-xl md:min-h-[66px] md:py-2 md:px-6"
            : mobileMenuOpen
              ? "md:w-[calc(100%-1rem)] lg:w-[calc(100%-3rem)] md:max-w-[98rem] md:mt-4 md:rounded-2xl md:bg-[#070B14]/75 md:border md:border-white/20 md:shadow-[0_8px_32px_rgba(0,0,0,0.4)] md:min-h-[78px] md:py-3.5 md:px-8 lg:px-12"
              : "md:w-[calc(100%-1rem)] lg:w-[calc(100%-3rem)] md:max-w-[98rem] md:mt-4 md:rounded-2xl md:bg-[#070B14]/50 md:border md:border-white/15 md:shadow-[0_8px_32px_rgba(0,0,0,0.3)] md:min-h-[78px] md:py-4 md:px-8 lg:px-12"
          }`}
      >
        <div className="mx-auto flex items-center justify-between w-full max-w-7xl min-w-0 gap-2">
          {/* Brand / Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0056B3] rounded-full min-h-[44px] min-w-[44px]"
            aria-label="BizLink QATAR"
            data-navbar-brand
          >
            <span
              className="relative flex size-16 shrink-0 items-center justify-center p-0 transition-transform duration-300 md:group-hover:scale-105"
            >
              <Image
                src="/images/bizlink-logo-transparent-1.webp"
                alt="BizLink"
                width={64}
                height={64}
                className="h-14 w-auto object-contain"
                priority
              />
            </span>
            <span className="flex flex-col leading-none">
              <span
                data-brand-wordmark
                className="text-base font-black tracking-tight transition-colors duration-300 text-white drop-shadow-sm"
              >
                BizLink<span className="text-cyan-400">.</span>
              </span>
              <span
                className="mt-1 text-[10px] font-bold tracking-widest uppercase transition-colors duration-300 text-cyan-300 drop-shadow-sm"
              >
                Qatar
              </span>
            </span>
          </Link>

          {/* Center Nav Links - Desktop (with hover dropdowns) */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map(({ label, href, subLinks }) => {
              const isActive =
                href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
              return (
                <div key={href} className="relative group">
                  <Link
                    href={href}
                    className={`relative min-h-[44px] inline-flex items-center gap-1 px-3.5 py-2 text-xs lg:text-sm font-semibold transition-all duration-300 ${isActive
                        ? "text-cyan-300 font-bold"
                        : "text-white/80 hover:text-white"
                      }`}
                  >
                    <span>{label}</span>
                    <ChevronDown
                      size={13}
                      aria-hidden="true"
                      className="text-white/50 transition-transform duration-200 group-hover:rotate-180 group-hover:text-cyan-300 group-focus-within:rotate-180"
                    />
                    {isActive && (
                      <span
                        className="absolute bottom-0 left-0 w-full h-[2px] rounded-none bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>

                  {/* Hover / Focus-Within Dropdown Panel (Desktop & Tablet only) */}
                  <div className="pointer-events-none invisible opacity-0 translate-y-2 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200 ease-out absolute left-0 top-full pt-2.5 z-50 w-72">
                    <div className="rounded-2xl border border-white/15 bg-[#070B14]/95 p-2 shadow-2xl shadow-black/70 backdrop-blur-2xl ring-1 ring-white/10">
                      {subLinks.map((sub) => (
                        <Link
                          key={sub.href + sub.label}
                          href={sub.href}
                          className="group/item flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-white/[0.08] focus-visible:outline-none focus-visible:bg-white/[0.08]"
                        >
                          <div className="min-w-0">
                            <span className="block text-xs font-bold text-white group-hover/item:text-cyan-300 transition-colors truncate">
                              {sub.label}
                            </span>
                            <span className="block text-[11px] text-slate-400 truncate mt-0.5">
                              {sub.description}
                            </span>
                          </div>
                          <ArrowRight
                            size={13}
                            aria-hidden="true"
                            className="shrink-0 text-white/30 group-hover/item:text-cyan-400 group-hover/item:translate-x-0.5 transition-all"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Right CTA Actions */}
          <div className="flex items-center gap-2 sm:gap-3.5">
            <a
              href="tel:+97477661037"
              className="hidden lg:inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold transition-colors duration-300 text-white/90 hover:text-cyan-300 drop-shadow-sm"
            >
              <Phone
                size={14}
                className="text-cyan-400"
                aria-hidden="true"
              />
              <span>+974 7766 1037</span>
            </a>

            <Link
              href="/contact"
              className="group hidden sm:inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition-all duration-300 active:scale-[0.98] bg-gradient-to-r from-[#0056B3] via-[#0088CE] to-[#00B4FF] text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02]"
            >
              <span>Get Started</span>
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="md:hidden flex size-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            className="md:hidden absolute top-[calc(100%+0.5rem)] left-0 right-0 rounded-2xl p-4 shadow-2xl border border-white/20 bg-[#071426]/95 backdrop-blur-2xl shadow-black/40 text-white animate-in fade-in slide-in-from-top-2 duration-150"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map(({ label, href }) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${isActive
                        ? "bg-white/20 text-cyan-300 font-extrabold border border-white/20"
                        : "text-white/85 hover:bg-white/10 hover:text-white"
                      }`}
                  >
                    <span>{label}</span>
                    {isActive && (
                      <span className="size-2 rounded-full bg-cyan-400" />
                    )}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-3 pt-3 flex flex-wrap items-center justify-between gap-2 px-1 border-t border-white/15">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="tel:+97450091006"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold text-white/90 hover:text-cyan-300"
                >
                  <Phone size={14} className="text-cyan-400" />
                  <span>+974 5009 1006</span>
                </a>
                <a
                  href="tel:+97477661037"
                  className="inline-flex min-h-[44px] items-center text-xs font-bold text-white/80 hover:text-cyan-300"
                >
                  +974 7766 1037
                </a>
                <a
                  href="tel:+97470081001"
                  className="inline-flex min-h-[44px] items-center text-xs font-bold text-white/80 hover:text-cyan-300"
                >
                  +974 7008 1001
                </a>
              </div>
              <span className="text-[11px] font-bold text-slate-300">
                Doha, Qatar
              </span>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
