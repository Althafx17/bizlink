import Image from "next/image";
import { MessageCircle, QrCode } from "lucide-react";
import { company } from "@/content/company";

interface WhatsAppQrCardProps {
  variant?: "footer" | "compact";
  className?: string;
}

export function WhatsAppQrCard({
  variant = "compact",
  className = "",
}: WhatsAppQrCardProps) {
  if (variant === "footer") {
    return (
      <a
        href={company.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Scan or tap QR code to chat with BizLink Services Qatar on WhatsApp"
        className={`group flex flex-col items-center sm:items-start rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md transition-all hover:border-[#25D366]/60 hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${className}`}
      >
        <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-[#25D366]">
          <MessageCircle size={14} aria-hidden="true" />
          <span>WhatsApp QR</span>
        </div>

        <div className="mt-3 w-36 sm:w-40 overflow-hidden rounded-xl bg-white p-1 shadow-lg ring-1 ring-white/20">
          <Image
            src={company.whatsappQrImage}
            alt="Biz Link Services Qatar WhatsApp Business QR Code"
            width={1024}
            height={975}
            sizes="160px"
            className="h-auto w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>

        <div className="mt-2.5 text-center sm:text-left">
          <p className="text-xs font-bold text-white group-hover:text-[#25D366] transition-colors">
            Scan or Tap to Chat
          </p>
          <p className="text-[11px] font-medium text-sky-200/80">
            {company.whatsappLabel}
          </p>
        </div>
      </a>
    );
  }

  return (
    <a
      href={company.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Scan or tap QR code to chat with BizLink Services Qatar on WhatsApp"
      className={`group flex items-center gap-3.5 rounded-2xl border border-[#25D366]/35 bg-[#071525]/80 p-3 backdrop-blur-md transition-all hover:border-[#25D366] hover:bg-[#0B2239] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${className}`}
    >
      <div className="w-20 sm:w-24 shrink-0 overflow-hidden rounded-xl bg-white p-1 shadow-md">
        <Image
          src={company.whatsappQrImage}
          alt="Biz Link Services Qatar WhatsApp Business QR Code"
          width={1024}
          height={975}
          sizes="96px"
          className="h-auto w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#25D366]">
          <QrCode size={12} aria-hidden="true" />
          <span>WhatsApp QR</span>
        </span>
        <p className="text-xs sm:text-sm font-bold text-white leading-snug group-hover:text-[#25D366] transition-colors">
          Scan or Tap to Chat
        </p>
        <p className="text-[11px] font-medium text-slate-300 truncate">
          {company.whatsappLabel}
        </p>
      </div>
    </a>
  );
}
