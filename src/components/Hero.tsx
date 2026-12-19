import Image from "next/image";
import { ArrowRight, CarFront, Clock, ShieldCheck } from "lucide-react";
import { BUSINESS, VEHICLES } from "@/data/business";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[82svh] flex-col justify-between overflow-hidden bg-[#151515] text-white"
    >
      {/* Full-bleed cinematic automotive photography */}
      <Image
        src="/images/hero-automotive.jpg"
        alt="Modern charcoal SUV driving along a scenic highway at dusk representing Smart Drive Cars"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Restrained directional scrim for crisp typographic legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#151515]/92 via-[#151515]/68 to-[#151515]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#151515]/90 via-transparent to-[#151515]/30"
      />

      {/* Hero Core Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-2xl">
          <div className="hero-animate flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-10 bg-[#E50914]" />
            <p className="text-xs font-semibold tracking-[0.26em] text-white/90 uppercase">
              {BUSINESS.name} &middot; {BUSINESS.serviceArea}
            </p>
          </div>

          <h1
            id="hero-heading"
            className="hero-animate-delay-1 mt-6 font-display text-[clamp(2.65rem,6vw,4.75rem)] leading-[1.04] font-extrabold tracking-tight text-white"
          >
            Your Journey.
            <br />
            Your <span className="text-[#E50914]">Rules.</span>
          </h1>

          <p className="hero-animate-delay-2 mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            {BUSINESS.heroSupportingText}
          </p>

          <div className="hero-animate-delay-2 mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#fleet"
              className="inline-flex items-center justify-center gap-2.5 bg-[#E50914] px-7 py-4 text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-[#C20710]"
            >
              <span>Explore Our Cars</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#driver-services"
              className="inline-flex items-center justify-center gap-2.5 border border-white/40 bg-[#151515]/35 px-7 py-4 text-sm font-semibold tracking-wide text-white backdrop-blur-xs transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#151515]"
            >
              <span>Explore Driver Services</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Corporate Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#151515]/80 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/12 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
          <div className="flex items-center gap-4 py-5 sm:pr-6">
            <CarFront className="h-5 w-5 shrink-0 text-[#E50914]" aria-hidden="true" />
            <div>
              <p className="font-display text-sm font-bold text-white">
                Self Drive from ₹999/Day
              </p>
              <p className="text-xs text-white/70">
                {VEHICLES.length} featured cars &middot; 24-hour rates
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 py-5 sm:px-6">
            <Clock className="h-5 w-5 shrink-0 text-[#E50914]" aria-hidden="true" />
            <div>
              <p className="font-display text-sm font-bold text-white">
                Drivers from ₹350/Trip
              </p>
              <p className="text-xs text-white/70">6:00 AM – 9:00 PM regular hours</p>
            </div>
          </div>

          <div className="flex items-center gap-4 py-5 sm:pl-6">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#E50914]" aria-hidden="true" />
            <div>
              <p className="font-display text-sm font-bold text-white">
                {BUSINESS.tagline}
              </p>
              <p className="text-xs text-white/70">{BUSINESS.secondaryTagline}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
