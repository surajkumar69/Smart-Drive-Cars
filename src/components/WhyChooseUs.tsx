import {
  CarFront,
  Clock,
  Headphones,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wallet,
} from "lucide-react";
import {
  BRAND_PROMISE_ITEMS,
  BUSINESS,
  WHY_CHOOSE_FEATURES,
} from "@/data/business";

const ICON_MAP = {
  UserCheck,
  ShieldCheck,
  Clock,
  MapPin,
  Sparkles,
  MessageCircle,
} as const;

const PROMISE_ICON_MAP = {
  CarFront,
  UserCheck,
  ShieldCheck,
  Wallet,
  Headphones,
} as const;

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="scroll-reveal max-w-2xl">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#E50914]" />
            <p className="text-xs font-semibold tracking-[0.22em] text-[#E50914] uppercase">
              Why Choose Us
            </p>
          </div>
          <h2
            id="why-choose-heading"
            className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#151515] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
          >
            Why Choose {BUSINESS.name}?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#525252]">
            Focused on straightforward pricing, clean vehicles and dependable
            drivers for every journey.
          </p>
        </div>

        {/* Hairline Architectural 3x2 Grid */}
        <div className="mt-12 grid grid-cols-1 border-t border-l border-[#E5E5E5] sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_FEATURES.map((feature, index) => {
            const Icon = ICON_MAP[feature.icon];
            return (
              <div
                key={feature.id}
                className="scroll-reveal group flex flex-col justify-between border-r border-b border-[#E5E5E5] bg-white p-8 transition-colors duration-200 hover:bg-[#F6F6F6]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center border border-[#E5E5E5] bg-white text-[#E50914] transition-colors duration-200 group-hover:border-[#E50914] group-hover:bg-[#E50914] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-xs font-bold tracking-[0.18em] text-[#6B6B6B] tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-[#151515]">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 5-Pillar Corporate Promise Bar */}
        <div className="scroll-reveal mt-10 grid grid-cols-2 divide-y divide-white/10 bg-[#151515] text-white sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
          {BRAND_PROMISE_ITEMS.map((item) => {
            const Icon = PROMISE_ICON_MAP[item.icon];
            return (
              <div
                key={item.id}
                className="flex flex-col items-center justify-center gap-2.5 px-4 py-6 text-center"
              >
                <Icon
                  className="h-6 w-6 text-[#E50914]"
                  aria-hidden="true"
                />
                <span className="text-xs font-bold tracking-[0.12em] text-white uppercase">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
