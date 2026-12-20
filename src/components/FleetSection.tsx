"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CarFront,
  FileCheck2,
  LifeBuoy,
  Settings,
  ShieldCheck,
} from "lucide-react";
import {
  SELF_DRIVE_CATEGORIES,
  SELF_DRIVE_HIGHLIGHTS,
  SELF_DRIVE_STARTING_PRICE,
  VEHICLE_CATEGORIES,
  VEHICLES,
  type Vehicle,
  type VehicleCategory,
} from "@/data/business";
import { WhatsAppButton } from "./WhatsAppButton";

const HIGHLIGHT_ICONS = {
  ShieldCheck,
  Settings,
  FileCheck2,
  LifeBuoy,
} as const;

function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="scroll-reveal group flex h-full flex-col border border-[#E5E5E5] bg-white transition-all duration-300 hover:border-[#151515] hover:shadow-[0_18px_40px_rgb(21,21,21,0.08)]">
      {/* Studio Vehicle Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F3F3]">
        {imageError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-[#6B6B6B]">
            <CarFront className="h-10 w-10 text-[#151515]/30" aria-hidden="true" />
            <span className="text-xs font-medium">{vehicle.name}</span>
          </div>
        ) : (
          <Image
            src={vehicle.image}
            alt={vehicle.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            onError={() => setImageError(true)}
            className="object-cover object-center transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
          />
        )}
        <span className="absolute top-3.5 left-3.5 bg-white/95 px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#151515] uppercase">
          {vehicle.category}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex-1">
          <h3 className="font-display text-lg leading-snug font-bold text-[#151515]">
            {vehicle.name}
          </h3>
          <p className="mt-1 text-sm text-[#525252]">{vehicle.variant}</p>
        </div>

        <div className="mt-5 flex items-baseline justify-between border-t border-[#E5E5E5] pt-4">
          <span className="font-display text-2xl font-extrabold tracking-tight text-[#151515] tabular-nums">
            {vehicle.priceFormatted}
          </span>
          <span className="text-xs font-semibold tracking-[0.12em] text-[#E50914] uppercase">
            {vehicle.rentalLabel}
          </span>
        </div>

        <div className="mt-4">
          <WhatsAppButton
            label="Book on WhatsApp"
            variant="charcoal"
            size="md"
            fullWidth
          />
        </div>
      </div>
    </article>
  );
}

export function FleetSection() {
  const [selectedCategory, setSelectedCategory] = useState<VehicleCategory>("All");

  const filteredVehicles =
    selectedCategory === "All"
      ? VEHICLES
      : VEHICLES.filter((v) => v.category === selectedCategory);

  return (
    <section
      id="fleet"
      aria-labelledby="fleet-heading"
      className="border-y border-[#E5E5E5] bg-[#F6F6F6] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header & Category Filter */}
        <div className="scroll-reveal flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#E50914]" />
              <p className="text-xs font-semibold tracking-[0.22em] text-[#E50914] uppercase">
                Featured Self-Drive Cars
              </p>
            </div>
            <h2
              id="fleet-heading"
              className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#151515] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
            >
              Our Self-Drive Fleet
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base">
              All listed prices are for 24-hour rentals. Select a category below
              and message us on WhatsApp to enquire.
            </p>
          </div>

          {/* Minimalist Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter vehicles by body type"
            className="flex flex-wrap gap-2"
          >
            {VEHICLE_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              const count =
                category === "All"
                  ? VEHICLES.length
                  : VEHICLES.filter((v) => v.category === category).length;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-2 border px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 sm:text-sm ${
                    isSelected
                      ? "border-[#151515] bg-[#151515] text-white"
                      : "border-[#D4D4D4] bg-white text-[#151515] hover:border-[#151515]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      isSelected ? "text-[#E50914]" : "text-[#6B6B6B]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Fleet Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>

        {/* Transparent Pricing Note */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E5E5E5] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-[#525252]">
            Showing <span className="font-semibold text-[#151515] tabular-nums">{filteredVehicles.length}</span>{" "}
            {filteredVehicles.length === 1 ? "vehicle" : "vehicles"} with 24-hour rental rates.
            Connect with Smart Drive Cars on WhatsApp for booking enquiries.
          </p>
          <span className="text-xs font-semibold tracking-[0.16em] text-[#151515] uppercase">
            24-Hour Rental Pricing
          </span>
        </div>

        {/* Self-Drive Category Price Guide (Wide Range Starting From ₹999/-) */}
        <div className="scroll-reveal mt-16 border border-[#E5E5E5] bg-white">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E5] bg-[#151515] px-6 py-5 text-white sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E50914] uppercase">
                Self Drive Cars Rate Guide
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                Wide Range of Well Maintained Cars
              </h3>
            </div>
            <div className="inline-flex items-baseline gap-2 bg-[#E50914] px-4 py-2">
              <span className="text-[11px] font-semibold tracking-[0.14em] text-white/90 uppercase">
                Starting From
              </span>
              <span className="font-display text-xl font-extrabold text-white tabular-nums">
                {SELF_DRIVE_STARTING_PRICE}
              </span>
            </div>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-label="Self drive car category pricing ranges"
            className="pricing-table-wrapper"
          >
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E5E5E5] bg-[#F6F6F6]">
                  <th
                    scope="col"
                    className="px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#525252] uppercase sm:px-8"
                  >
                    Car Category
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3.5 text-right text-xs font-semibold tracking-[0.16em] text-[#525252] uppercase"
                  >
                    Starting From
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3.5 text-right text-xs font-semibold tracking-[0.16em] text-[#525252] uppercase sm:px-8"
                  >
                    Up To
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E5]">
                {SELF_DRIVE_CATEGORIES.map((row) => (
                  <tr
                    key={row.id}
                    className="transition-colors hover:bg-[#F6F6F6]"
                  >
                    <th scope="row" className="px-6 py-4 sm:px-8">
                      <span className="block font-display text-base font-bold text-[#151515]">
                        {row.category}
                      </span>
                      <span className="mt-0.5 block text-xs font-normal text-[#6B6B6B]">
                        {row.transmission}
                      </span>
                    </th>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <span className="font-display text-lg font-extrabold text-[#151515] tabular-nums">
                        {row.startingFrom}
                      </span>
                      <span className="ml-1 text-xs font-medium text-[#E50914]">
                        / Day
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap sm:px-8">
                      <span className="font-display text-lg font-extrabold text-[#151515] tabular-nums">
                        {row.upTo}
                      </span>
                      <span className="ml-1 text-xs font-medium text-[#E50914]">
                        / Day
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 4 Self-Drive Highlights */}
          <div className="grid grid-cols-2 border-t border-[#E5E5E5] bg-[#F6F6F6] lg:grid-cols-4">
            {SELF_DRIVE_HIGHLIGHTS.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[item.icon];
              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-3 px-5 py-4 sm:px-6 ${
                    idx % 2 === 1 ? "border-l border-[#E5E5E5]" : ""
                  } ${
                    idx >= 2
                      ? "border-t border-[#E5E5E5] lg:border-t-0 lg:border-l"
                      : ""
                  }`}
                >
                  <Icon
                    className="h-5 w-5 shrink-0 text-[#E50914]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold tracking-wide text-[#151515] uppercase">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
