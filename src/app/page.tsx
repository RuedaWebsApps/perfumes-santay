import Image from "next/image";
import { SITE, telLink, waLink } from "@/lib/site";

// Secciones de la tienda preservadas para reactivación:
// import { Hero } from "@/components/Hero";
// import { CatalogSection } from "@/components/CatalogSection";
// import { BusinessCardSection } from "@/components/BusinessCardSection";
// import { AboutSection } from "@/components/AboutSection";
// import { LocationSection } from "@/components/LocationSection";

export default function MaintenancePage() {
  return (
    <div className="relative min-h-screen w-full bg-[#07080c] text-white flex flex-col items-center justify-between p-6 sm:p-12 overflow-hidden selection:bg-amber-500 selection:text-black">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-950/20 via-[#07080c] to-[#07080c] pointer-events-none" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-amber-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-amber-600/5 blur-[130px] rounded-full pointer-events-none" />

      {/* Header brand emblem */}
      <header className="relative z-10 w-full max-w-4xl flex items-center justify-center pt-4">
        <div className="flex items-center gap-3 px-5 py-2.5 rounded-full border border-amber-500/30 bg-black/50 backdrop-blur-md shadow-lg shadow-black/50">
          <div className="relative w-8 h-8 rounded-full overflow-hidden border border-amber-500/40 p-0.5 bg-black">
            <Image
              src="/logo-santay.png"
              alt={SITE.name}
              fill
              className="object-contain"
              priority
            />
          </div>
          <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-white uppercase">
            Perfumery <span className="text-amber-400">Santay</span>
          </span>
        </div>
      </header>

      {/* Main suspension notice container */}
      <main className="relative z-10 max-w-2xl w-full text-center my-auto py-12 px-4 flex flex-col items-center">
        {/* Status pill indicator */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
          <span>Aviso Importante</span>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight mb-6">
          Temporalmente <br />
          <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent drop-shadow-[0_2px_15px_rgba(212,175,55,0.25)]">
            Fuera de Servicio
          </span>
        </h1>

        {/* Description text */}
        <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-lg mx-auto mb-10">
          Nuestra plataforma web se encuentra temporalmente suspendida por mantenimiento y actualización del catálogo. 
          Estaremos de vuelta muy pronto con nuevas colecciones exclusivas.
        </p>

        {/* Direct Contact Card */}
        <div className="w-full max-w-md rounded-2xl bg-zinc-950/80 border border-zinc-800/80 p-6 backdrop-blur-xl shadow-2xl space-y-4">
          <p className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">
            ¿Deseas consultar o realizar un pedido?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <a
              href={waLink("Hola Angel Santay, me comunico para consultar disponibilidad de perfumes.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-950/40 flex items-center justify-center gap-2"
            >
              <span>Escribir por WhatsApp</span>
            </a>
            <a
              href={telLink}
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-zinc-800 hover:border-amber-500/50 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs font-semibold tracking-wider transition-all flex items-center justify-center gap-2"
            >
              <span>{SITE.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 w-full text-center text-xs text-zinc-600 pb-4">
        <p>&copy; 2026 {SITE.name} &bull; Round Rock, TX &bull; Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
