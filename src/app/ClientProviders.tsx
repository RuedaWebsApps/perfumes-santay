"use client";

import { ReactNode } from "react";
import { I18nProvider } from "@/lib/i18n";

// Componentes originales preservados para reactivación inmediata:
// import { Navbar } from "@/components/Navbar";
// import { Footer } from "@/components/Footer";
// import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
// import { SplashLoader } from "@/components/SplashLoader";

export function ClientProviders({ children }: { children: ReactNode }) {
  // Modo suspensión temporal:
  // Todos los componentes de la tienda están intactos y temporalmente ocultos.
  return (
    <I18nProvider>
      <main className="min-h-screen flex flex-col">{children}</main>
    </I18nProvider>
  );
}
