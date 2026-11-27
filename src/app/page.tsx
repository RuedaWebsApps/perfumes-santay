import Image from "next/image";
import { SITE } from "@/lib/site";

// Secciones originales de la tienda preservadas (ocultas, no eliminadas) para reactivación futura:
// import { Hero } from "@/components/Hero";
// import { CatalogSection } from "@/components/CatalogSection";
// import { BusinessCardSection } from "@/components/BusinessCardSection";
// import { AboutSection } from "@/components/AboutSection";
// import { LocationSection } from "@/components/LocationSection";

export default function MaintenancePage() {
  return (
    <div className="relative min-h-screen w-full bg-[#050505] text-[#f5f2eb] flex flex-col items-center justify-center px-6 py-12 overflow-hidden">
      {/* Subtle luxury obsidian vignette & soft champagne spotlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(197, 160, 89, 0.09) 0%, rgba(12, 10, 8, 0.4) 38%, rgba(5, 5, 5, 1) 75%)",
        }}
      />

      {/* Architectural hairline border frame */}
      <div className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#d8ba7c]/15">
        {/* Corner golden accents */}
        <span className="absolute -top-px -left-px h-4 w-4 border-t border-l border-[#d8ba7c]/55" />
        <span className="absolute -top-px -right-px h-4 w-4 border-t border-r border-[#d8ba7c]/55" />
        <span className="absolute -bottom-px -left-px h-4 w-4 border-b border-l border-[#d8ba7c]/55" />
        <span className="absolute -bottom-px -right-px h-4 w-4 border-b border-r border-[#d8ba7c]/55" />
      </div>

      {/* Main Centered Editorial Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto px-4">
        {/* Official Medallion Logo */}
        <div className="animate-fade-rise relative mb-10 sm:mb-12">
          <div className="absolute -inset-6 rounded-full bg-[#c5a059]/10 blur-2xl pointer-events-none" />
          <div className="relative w-32 h-32 sm:w-44 sm:h-44 rounded-full shadow-[0_20px_60px_rgba(0,0,0,0.85)]">
            <Image
              src="/logo-santay.png"
              alt={SITE.name}
              fill
              sizes="(max-width: 640px) 128px, 176px"
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Hairline ornamental divider */}
        <div className="animate-fade-rise-delay-1 flex items-center justify-center gap-3 mb-8 sm:mb-10 w-full">
          <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#d8ba7c]/50" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#d8ba7c]/80" />
          <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#d8ba7c]/50" />
        </div>

        {/* Main Editorial Headline */}
        <div className="animate-fade-rise-delay-1 space-y-2 sm:space-y-3">
          <h1
            className="text-3xl sm:text-5xl md:text-6xl font-light tracking-[0.06em] leading-[1.12] text-[#f5f2eb]"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            Temporalmente
            <span className="block italic font-normal gold-gradient-text mt-1 sm:mt-1.5">
              Fuera de Servicio
            </span>
          </h1>
        </div>

        {/* Minimal subtitle */}
        <div className="animate-fade-rise-delay-2 mt-7 sm:mt-8 space-y-5">
          <p className="text-xs sm:text-sm font-light tracking-[0.06em] text-[#a6a095] leading-relaxed max-w-md mx-auto">
            Este sitio web se encuentra suspendido de manera temporal.
            Agradecemos su comprensión.
          </p>

          <p className="text-[10px] sm:text-[11px] font-normal uppercase tracking-[0.38em] text-[#6e685d]">
            Temporarily Out of Service
          </p>
        </div>
      </div>

      {/* Whisper-quiet footer inside frame */}
      <footer className="absolute bottom-7 sm:bottom-11 left-0 right-0 z-10 text-center pointer-events-none">
        <p className="text-[10px] uppercase tracking-[0.32em] text-[#4c4840]">
          &copy; 2026 {SITE.name}
        </p>
      </footer>
    </div>
  );
}
