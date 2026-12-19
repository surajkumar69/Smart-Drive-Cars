import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/business";

interface WhatsAppButtonProps {
  label?: string;
  phoneNumber?: string;
  variant?: "red" | "charcoal" | "outline-light" | "outline-dark";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
}

export function WhatsAppButton({
  label = "Book on WhatsApp",
  phoneNumber,
  variant = "red",
  size = "md",
  fullWidth = false,
  className = "",
}: WhatsAppButtonProps) {
  const variantClasses = {
    red: "bg-[#E50914] text-white hover:bg-[#C20710] border border-[#E50914] hover:border-[#C20710]",
    charcoal:
      "bg-[#151515] text-white hover:bg-[#E50914] border border-[#151515] hover:border-[#E50914]",
    "outline-light":
      "bg-transparent text-white border border-white/40 hover:bg-white hover:text-[#151515]",
    "outline-dark":
      "bg-transparent text-[#151515] border border-[#151515]/25 hover:border-[#E50914] hover:bg-[#E50914] hover:text-white",
  }[variant];

  const sizeClasses = {
    sm: "px-4 py-2 text-xs gap-2",
    md: "px-5 py-3 text-sm gap-2",
    lg: "px-7 py-3.5 text-sm gap-2.5",
  }[size];

  return (
    <a
      href={getWhatsAppUrl(phoneNumber)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center font-semibold tracking-wide whitespace-nowrap transition-colors duration-200 ${variantClasses} ${sizeClasses} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
