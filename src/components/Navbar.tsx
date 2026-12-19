"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/data/business";
import { WhatsAppButton } from "./WhatsAppButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = popoverRef.current;
    if (!el) return;
    const handleToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      setMenuOpen(toggleEvent.newState === "open");
    };
    el.addEventListener("toggle", handleToggle);
    return () => el.removeEventListener("toggle", handleToggle);
  }, []);

  const closeMobileMenu = () => {
    const el = popoverRef.current;
    if (el && typeof el.hidePopover === "function") {
      try {
        el.hidePopover();
      } catch {
        // Ignore if already closed
      }
    }
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-[box-shadow,border-color] duration-200 ${
        scrolled
          ? "border-b border-[#E5E5E5] shadow-[0_8px_30px_rgb(21,21,21,0.06)]"
          : "border-b border-[#E5E5E5]/70"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand Logo — Original un-distorted artwork */}
        <a
          href="#home"
          className="flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#E50914]"
          aria-label={`${BUSINESS.name} – Home`}
        >
          <div className="relative h-14 w-16 shrink-0 overflow-hidden bg-white sm:h-[60px] sm:w-[68px]">
            <Image
              src={BUSINESS.logo}
              alt={`${BUSINESS.name} official logo`}
              fill
              sizes="68px"
              className="object-contain object-center"
              priority
            />
          </div>
          <div className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-lg font-extrabold tracking-tight text-[#151515]">
              Smart<span className="text-[#E50914]">Drive</span>
            </span>
            <span className="mt-1 text-[10px] font-semibold tracking-[0.18em] text-[#525252] uppercase">
              Cars &amp; Drivers
            </span>
          </div>
        </a>

        {/* Single Semantic Navigation Landmark */}
        <nav aria-label="Primary" className="flex items-center gap-2 lg:gap-7">
          <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-[#151515]"
                        : "text-[#525252] hover:text-[#151515]"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#E50914]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden sm:block">
            <WhatsAppButton label="Book on WhatsApp" size="sm" variant="red" />
          </div>

          {/* Mobile Menu Trigger using native Popover API */}
          <button
            type="button"
            popoverTarget="mobile-site-menu"
            popoverTargetAction="toggle"
            aria-controls="mobile-site-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#E5E5E5] bg-white text-[#151515] transition-colors hover:border-[#151515] lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          {/* Native Popover Mobile Drawer */}
          <div
            ref={popoverRef}
            id="mobile-site-menu"
            popover="auto"
            className="mobile-nav-popover lg:hidden"
          >
            <div className="flex flex-col p-5">
              <div className="mb-4 flex items-center justify-between border-b border-[#E5E5E5] pb-3">
                <span className="font-display text-sm font-bold tracking-wide text-[#151515] uppercase">
                  Navigation
                </span>
                <button
                  type="button"
                  popoverTarget="mobile-site-menu"
                  popoverTargetAction="hide"
                  aria-label="Close navigation menu"
                  className="inline-flex h-8 w-8 items-center justify-center text-[#525252] hover:text-[#151515]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <ul className="flex flex-col divide-y divide-[#F0F0F0]">
                {NAV_LINKS.map((link) => {
                  const isActive = activeHash === link.href;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={closeMobileMenu}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex items-center justify-between py-3.5 text-base font-medium transition-colors ${
                          isActive
                            ? "text-[#E50914]"
                            : "text-[#151515] hover:text-[#E50914]"
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 bg-[#E50914]"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-5 border-t border-[#E5E5E5] pt-5">
                <WhatsAppButton
                  label="Book on WhatsApp"
                  fullWidth
                  variant="red"
                />
                <p className="mt-3 text-center text-xs text-[#6B6B6B]">
                  {BUSINESS.tagline}
                </p>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
