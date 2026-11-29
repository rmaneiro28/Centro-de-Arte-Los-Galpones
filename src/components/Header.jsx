import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { getLiveStatus } from "../utils/calendarAndShare";
import { useScrollPosition } from "../hooks/useScrollAnimation";

export default function Header() {
  const liveStatus = getLiveStatus();
  const { scrollY } = useScrollPosition();

  // El header se "comprime" ligeramente después de hacer scroll 60px
  const isScrolled = scrollY > 60;

  return (
    <header
      className={`sticky top-0 z-30 px-4 transition-all duration-500 ${
        isScrolled ? "pt-2 sm:pt-2.5" : "pt-3 sm:pt-4"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-[#1C3A2B]/12 bg-[#F6F4EF]/85 px-4 py-2.5 shadow-[0_8px_30px_rgba(22,24,23,0.06)] backdrop-blur-md sm:px-6 transition-all duration-500 ${
          isScrolled
            ? "shadow-[0_8px_30px_rgba(22,24,23,0.12)] bg-[#F6F4EF]/95"
            : ""
        }`}
      >
        {/* Logotipo tipográfico */}
        <a
          href="#inicio"
          className="group flex items-baseline gap-2 text-[#161817] focus:outline-none"
        >
          <span
            className={`font-editorial font-semibold tracking-tight transition-all duration-500 ${
              isScrolled ? "text-base sm:text-lg" : "text-lg sm:text-xl"
            }`}
          >
            Centro de Arte Los Galpones
          </span>
          <span className="hidden text-[11px] font-medium tracking-[0.16em] text-[#B85D3B] uppercase sm:inline">
            · 20 Años
          </span>
        </a>

        {/* Píldora discreta de estado en tiempo real */}
        <div
          className="hidden items-center gap-2 rounded-full border border-[#1C3A2B]/15 bg-[#E3E8E1]/70 px-3 py-1 text-xs font-medium text-[#1C3A2B] md:flex"
          title={liveStatus.detail}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              liveStatus.isOpen
                ? "animate-pulse bg-[#1C3A2B]"
                : "bg-[#B85D3B]"
            }`}
          />
          <span>{liveStatus.label}</span>
        </div>

        {/* Accesos rápidos */}
        <nav
          aria-label="Navegación principal"
          className="flex items-center gap-4 text-xs font-medium text-[#161817]/80 sm:gap-5 sm:text-sm"
        >
          <a href="#agenda" className="transition-colors hover:text-[#1C3A2B]">
            Agenda
          </a>
          <a href="#espacios" className="transition-colors hover:text-[#1C3A2B]">
            Espacios
          </a>
          <a
            href="#como-llegar"
            className="inline-flex items-center gap-1 rounded-full bg-[#1C3A2B] px-3 py-1.5 text-xs font-medium text-[#F6F4EF] transition-all hover:scale-[1.02] hover:bg-[#152d21]"
          >
            <MapPin className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Cómo llegar</span>
            <span className="sm:hidden">Ir</span>
          </a>
        </nav>
      </div>

      {/* Píldora en vivo visible en móvil debajo del header */}
      <div className="mt-2 flex justify-center md:hidden">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#1C3A2B]/12 bg-[#E3E8E1]/90 px-3 py-1 text-[11px] font-medium text-[#1C3A2B] backdrop-blur-sm">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              liveStatus.isOpen ? "animate-pulse bg-[#1C3A2B]" : "bg-[#B85D3B]"
            }`}
          />
          <span>{liveStatus.label}</span>
        </div>
      </div>

      {/* Barra de progreso de scroll */}
      <div
        className="absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-[#1C3A2B] via-[#B85D3B] to-[#1C3A2B] transition-all duration-100"
        style={{ width: `${Math.min((scrollY / 200) * 100, 100)}%`, opacity: isScrolled ? 0.6 : 0 }}
        aria-hidden="true"
      />
    </header>
  );
}
