import Image from "next/image";
import { Mail, MapPin, MessageCircle, Star, Users } from "lucide-react";
import {
  BUSINESS,
  FOOTER_TRUST_BADGES,
  getWhatsAppUrl,
  NAV_LINKS,
} from "@/data/business";

const TRUST_ICON_MAP = {
  MapPin,
  Users,
  Star,
} as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-[#E50914] bg-[#151515] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-3.5"
              aria-label={`${BUSINESS.name} – Back to top`}
            >
              <div className="relative h-16 w-20 shrink-0 overflow-hidden bg-white p-1">
                <Image
                  src={BUSINESS.logo}
                  alt={`${BUSINESS.name} official logo`}
                  fill
                  sizes="80px"
                  className="object-contain object-center"
                />
              </div>
              <div>
                <p className="font-display text-xl font-extrabold tracking-tight text-white">
                  Smart<span className="text-[#E50914]">Drive</span> Cars
                </p>
                <p className="mt-1 text-xs font-medium text-white/65">
                  {BUSINESS.tagline}
                </p>
              </div>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
              {BUSINESS.secondaryTagline} Self drive car rentals and
              professional driver services for local and outstation journeys.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.2em] text-white/50 uppercase">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-[#E50914]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.2em] text-white/50 uppercase">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="#fleet"
                  className="text-sm text-white/75 transition-colors hover:text-[#E50914]"
                >
                  Self Drive Cars
                </a>
              </li>
              <li>
                <a
                  href="#driver-services"
                  className="text-sm text-white/75 transition-colors hover:text-[#E50914]"
                >
                  Driver Services
                </a>
              </li>
              <li>
                <a
                  href="#driver-services"
                  className="text-sm text-white/75 transition-colors hover:text-[#E50914]"
                >
                  Local Hourly Packages (4 – 12 Hrs)
                </a>
              </li>
              <li>
                <a
                  href="#driver-services"
                  className="text-sm text-white/75 transition-colors hover:text-[#E50914]"
                >
                  Outstation Driver Service
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.2em] text-white/50 uppercase">
              Contact
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-white/75">
              {BUSINESS.phones.map((phone) => (
                <li key={phone.digits} className="flex items-center gap-2.5">
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-[#E50914]"
                    aria-hidden="true"
                  />
                  <a
                    href={getWhatsAppUrl(phone.waNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tabular-nums transition-colors hover:text-white"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#E50914]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[#E50914]"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  Google Maps Directions
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Trust Strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 border border-[#2C2C2C] bg-[#1A1A1A] p-5 sm:grid-cols-3 sm:divide-x sm:divide-[#2C2C2C] sm:gap-0">
          {FOOTER_TRUST_BADGES.map((badge) => {
            const Icon = TRUST_ICON_MAP[badge.icon];
            return (
              <div
                key={badge.id}
                className="flex items-center justify-center gap-3 px-4 py-2 text-center"
              >
                <Icon
                  className="h-4 w-4 shrink-0 text-[#E50914]"
                  aria-hidden="true"
                />
                <span className="text-xs font-bold tracking-[0.12em] text-white uppercase">
                  {badge.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#2C2C2C] pt-8 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="tracking-[0.12em] uppercase">{BUSINESS.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
