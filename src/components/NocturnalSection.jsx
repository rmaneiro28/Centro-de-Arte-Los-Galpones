import { Film, MoonStar, Sparkles } from "lucide-react";
import { nocturnalProgram } from "../data/galponesData";
import EditorialImage from "./EditorialImage";
import ScrollReveal from "./ScrollReveal";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

export default function NocturnalSection() {
  // Detectamos cuando la sección entra al viewport para el efecto de fondo
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation({
    threshold: 0.08,
    once: false,
  });

  return (
    <section
      id="noche"
      ref={sectionRef}
      className={`relative overflow-hidden px-4 py-16 text-[#F6F4EF] sm:px-6 sm:py-24 transition-colors duration-1000 ${
        sectionVisible ? "bg-[#111613]" : "bg-[#1a2219]"
      }`}
    >
      {/* Resplandores botánicos animados */}
      <div
        className={`pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#1C3A2B]/35 blur-3xl transition-all duration-1500 ${
          sectionVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"
        }`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-[#B85D3B]/15 blur-3xl transition-all duration-1500 delay-200 ${
          sectionVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-16"
        }`}
        aria-hidden="true"
      />
      {/* Estrellas decorativas SVG que aparecen con scroll */}
      <div
        className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-2000 ${
          sectionVisible ? "opacity-30" : "opacity-0"
        }`}
        aria-hidden="true"
      >
        {[
          [15, 12], [42, 8], [68, 18], [85, 6], [25, 30],
          [58, 25], [78, 35], [10, 55], [90, 50], [50, 65],
        ].map(([x, y], i) => (
          <div
            key={i}
            className="absolute h-0.5 w-0.5 rounded-full bg-[#F6F4EF] animate-pulse"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${2 + (i % 3)}s`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Columna izquierda: cartelera */}
        <div className="lg:col-span-7">
          <ScrollReveal variant="fade-right" duration={800} threshold={0.1}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F6F4EF]/15 bg-[#1C3A2B]/40 px-3.5 py-1.5 text-xs font-medium tracking-wider text-[#E3E8E1] uppercase">
              <MoonStar className="h-3.5 w-3.5 text-[#B85D3B]" />
              <span>{nocturnalProgram.eyebrow}</span>
            </div>
            <h2 className="font-editorial mt-4 text-4xl font-medium tracking-tight text-[#F6F4EF] sm:text-5xl">
              {nocturnalProgram.title}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#E3E8E1]/75 sm:text-base">
              {nocturnalProgram.subtitle}
            </p>
          </ScrollReveal>

          {/* Cartelera nocturna con stagger */}
          <div className="mt-8 divide-y divide-[#F6F4EF]/12 rounded-3xl border border-[#F6F4EF]/12 bg-white/[0.03] backdrop-blur-sm overflow-hidden">
            {nocturnalProgram.screenings.map((item, i) => (
              <ScrollReveal
                key={item.title}
                variant="fade-left"
                delay={i * 100}
                duration={700}
                threshold={0.08}
              >
                <div className="group flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center transition-colors duration-300 hover:bg-white/[0.04]">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#B85D3B] uppercase">
                      {item.day}
                    </p>
                    <h3 className="font-editorial mt-1 text-2xl font-medium text-[#F6F4EF] group-hover:text-[#E3E8E1] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#E3E8E1]/65">{item.director}</p>
                  </div>
                  <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#F6F4EF]/15 bg-[#1C3A2B]/60 px-3 py-1 text-[11px] font-medium text-[#F6F4EF]">
                    <Film className="h-3 w-3 text-[#B85D3B]" />
                    {item.tag}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Columna derecha: póster con parallax */}
        <div className="lg:col-span-5">
          <ScrollReveal variant="zoom-in" delay={200} duration={1000} threshold={0.1}>
            <div className="relative overflow-hidden rounded-[2rem] border border-[#F6F4EF]/15 bg-[#1C3A2B]/30 p-3 shadow-2xl">
              <EditorialImage
                src={nocturnalProgram.image}
                alt={nocturnalProgram.imageAlt}
                label="Cine a Cielo Abierto · Los Galpones"
                dark
                className="aspect-[4/5] w-full rounded-[1.4rem] object-cover opacity-90 transition-transform duration-700 hover:scale-[1.02]"
              />
              <div className="pointer-events-none absolute inset-3 rounded-[1.4rem] bg-gradient-to-t from-[#111613] via-transparent to-transparent" />
              <div className="absolute right-7 bottom-7 left-7">
                <div className="flex items-center gap-2 text-xs font-medium text-[#E3E8E1]/85">
                  <Sparkles className="h-3.5 w-3.5 text-[#B85D3B] animate-pulse" />
                  <span>Cine bajo los árboles · Explanada del Samán</span>
                </div>
                <p className="font-editorial mt-1 text-2xl text-[#F6F4EF]">
                  Trae un abrigo ligero; nosotros ponemos las estrellas y el sonido.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
