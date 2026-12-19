"use client";

import { useState } from "react";
import { Check, Clock, Moon, Route } from "lucide-react";
import {
  DRIVER_PACKAGES,
  DRIVER_QUALITIES,
  DRIVER_STARTING_PRICE,
  DRIVER_TERMS,
  DRIVER_TRIP_PACKAGES,
} from "@/data/business";
import { WhatsAppButton } from "./WhatsAppButton";

export function DriverServicesSection() {
  const [selectedHours, setSelectedHours] = useState<number>(8);
  const [pricingView, setPricingView] = useState<"hourly" | "trip">("hourly");
  const selectedPackage =
    DRIVER_PACKAGES.find((pkg) => pkg.hours === selectedHours) ?? DRIVER_PACKAGES[4];

  return (
    <section
      id="driver-services"
      aria-labelledby="driver-services-heading"
      className="bg-[#151515] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative & Terms Column */}
          <div className="scroll-reveal flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-8 bg-[#E50914]" />
                <p className="text-xs font-semibold tracking-[0.22em] text-[#E50914] uppercase">
                  Car Driver Services
                </p>
              </div>

              <h2
                id="driver-services-heading"
                className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
              >
                {DRIVER_TERMS.headline}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-white/75">
                {DRIVER_TERMS.supportingText}
              </p>

              {/* Selected Package Highlight */}
              <div className="mt-8 border border-[#2C2C2C] bg-[#1F1F1F] p-6">
                {pricingView === "hourly" ? (
                  <>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-white/60 uppercase">
                      Selected Local Package
                    </p>
                    <div className="mt-2 flex items-baseline justify-between gap-4">
                      <span className="font-display text-2xl font-bold text-white">
                        {selectedPackage.duration}
                      </span>
                      <span className="font-display text-3xl font-extrabold text-[#E50914] tabular-nums">
                        {selectedPackage.chargeFormatted}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-white/60">
                      Tap any row in the pricing table to preview the local hourly rate.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-white/60 uppercase">
                      Within City &amp; Short Trips
                    </p>
                    <div className="mt-2 flex items-baseline justify-between gap-4">
                      <span className="font-display text-2xl font-bold text-white">
                        Starting From
                      </span>
                      <span className="font-display text-3xl font-extrabold text-[#E50914] tabular-nums">
                        {DRIVER_STARTING_PRICE}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-white/60">
                      Short duration (upto 2 hrs) and 4 / 8 / 12 hour trip ranges.
                    </p>
                  </>
                )}
              </div>

              {/* Additional Official Terms */}
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-4 border border-[#E50914]/50 bg-[#1F1F1F] p-5">
                  <Route
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#E50914]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] text-white/70 uppercase">
                      {DRIVER_TERMS.outstationLabel}
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-white">
                      {DRIVER_TERMS.outstationPrice}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div className="flex items-start gap-3.5 border border-[#2C2C2C] p-4">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#E50914]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.14em] text-white/60 uppercase">
                        {DRIVER_TERMS.regularTimingLabel}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {DRIVER_TERMS.regularTimingValue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border border-[#2C2C2C] p-4">
                    <Moon
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#E50914]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.14em] text-white/60 uppercase">
                        {DRIVER_TERMS.nightChargeLabel}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {DRIVER_TERMS.nightChargeValue}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <WhatsAppButton
                label="Book Driver on WhatsApp"
                variant="red"
                size="lg"
                fullWidth
                className="sm:w-auto"
              />
            </div>
          </div>

          {/* Right Column: Accessible Pricing Table (Fixed Hourly & Trip Ranges) */}
          <div className="scroll-reveal space-y-6 lg:col-span-7">
            <div className="border border-[#2C2C2C] bg-[#1A1A1A]">
              <div className="flex flex-col justify-between gap-4 border-b border-[#2C2C2C] px-6 py-5 sm:flex-row sm:items-center">
                <div>
                  <h3
                    id="driver-pricing-caption"
                    className="font-display text-lg font-bold text-white"
                  >
                    {pricingView === "hourly"
                      ? "Local Hourly Packages"
                      : `Driver Trip Ranges (Starting From ${DRIVER_STARTING_PRICE})`}
                  </h3>
                  <p className="mt-0.5 text-xs text-white/60">
                    Professional &middot; Reliable &middot; Safe
                  </p>
                </div>

                {/* Clean View Toggle */}
                <div
                  role="tablist"
                  aria-label="Driver pricing view"
                  className="inline-flex border border-[#2C2C2C] bg-[#151515] p-1"
                >
                  <button
                    role="tab"
                    type="button"
                    aria-selected={pricingView === "hourly"}
                    onClick={() => setPricingView("hourly")}
                    className={`px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
                      pricingView === "hourly"
                        ? "bg-[#E50914] text-white"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    4–12 Hrs Fixed
                  </button>
                  <button
                    role="tab"
                    type="button"
                    aria-selected={pricingView === "trip"}
                    onClick={() => setPricingView("trip")}
                    className={`px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
                      pricingView === "trip"
                        ? "bg-[#E50914] text-white"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    From ₹350 / Trip
                  </button>
                </div>
              </div>

              {pricingView === "hourly" ? (
                <div
                  tabIndex={0}
                  role="region"
                  aria-labelledby="driver-pricing-caption"
                  className="pricing-table-wrapper"
                >
                  <table className="w-full border-collapse text-left">
                    <caption className="sr-only">
                      Smart Drive Cars local hourly driver service packages and charges
                    </caption>
                    <thead>
                      <tr className="border-b border-[#2C2C2C] bg-[#151515]">
                        <th
                          scope="col"
                          className="px-6 py-4 text-xs font-semibold tracking-[0.18em] text-white/65 uppercase"
                        >
                          Duration
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-4 text-right text-xs font-semibold tracking-[0.18em] text-white/65 uppercase"
                        >
                          Charges
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2C2C2C]">
                      {DRIVER_PACKAGES.map((pkg) => {
                        const isActive = pkg.hours === selectedHours;
                        return (
                          <tr
                            key={pkg.hours}
                            onClick={() => setSelectedHours(pkg.hours)}
                            className={`cursor-pointer transition-colors duration-150 ${
                              isActive
                                ? "bg-[#E50914]/15"
                                : "hover:bg-white/[0.04]"
                            }`}
                          >
                            <th
                              scope="row"
                              className="px-6 py-4 font-display text-base font-semibold text-white"
                            >
                              <button
                                type="button"
                                onClick={() => setSelectedHours(pkg.hours)}
                                aria-pressed={isActive}
                                className="flex w-full items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-[#E50914]"
                              >
                                <span
                                  aria-hidden="true"
                                  className={`h-2 w-2 shrink-0 transition-colors ${
                                    isActive ? "bg-[#E50914]" : "bg-white/20"
                                  }`}
                                />
                                <span>{pkg.duration}</span>
                              </button>
                            </th>
                            <td className="px-6 py-4 text-right font-display text-lg font-extrabold text-white tabular-nums">
                              {pkg.chargeFormatted}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div
                  tabIndex={0}
                  role="region"
                  aria-labelledby="driver-pricing-caption"
                  className="pricing-table-wrapper"
                >
                  <table className="w-full border-collapse text-left">
                    <caption className="sr-only">
                      Smart Drive Cars driver service trip price ranges starting from ₹350
                    </caption>
                    <thead>
                      <tr className="border-b border-[#2C2C2C] bg-[#151515]">
                        <th
                          scope="col"
                          className="px-6 py-4 text-xs font-semibold tracking-[0.18em] text-white/65 uppercase"
                        >
                          Service
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-4 text-right text-xs font-semibold tracking-[0.18em] text-white/65 uppercase"
                        >
                          Starting From
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-4 text-right text-xs font-semibold tracking-[0.18em] text-white/65 uppercase"
                        >
                          Up To
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2C2C2C]">
                      {DRIVER_TRIP_PACKAGES.map((pkg) => (
                        <tr
                          key={pkg.id}
                          className="transition-colors hover:bg-white/[0.04]"
                        >
                          <th scope="row" className="px-6 py-4">
                            <span className="block font-display text-base font-bold text-white">
                              {pkg.service}
                            </span>
                            <span className="mt-0.5 block text-xs font-normal text-white/60">
                              {pkg.subtitle}
                            </span>
                          </th>
                          <td className="px-6 py-4 text-right whitespace-nowrap">
                            <span className="font-display text-lg font-extrabold text-white tabular-nums">
                              {pkg.startingFrom}
                            </span>
                            <span className="ml-1 text-xs font-medium text-[#E50914]">
                              / Trip
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right whitespace-nowrap">
                            <span className="font-display text-lg font-extrabold text-white tabular-nums">
                              {pkg.upTo}
                            </span>
                            <span className="ml-1 text-xs font-medium text-[#E50914]">
                              / Trip
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="flex flex-col justify-between gap-2 border-t border-[#2C2C2C] bg-[#151515] px-6 py-4 text-xs text-white/65 sm:flex-row sm:items-center">
                <span>Night / Extra Hour Charges: ₹100 / extra hour after 9:00 PM</span>
                <span className="font-semibold text-white/85">
                  Outstation: ₹1,400 + Food &amp; Accommodation
                </span>
              </div>
            </div>

            {/* Our Driver Qualities */}
            <div className="border border-[#2C2C2C] bg-[#1A1A1A] p-6">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#E50914] uppercase">
                Our Driver Qualities
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {DRIVER_QUALITIES.map((quality) => (
                  <li
                    key={quality}
                    className="flex items-start gap-3 text-sm font-medium text-white/90"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[#E50914] text-white">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{quality}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
