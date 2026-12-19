import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { BUSINESS } from "@/data/business";

export function LocationSection() {
  const hasEmbedUrl = Boolean(BUSINESS.mapsEmbedUrl);

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="scroll-reveal grid grid-cols-1 overflow-hidden border border-[#E5E5E5] lg:grid-cols-12">
          {/* Interactive Map Panel */}
          <div className="relative min-h-[340px] bg-[#151515] lg:col-span-7 lg:min-h-[420px]">
            {hasEmbedUrl ? (
              <iframe
                title={`${BUSINESS.name} Google Maps Location`}
                src={BUSINESS.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full min-h-[340px] w-full border-0 lg:min-h-[420px]"
              />
            ) : (
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${BUSINESS.name} location in Google Maps`}
                className="map-grid-pattern group flex h-full min-h-[340px] w-full flex-col items-center justify-center p-8 text-center text-white transition-opacity lg:min-h-[420px]"
              >
                {/* Decorative crosshair marker */}
                <div className="relative flex h-24 w-24 items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-[#E50914]/40 transition-transform duration-500 motion-safe:group-hover:scale-110"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-3 rounded-full border border-white/15"
                  />
                  <span className="relative flex h-12 w-12 items-center justify-center bg-[#E50914] text-white shadow-[0_12px_30px_rgb(229,9,20,0.45)]">
                    <MapPin className="h-6 w-6" aria-hidden="true" />
                  </span>
                </div>

                <p className="mt-6 font-display text-xl font-bold tracking-tight text-white">
                  {BUSINESS.name}
                </p>
                <p className="mt-2 max-w-sm text-sm text-white/70">
                  View our exact verified pin and live navigation routes on
                  Google Maps.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 border border-white/30 bg-[#151515]/80 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors group-hover:border-[#E50914] group-hover:bg-[#E50914]">
                  <span>Open Interactive Map</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            )}
          </div>

          {/* Location Details Panel */}
          <div className="flex flex-col justify-between bg-white p-8 sm:p-12 lg:col-span-5">
            <div>
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-8 bg-[#E50914]" />
                <p className="text-xs font-semibold tracking-[0.22em] text-[#E50914] uppercase">
                  Location
                </p>
              </div>

              <h2
                id="location-heading"
                className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#151515]"
              >
                Visit {BUSINESS.name}
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#525252] sm:text-base">
                Serving <strong className="font-semibold text-[#151515]">{BUSINESS.serviceArea}</strong>.
                Access our exact location pin directly on Google Maps for
                turn-by-turn directions from your phone or desktop.
              </p>

              <div className="mt-8 border-t border-[#E5E5E5] pt-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#6B6B6B] uppercase">
                  Verified Map Source
                </p>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 text-sm font-semibold break-all text-[#151515] underline decoration-[#E50914] underline-offset-4 transition-colors hover:text-[#E50914]"
                >
                  <span>maps.app.goo.gl/MfC26kZbn7Q4T6oa7</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3">
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 bg-[#E50914] px-6 py-4 text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-[#C20710]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
