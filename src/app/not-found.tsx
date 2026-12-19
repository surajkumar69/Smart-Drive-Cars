import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BUSINESS } from "@/data/business";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#151515] px-6 py-20 text-center text-white">
      <div className="mb-8 h-1 w-16 bg-[#E50914]" />
      <p className="text-xs font-semibold tracking-[0.25em] text-[#E50914] uppercase">
        Error 404
      </p>
      <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-base text-white/70">
        The route you requested could not be found. Return to {BUSINESS.name} to explore our self-drive cars and driver services.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 bg-[#E50914] px-7 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#C20710]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Homepage
      </Link>
    </main>
  );
}
