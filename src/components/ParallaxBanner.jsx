import { useRef } from "react";
import { useScrollPosition } from "../hooks/useScrollAnimation";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { Leaf, ArrowRight } from "lucide-react";

/**
 * ParallaxBanner — Sección de fondo completo con parallax de scroll.
 * La imagen sube más lento que el viewport, creando profundidad cinematográfica.
 */
export default function ParallaxBanner() {
  const sectionRef = useRef(null);
  const { scrollY } = useScrollPosition();
  const { ref: textRef, isVisible } = useScrollAnimation({ threshold: 0.2 });

  // Calculamos el offset parallax relativo a la posición de la sección
  const getSectionOffset = () => {
    if (!sectionRef.current) return 0;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionCenter = rect.top + rect.height / 2;
    const viewportCenter = window.innerHeight / 2;
    return (sectionCenter - viewportCenter) * -0.35;
  };

  const parallaxY = getSectionOffset();

  return (
    <section
      ref={sectionRef}
      className="relative h-[90vh] min-h-[480px] max-h-[720px] overflow-hidden"
      aria-label="Los jardines del Centro de Arte Los Galpones"
    >
      {/* ── Imagen con parallax ── */}
      <div
        className="absolute inset-0 w-full h-[130%] -top-[15%] will-change-transform"
        style={{
          transform: `translateY(${parallaxY}px)`,
          transition: "transform 0.05s linear",
        }}
      >
        <img
          src="/jardines-galpones.jpg"
          alt="Sendero de jardines floridos en el Centro de Arte Los Galpones, Los Chorros, Caracas"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
      </div>

      {/* ── Gradientes editoriales superpuestos ── */}
      {/* Oscurece los bordes superior e inferior manteniendo el centro vivo */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#161817]/55 via-transparent to-[#161817]/65 pointer-events-none" />
      {/* Velo lateral izquierdo para texto */}
      <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-[#161817]/50 to-transparent pointer-events-none" />

      {/* ── Contenido editorial centrado ── */}
      <div
        ref={textRef}
        className="relative h-full flex flex-col justify-center px-6 sm:px-10 lg:px-16 max-w-6xl mx-auto"
      >
        {/* Eyebrow */}
        <div
          className={`inline-flex items-center gap-2 mb-4 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "0ms" }}
        >
          <Leaf className="h-3.5 w-3.5 text-[#E3E8E1]" />
          <span className="text-[11px] font-semibold tracking-[0.22em] text-[#E3E8E1] uppercase">
            Jardines · Los Chorros · Caracas
          </span>
        </div>

        {/* Titular editorial serif */}
        <h2
          className={`font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.04] text-[#F6F4EF] max-w-2xl transition-all duration-900 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "120ms", transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
        >
          Cuatro mil metros cuadrados de naturaleza y arte{" "}
          <em className="text-[#E3E8E1]/80 not-italic">vivos</em> en la ciudad.
        </h2>

        {/* Subtítulo */}
        <p
          className={`mt-4 max-w-md text-sm sm:text-base leading-relaxed text-[#F6F4EF]/75 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "240ms" }}
        >
          Camellias, buganvilias y árboles centenarios abrazan 18 galpones
          industriales en Los Chorros. Entrada libre a los jardines.
        </p>

        {/* CTA */}
        <div
          className={`mt-8 flex flex-wrap gap-3 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "360ms" }}
        >
          <a
            href="#espacios"
            className="inline-flex items-center gap-2 rounded-full bg-[#F6F4EF] px-5 py-3 text-xs font-semibold text-[#1C3A2B] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl hover:bg-white"
          >
            <span>Recorrer los espacios</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="#agenda"
            className="inline-flex items-center gap-2 rounded-full border border-[#F6F4EF]/35 bg-transparent px-5 py-3 text-xs font-semibold text-[#F6F4EF] transition-all hover:bg-[#F6F4EF]/15 hover:-translate-y-0.5"
          >
            Ver agenda semanal
          </a>
        </div>
      </div>

      {/* ── Etiquetas flotantes de datos ── */}
      <div
        className={`absolute bottom-6 right-6 flex flex-col items-end gap-2 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
        }`}
        style={{ transitionDelay: "480ms" }}
      >
        <span className="rounded-full bg-[#1C3A2B]/85 backdrop-blur-sm px-3 py-1 text-[11px] font-medium text-[#F6F4EF]">
          18 Galpones & Jardín
        </span>
        <span className="rounded-full bg-[#B85D3B]/90 backdrop-blur-sm px-3 py-1 text-[11px] font-medium text-[#F6F4EF]">
          Entrada libre a jardines
        </span>
        <span className="rounded-full bg-[#F6F4EF]/90 backdrop-blur-sm px-3 py-1 text-[11px] font-medium text-[#161817]">
          Los Chorros · Caracas
        </span>
      </div>
    </section>
  );
}
