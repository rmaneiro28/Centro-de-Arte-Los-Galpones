import { useRef } from "react";
import { ArrowDownRight, CalendarDays, Compass, Sparkles } from "lucide-react";
import { centerInfo, heroMedia } from "../data/galponesData";
import EditorialImage from "./EditorialImage";
import ScrollReveal from "./ScrollReveal";
import { useScrollPosition } from "../hooks/useScrollAnimation";

export default function Hero() {
  const heroRef = useRef(null);
  const { scrollY } = useScrollPosition();

  // Parallax suave: la imagen se desplaza más lento que el scroll
  const parallaxOffset = scrollY * 0.3;
  // El texto del hero se desvanece levemente al hacer scroll
  const textOpacity = Math.max(1 - scrollY / 500, 0.3);
  const textTranslate = scrollY * 0.12;

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative overflow-hidden px-4 pt-8 pb-16 sm:px-6 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Columna editorial izquierda — se mueve suavemente al hacer scroll */}
        <div
          className="lg:col-span-7"
          style={{
            opacity: textOpacity,
            transform: `translateY(-${textTranslate}px)`,
            transition: "opacity 0.1s linear",
          }}
        >
          <ScrollReveal variant="fade-right" duration={700}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B85D3B]/30 bg-[#F6F4EF] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#B85D3B]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{centerInfo.weekLabel}</span>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={80} duration={900}>
            <h1 className="font-editorial text-4xl leading-[1.06] font-medium tracking-tight text-[#161817] sm:text-5xl lg:text-[3.65rem]">
              {centerInfo.tagline}
            </h1>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={180} duration={800}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#161817]/75 sm:text-lg">
              {centerInfo.subtitle}
            </p>
          </ScrollReveal>

          {/* Dos acciones principales */}
          <ScrollReveal variant="fade-up" delay={280} duration={700}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#agenda"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1C3A2B] px-6 py-3.5 text-sm font-semibold text-[#F6F4EF] shadow-[0_10px_25px_rgba(28,58,43,0.22)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(28,58,43,0.3)]"
              >
                <CalendarDays className="h-4 w-4" />
                <span>Explorar Agenda Semanal</span>
              </a>
              <a
                href="#espacios"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#1C3A2B]/30 bg-transparent px-6 py-3.5 text-sm font-semibold text-[#1C3A2B] transition-all hover:border-[#1C3A2B] hover:bg-[#E3E8E1]/60"
              >
                <Compass className="h-4 w-4" />
                <span>Recorrer los Espacios</span>
              </a>
            </div>
          </ScrollReveal>

          {/* Datos rápidos tipo revista cultural con counters */}
          <ScrollReveal variant="fade-up" delay={380} duration={700}>
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#1C3A2B]/15 pt-6 sm:grid-cols-3">
              {[
                { label: "Trayectoria", value: "20 Años", sub: "Comunidad y arte vivo" },
                { label: "Horario General", value: "Mar – Dom", sub: "9:00 AM a 8:00 PM" },
                { label: "Ubicación", value: "Los Chorros", sub: "Caracas, Venezuela", wide: true },
              ].map(({ label, value, sub, wide }) => (
                <div key={label} className={wide ? "col-span-2 sm:col-span-1" : ""}>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B85D3B] uppercase">
                    {label}
                  </p>
                  <p className="font-editorial mt-1 text-2xl font-semibold text-[#161817]">
                    {value}
                  </p>
                  <p className="text-xs text-[#161817]/65">{sub}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Composición visual asimétrica con parallax */}
        <div className="relative lg:col-span-5">
          <ScrollReveal variant="zoom-in" delay={120} duration={1000}>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Fotografía principal con parallax interno */}
              <div className="relative overflow-hidden rounded-[2rem] border border-[#1C3A2B]/15 bg-[#E3E8E1] shadow-[0_24px_60px_rgba(22,24,23,0.12)]">
                <div
                  style={{
                    transform: `translateY(${parallaxOffset * 0.4}px)`,
                    transition: "transform 0.1s linear",
                    willChange: "transform",
                  }}
                >
                  <EditorialImage
                    src={heroMedia.mainImage}
                    alt={heroMedia.mainAlt}
                    label="Jardines y Senderos · Los Galpones"
                    className="aspect-[4/5] w-full object-cover scale-110 origin-center"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161817]/40 via-transparent to-transparent" />

                {/* Micro-etiquetas flotantes animadas */}
                {heroMedia.microTags.map((tag, i) => (
                  <span
                    key={tag.label}
                    className={`absolute rounded-full px-3 py-1 text-[11px] font-medium backdrop-blur-md transition-all duration-700 ${
                      tag.tone === "botanical"
                        ? "bg-[#1C3A2B]/85 text-[#F6F4EF]"
                        : tag.tone === "terracotta"
                        ? "bg-[#B85D3B]/90 text-[#F6F4EF]"
                        : "bg-[#F6F4EF]/90 text-[#161817]"
                    }`}
                    style={{
                      top: `${1 + i * 2.2}rem`,
                      left: "1rem",
                      transitionDelay: `${i * 100}ms`,
                    }}
                  >
                    {tag.label}
                  </span>
                ))}

                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between text-[#F6F4EF]">
                  <div>
                    <p className="text-[11px] tracking-[0.15em] uppercase opacity-80">
                      Patrimonio vivo
                    </p>
                    <p className="font-editorial text-xl font-medium">
                      Ladrillo, hierro y bosque urbano
                    </p>
                  </div>
                  <a
                    href="#espacios"
                    aria-label="Explorar espacios"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F6F4EF] text-[#1C3A2B] transition-all hover:scale-110 hover:bg-[#E3E8E1]"
                  >
                    <ArrowDownRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Tarjeta secundaria superpuesta */}
              <div className="mt-4 hidden overflow-hidden rounded-2xl border border-[#1C3A2B]/15 bg-[#F6F4EF] p-2 shadow-xl sm:block lg:absolute lg:-bottom-8 lg:-left-10 lg:mt-0 lg:w-52">
                <EditorialImage
                  src={heroMedia.secondaryImage}
                  alt={heroMedia.secondaryAlt}
                  label="Galpón 17 · Exposiciones"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
                <div className="px-1.5 pt-2 pb-1">
                  <p className="text-[10px] font-semibold tracking-wider text-[#B85D3B] uppercase">
                    Galpón 17 & Salas
                  </p>
                  <p className="font-editorial text-sm font-semibold text-[#161817]">
                    Arte contemporáneo
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Flecha de scroll hacia abajo */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 transition-all duration-500"
        style={{ opacity: Math.max(1 - scrollY / 180, 0) }}
        aria-hidden="true"
      >
        <span className="text-[10px] tracking-[0.2em] text-[#1C3A2B]/50 uppercase">
          Scroll
        </span>
        <div className="h-8 w-[1px] bg-gradient-to-b from-[#1C3A2B]/40 to-transparent animate-bounce" />
      </div>
    </section>
  );
}
