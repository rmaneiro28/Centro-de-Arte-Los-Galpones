import { useScrollAnimation } from "../hooks/useScrollAnimation";

/**
 * Wrapper de animación declarativa por scroll.
 *
 * Variantes disponibles:
 *   "fade-up"      – aparece subiendo desde abajo (default)
 *   "fade-down"    – aparece bajando desde arriba
 *   "fade-left"    – desliza desde la derecha hacia la izquierda
 *   "fade-right"   – desliza desde la izquierda hacia la derecha
 *   "fade"         – solo opacidad
 *   "scale-up"     – escala desde 0.92
 *   "zoom-in"      – escala desde 0.85 con blur ligero
 *
 * Props:
 *   delay   – retraso en ms (ej. 100, 200, 300)
 *   duration – duración en ms (default 700)
 *   threshold – fracción visible para disparar (default 0.12)
 */
export default function ScrollReveal({
  children,
  variant = "fade-up",
  delay = 0,
  duration = 700,
  threshold = 0.12,
  className = "",
  as: Tag = "div",
}) {
  const { ref, isVisible } = useScrollAnimation({ threshold });

  const base = "transition-all will-change-transform";

  const hidden = {
    "fade-up": "opacity-0 translate-y-10",
    "fade-down": "opacity-0 -translate-y-8",
    "fade-left": "opacity-0 translate-x-10",
    "fade-right": "opacity-0 -translate-x-10",
    fade: "opacity-0",
    "scale-up": "opacity-0 scale-95",
    "zoom-in": "opacity-0 scale-[0.85] blur-sm",
  }[variant] ?? "opacity-0 translate-y-10";

  const visible = {
    "fade-up": "opacity-100 translate-y-0",
    "fade-down": "opacity-100 translate-y-0",
    "fade-left": "opacity-100 translate-x-0",
    "fade-right": "opacity-100 translate-x-0",
    fade: "opacity-100",
    "scale-up": "opacity-100 scale-100",
    "zoom-in": "opacity-100 scale-100 blur-0",
  }[variant] ?? "opacity-100 translate-y-0";

  return (
    <Tag
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: isVisible ? `${delay}ms` : "0ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`${base} ${isVisible ? visible : hidden} ${className}`}
    >
      {children}
    </Tag>
  );
}
