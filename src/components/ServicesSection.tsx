import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BUSINESS, SERVICES } from "@/data/business";

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="scroll-reveal flex flex-col justify-between gap-6 border-b border-[#E5E5E5] pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#E50914]" />
              <p className="text-xs font-semibold tracking-[0.22em] text-[#E50914] uppercase">
                Our Services
              </p>
            </div>
            <h2
              id="services-heading"
              className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#151515] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
            >
              Mobility built around your schedule.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#525252]">
            {BUSINESS.secondaryTagline} Choose between taking the wheel yourself
            or travelling with an experienced professional driver.
          </p>
        </div>

        {/* Two Large Premium Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              className="scroll-reveal group flex flex-col overflow-hidden border border-[#E5E5E5] bg-white transition-colors duration-300 hover:border-[#151515]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3F3F3]">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-center transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
                />
                <div className="absolute top-5 left-5 bg-[#151515] px-3.5 py-1.5 text-xs font-bold tracking-[0.18em] text-white tabular-nums uppercase">
                  0{index + 1}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#151515] sm:text-[1.75rem]">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-[#525252]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#E5E5E5] pt-6">
                  <a
                    href={service.href}
                    className="inline-flex items-center gap-2.5 text-sm font-bold tracking-wide text-[#151515] transition-colors group-hover:text-[#E50914]"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
