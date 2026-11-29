import { useState } from "react";
import {
  BookOpen,
  Clock,
  Coffee,
  Film,
  Frame,
  MapPin,
  Trees,
} from "lucide-react";
import { spacesData } from "../data/galponesData";
import EditorialImage from "./EditorialImage";
import ScrollReveal from "./ScrollReveal";

const spaceIcons = {
  jardines: Trees,
  galerias: Frame,
  cine: Film,
  biblioteca: BookOpen,
  gastronomia: Coffee,
};

export default function SpacesExplorer() {
  const [activeId, setActiveId] = useState(spacesData[0].id);
  const activeSpace = spacesData.find((s) => s.id === activeId) ?? spacesData[0];

  return (
    <section
      id="espacios"
      className="border-t border-[#1C3A2B]/12 bg-[#E3E8E1]/45 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Encabezado */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <ScrollReveal variant="fade-right" duration={700}>
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#B85D3B] uppercase">
                Mapa Vivo · 5 Pilares del Centro
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-medium text-[#161817] sm:text-5xl">
                Recorre los Espacios
              </h2>
            </div>
          </ScrollReveal>
          <ScrollReveal variant="fade-left" delay={120} duration={700}>
            <p className="max-w-md text-sm leading-relaxed text-[#161817]/70">
              Selecciona cada pabellón o área del plano arquitectónico para
              conocer su atmósfera, horarios y propuesta cultural.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Selector de plano */}
          <ScrollReveal variant="fade-right" delay={80} duration={800} className="lg:col-span-5">
            <div className="rounded-3xl border border-[#1C3A2B]/15 bg-[#F6F4EF] p-4 shadow-sm sm:p-5">
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="text-[11px] font-semibold tracking-[0.15em] text-[#1C3A2B]/70 uppercase">
                  Plano Esquemático
                </span>
                <span className="text-[11px] text-[#B85D3B]">Los Chorros · Caracas</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {spacesData.map((space, i) => {
                  const Icon = spaceIcons[space.id] ?? Trees;
                  const isActive = space.id === activeId;
                  return (
                    <button
                      key={space.id}
                      type="button"
                      onClick={() => setActiveId(space.id)}
                      style={{ transitionDelay: `${i * 40}ms` }}
                      className={`${space.gridArea} group flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-400 ${
                        isActive
                          ? "border-[#1C3A2B] bg-[#1C3A2B] text-[#F6F4EF] shadow-[0_10px_24px_rgba(28,58,43,0.2)] scale-[1.02]"
                          : "border-[#1C3A2B]/15 bg-[#E3E8E1]/50 text-[#161817] hover:border-[#1C3A2B]/40 hover:bg-[#E3E8E1] hover:scale-[1.01]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-[11px] font-semibold tracking-widest ${isActive ? "text-[#E3E8E1]" : "text-[#B85D3B]"}`}>
                          {space.code}
                        </span>
                        <Icon className={`h-4 w-4 transition-transform group-hover:scale-110 ${isActive ? "text-[#F6F4EF]" : "text-[#1C3A2B]"}`} />
                      </div>
                      <div className="mt-5">
                        <p className="font-editorial text-xl leading-tight font-semibold">
                          {space.name}
                        </p>
                        <p className={`mt-1 text-[11px] ${isActive ? "text-[#F6F4EF]/80" : "text-[#161817]/65"}`}>
                          {space.locationTag}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Panel de detalle — animación fade-left al cambiar espacio */}
          <div className="lg:col-span-7">
            <ScrollReveal variant="fade-left" delay={160} duration={800}>
              <div
                key={activeSpace.id}
                className="animate-fade-slide overflow-hidden rounded-3xl border border-[#1C3A2B]/15 bg-[#F6F4EF] shadow-[0_20px_50px_rgba(22,24,23,0.08)] transition-all duration-500"
              >
                <div className="relative overflow-hidden">
                  <EditorialImage
                    src={activeSpace.image}
                    alt={activeSpace.imageAlt}
                    label={activeSpace.name}
                    className="aspect-[16/9] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161817]/65 via-transparent to-transparent" />
                  <div className="absolute right-5 bottom-4 left-5 flex flex-wrap items-end justify-between gap-2 text-[#F6F4EF]">
                    <div>
                      <span className="text-[11px] font-semibold tracking-[0.18em] text-[#E3E8E1] uppercase">
                        Pilar {activeSpace.code}
                      </span>
                      <h3 className="font-editorial text-3xl font-medium sm:text-4xl">
                        {activeSpace.name}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F4EF]/90 px-3 py-1 text-xs font-medium text-[#161817]">
                      <MapPin className="h-3.5 w-3.5 text-[#B85D3B]" />
                      {activeSpace.locationTag}
                    </span>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <p className="font-editorial text-xl font-medium text-[#1C3A2B]">
                    {activeSpace.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#161817]/75 sm:text-base">
                    {activeSpace.description}
                  </p>
                  <div className="mt-6 flex flex-col gap-4 border-t border-[#1C3A2B]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#161817]">
                      <Clock className="h-4 w-4 text-[#B85D3B]" />
                      <span>{activeSpace.hours}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeSpace.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-[#E3E8E1] px-3 py-1 text-[11px] font-medium text-[#1C3A2B] transition-colors hover:bg-[#1C3A2B] hover:text-[#F6F4EF]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
