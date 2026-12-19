import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { WhatsAppButton } from "./WhatsAppButton";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#151515] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="scroll-reveal grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Primary CTA Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#E50914]" />
              <p className="text-xs font-semibold tracking-[0.22em] text-[#E50914] uppercase">
                Contact
              </p>
            </div>

            <h2
              id="contact-heading"
              className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
            >
              Ready to book your next drive?
            </h2>

            <p className="mt-4 text-base leading-relaxed text-white/75">
              Reach out to {BUSINESS.name} directly on WhatsApp for self-drive
              car rentals and professional driver bookings.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <WhatsAppButton
                label="Book on WhatsApp"
                variant="red"
                size="lg"
                className="w-full sm:w-auto"
              />
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 border border-white/30 px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:border-white hover:bg-white hover:text-[#151515] sm:w-auto"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Right Contact Details Grid */}
          <div className="grid grid-cols-1 gap-px border border-[#2C2C2C] bg-[#2C2C2C] sm:grid-cols-2 lg:col-span-7">
            {/* Phone Numbers (WhatsApp booking numbers) */}
            <div className="bg-[#1A1A1A] p-7 sm:p-8">
              <div className="flex h-10 w-10 items-center justify-center bg-[#E50914]/15 text-[#E50914]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 text-xs font-semibold tracking-[0.18em] text-white/55 uppercase">
                Contact Numbers
              </p>
              <div className="mt-3 space-y-2.5">
                {BUSINESS.phones.map((phone) => (
                  <div
                    key={phone.digits}
                    className="flex items-center justify-between gap-3"
                  >
                    <span className="font-display text-lg font-bold text-white tabular-nums">
                      {phone.display}
                    </span>
                    <a
                      href={`https://wa.me/${phone.waNumber}?text=hello`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Message ${phone.display} on WhatsApp`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E50914] transition-colors hover:text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Email Address */}
            <div className="bg-[#1A1A1A] p-7 sm:p-8">
              <div className="flex h-10 w-10 items-center justify-center bg-[#E50914]/15 text-[#E50914]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 text-xs font-semibold tracking-[0.18em] text-white/55 uppercase">
                Email
              </p>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="mt-3 inline-block font-display text-base font-bold break-all text-white underline decoration-[#E50914]/70 underline-offset-4 transition-colors hover:text-[#E50914] sm:text-lg"
              >
                {BUSINESS.email}
              </a>
            </div>

            {/* Google Maps Location */}
            <div className="bg-[#1A1A1A] p-7 sm:col-span-2 sm:p-8">
              <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#E50914]/15 text-[#E50914]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-white/55 uppercase">
                      Google Maps Location
                    </p>
                    <p className="mt-1.5 font-display text-lg font-bold text-white">
                      {BUSINESS.name}
                    </p>
                    <p className="mt-1 text-xs text-white/60">
                      Serving {BUSINESS.serviceArea}. Open the verified location pin for directions.
                    </p>
                  </div>
                </div>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 border border-white/25 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:border-[#E50914] hover:bg-[#E50914]"
                >
                  Open Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
