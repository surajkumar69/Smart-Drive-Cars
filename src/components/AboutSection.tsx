import Image from "next/image";
import { BUSINESS } from "@/data/business";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-y border-[#E5E5E5] bg-[#F6F6F6] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left Official Brand Emblem Card */}
        <div className="scroll-reveal lg:col-span-5">
          <div className="flex aspect-square max-w-md items-center justify-center border border-[#E5E5E5] bg-white p-10 shadow-[0_20px_50px_rgb(21,21,21,0.05)] lg:max-w-none">
            <div className="relative h-full w-full">
              <Image
                src={BUSINESS.logo}
                alt={`${BUSINESS.name} official logo`}
                fill
                sizes="(min-width: 1024px) 38vw, 85vw"
                className="object-contain object-center"
              />
            </div>
          </div>
        </div>

        {/* Right Editorial Brand Narrative */}
        <div className="scroll-reveal lg:col-span-7">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#E50914]" />
            <p className="text-xs font-semibold tracking-[0.22em] text-[#E50914] uppercase">
              About Us
            </p>
          </div>

          <h2
            id="about-heading"
            className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#151515] sm:text-4xl lg:text-[3rem] lg:leading-[1.08]"
          >
            {BUSINESS.tagline}
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#525252] sm:text-lg">
            {BUSINESS.aboutContent}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E5E5E5] pt-8 sm:grid-cols-2">
            <div>
              <p className="font-display text-sm font-bold tracking-wide text-[#151515] uppercase">
                Self Drive Car Rentals
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                Choose from our hatchback, compact SUV, sedan and 7-seater fleet
                with transparent 24-hour pricing.
              </p>
            </div>
            <div>
              <p className="font-display text-sm font-bold tracking-wide text-[#151515] uppercase">
                Car Driver Services
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                {BUSINESS.secondaryTagline} Flexible local hourly packages and
                outstation driver options.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
