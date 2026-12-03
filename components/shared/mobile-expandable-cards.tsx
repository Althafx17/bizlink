"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, X } from "lucide-react";

export interface ExpandableCardItem {
  id: string;
  eyebrow: string;
  badge?: string;
  image: string;
  imageAlt: string;
  title: string;
  subtitle?: string;
  description: string;
  highlights?: readonly string[];
  accentText?: string;
  accentBorder?: string;
  badgeBg?: string;
  primaryActionHref?: string;
  primaryActionLabel?: string;
}

interface MobileExpandableCardsProps {
  groupId: string;
  items: readonly ExpandableCardItem[];
}

const OPEN_EASE = [0.22, 1, 0.36, 1] as const;

export function MobileExpandableCards({
  groupId,
  items,
}: MobileExpandableCardsProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedItem = items.find((item) => item.id === selectedId) ?? null;

  // Lock background scroll and listen for Escape when popup is open
  useEffect(() => {
    if (!selectedItem) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem]);

  return (
    <LayoutGroup id={groupId}>
      <div className="space-y-5">
        {items.map((item) => {
          const isSelected = selectedId === item.id;
          const previewHighlights = item.highlights?.slice(0, 3);

          return (
            <div key={item.id} className="relative">
              {/* Preserve slot geometry while expanded so surrounding cards never jump */}
              {isSelected ? (
                <div
                  aria-hidden="true"
                  className="invisible pointer-events-none overflow-hidden rounded-[28px] border border-white/10 bg-[#0B1528]"
                >
                  <div className="aspect-[16/10] w-full" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 w-28" />
                    <div className="h-6 w-3/4" />
                    <div className="h-10 w-full" />
                    {previewHighlights && previewHighlights.length > 0 && (
                      <div className="pt-3 border-t border-white/10 space-y-2">
                        {previewHighlights.map((h) => (
                          <div key={h} className="h-4 w-5/6" />
                        ))}
                      </div>
                    )}
                    <div className="h-9 w-36" />
                  </div>
                </div>
              ) : (
                <motion.article
                  layoutId={`${groupId}-card-${item.id}`}
                  transition={{
                    layout: { duration: 0.48, ease: OPEN_EASE },
                  }}
                  onClick={() => setSelectedId(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedId(item.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-expanded={false}
                  aria-label={`${item.title} — tap to view details`}
                  className={`group relative flex flex-col overflow-hidden rounded-[28px] border bg-gradient-to-br from-[#0F213D]/95 via-[#0B1528]/95 to-[#070B14] shadow-[0_18px_42px_rgba(0,0,0,0.45)] transition-[transform,box-shadow,border-color] duration-300 hover:scale-[1.01] hover:shadow-[0_22px_52px_rgba(34,211,238,0.18)] active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    item.accentBorder ?? "border-white/15 hover:border-cyan-400/50"
                  }`}
                >
                  {/* Large Visual/Image Area at Top */}
                  <motion.div
                    layoutId={`${groupId}-image-${item.id}`}
                    transition={{ layout: { duration: 0.48, ease: OPEN_EASE } }}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#070B14]"
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 767px) 100vw, 480px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B1528] via-[#0B1528]/25 to-transparent pointer-events-none"
                    />
                    <motion.span
                      layoutId={`${groupId}-eyebrow-${item.id}`}
                      className={`absolute left-4 top-4 inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur-md ${
                        item.badgeBg ??
                        "bg-[#070B14]/75 border-cyan-400/35 text-cyan-300"
                      }`}
                    >
                      {item.eyebrow}
                    </motion.span>
                    {item.badge && (
                      <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-[#070B14]/75 px-3 py-1 text-[11px] font-mono font-bold text-white backdrop-blur-md">
                        {item.badge}
                      </span>
                    )}
                  </motion.div>

                  {/* Content Area Below Image */}
                  <div className="p-5 flex flex-col gap-3">
                    <motion.h3
                      layoutId={`${groupId}-title-${item.id}`}
                      transition={{ layout: { duration: 0.48, ease: OPEN_EASE } }}
                      className="text-lg font-extrabold text-white leading-snug group-hover:text-cyan-300 transition-colors"
                    >
                      {item.title}
                    </motion.h3>

                    {item.subtitle && (
                      <p
                        className={`text-xs font-semibold ${
                          item.accentText ?? "text-cyan-400"
                        }`}
                      >
                        {item.subtitle}
                      </p>
                    )}

                    <p className="text-xs leading-relaxed text-slate-300 line-clamp-2">
                      {item.description}
                    </p>

                    {previewHighlights && previewHighlights.length > 0 && (
                      <ul className="mt-1 pt-3 border-t border-white/10 space-y-1.5 text-xs text-slate-200">
                        {previewHighlights.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <CheckCircle2
                              size={14}
                              aria-hidden="true"
                              className={`shrink-0 mt-0.5 ${
                                item.accentText ?? "text-cyan-400"
                              }`}
                            />
                            <span className="line-clamp-1">{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-2 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold">
                      <span className={item.accentText ?? "text-cyan-300"}>
                        Tap to view full details
                      </span>
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className={`${
                          item.accentText ?? "text-cyan-300"
                        } transition-transform group-hover:translate-x-1`}
                      />
                    </div>
                  </div>
                </motion.article>
              )}
            </div>
          );
        })}
      </div>

      {/* Expanded Card-to-Modal Popup */}
      <AnimatePresence>
        {selectedItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${groupId}-modal-title-${selectedItem.id}`}
            className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
          >
            {/* Dark Blurred Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: OPEN_EASE }}
              onClick={() => setSelectedId(null)}
              aria-hidden="true"
              className="fixed inset-0 bg-[#040812]/80 backdrop-blur-md"
            />

            {/* Shared-Layout Expanding Modal Container */}
            <motion.article
              key={`modal-${selectedItem.id}`}
              layoutId={`${groupId}-card-${selectedItem.id}`}
              transition={{
                layout: { duration: 0.68, ease: OPEN_EASE },
              }}
              className={`relative z-10 flex w-full max-w-2xl max-h-[92dvh] flex-col overflow-hidden rounded-[28px] border bg-gradient-to-br from-[#102342] via-[#0B1528] to-[#070B14] shadow-[0_32px_90px_rgba(0,0,0,0.85)] ${
                selectedItem.accentBorder ?? "border-cyan-400/40"
              }`}
            >
              {/* Circular Close Button (Top-Right Corner, >=44px Tap Target) */}
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close popup"
                className="absolute right-3.5 top-3.5 z-30 flex size-11 items-center justify-center rounded-full border border-white/25 bg-[#070B14]/85 text-white backdrop-blur-md transition-all hover:bg-white/20 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X size={20} aria-hidden="true" />
              </button>

              {/* Scrollable Modal Body */}
              <div className="overflow-y-auto overscroll-contain">
                {/* Shared Image Area */}
                <motion.div
                  layoutId={`${groupId}-image-${selectedItem.id}`}
                  transition={{ layout: { duration: 0.68, ease: OPEN_EASE } }}
                  className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#070B14]"
                >
                  <Image
                    src={selectedItem.image}
                    alt={selectedItem.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 672px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1528] via-[#0B1528]/30 to-black/25 pointer-events-none"
                  />
                  <motion.span
                    layoutId={`${groupId}-eyebrow-${selectedItem.id}`}
                    className={`absolute left-4 top-4 inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur-md ${
                      selectedItem.badgeBg ??
                      "bg-[#070B14]/80 border-cyan-400/35 text-cyan-300"
                    }`}
                  >
                    {selectedItem.eyebrow}
                  </motion.span>
                </motion.div>

                {/* Modal Content */}
                <div className="p-5 sm:p-7 space-y-4">
                  <motion.h3
                    id={`${groupId}-modal-title-${selectedItem.id}`}
                    layoutId={`${groupId}-title-${selectedItem.id}`}
                    transition={{ layout: { duration: 0.68, ease: OPEN_EASE } }}
                    className="text-xl sm:text-2xl font-black text-white leading-tight"
                  >
                    {selectedItem.title}
                  </motion.h3>

                  {/* Remaining Card Content Revealed with Subtle Fade-In & Upward Movement */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{
                      duration: 0.38,
                      delay: 0.18,
                      ease: OPEN_EASE,
                    }}
                    className="space-y-4"
                  >
                    {selectedItem.subtitle && (
                      <p
                        className={`text-xs sm:text-sm font-bold ${
                          selectedItem.accentText ?? "text-cyan-300"
                        }`}
                      >
                        {selectedItem.subtitle}
                      </p>
                    )}

                    <p className="text-sm leading-relaxed text-slate-200">
                      {selectedItem.description}
                    </p>

                    {selectedItem.highlights && selectedItem.highlights.length > 0 && (
                      <div className="pt-4 border-t border-white/10">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                          Included Capabilities
                        </p>
                        <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                          {selectedItem.highlights.map((pt) => (
                            <li key={pt} className="flex items-start gap-2.5">
                              <CheckCircle2
                                size={15}
                                aria-hidden="true"
                                className={`shrink-0 mt-0.5 ${
                                  selectedItem.accentText ?? "text-cyan-400"
                                }`}
                              />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      {selectedItem.primaryActionHref &&
                        selectedItem.primaryActionLabel && (
                          <Link
                            href={selectedItem.primaryActionHref}
                            onClick={() => setSelectedId(null)}
                            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0056B3] via-[#0088CE] to-[#00B4FF] px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 hover:brightness-110 transition-all"
                          >
                            <span>{selectedItem.primaryActionLabel}</span>
                            <ArrowRight size={16} aria-hidden="true" />
                          </Link>
                        )}
                      <button
                        type="button"
                        onClick={() => setSelectedId(null)}
                        className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/20 bg-white/[0.06] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-200 hover:bg-white/15 cursor-pointer transition-colors"
                      >
                        Close
                      </button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.article>
          </div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
