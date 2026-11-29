import { useEffect, useRef, useState } from "react";

/**
 * Hook de animación por scroll usando Intersection Observer.
 * @param {object} options
 * @param {number} options.threshold  - 0 a 1, fracción visible para disparar (default 0.15)
 * @param {string} options.rootMargin - margen del viewport (default "0px 0px -60px 0px")
 * @param {boolean} options.once     - si es true, la animación solo ocurre una vez (default true)
 */
export function useScrollAnimation({
  threshold = 0.15,
  rootMargin = "0px 0px -60px 0px",
  once = true,
} = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.unobserve(el);
  }, [threshold, rootMargin, once]);

  return { ref, isVisible };
}

/**
 * Hook para un efecto de contador ascendente animado.
 * @param {number} end - Valor final
 * @param {number} duration - Duración en ms (default 1800)
 * @param {boolean} start - Disparar cuando sea true
 */
export function useCounter(end, duration = 1800, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, start]);

  return count;
}

/**
 * Hook para seguimiento de posición de scroll.
 * Devuelve { scrollY, scrollProgress } donde scrollProgress es 0–1 en la página completa.
 */
export function useScrollPosition() {
  const [scrollState, setScrollState] = useState({ scrollY: 0, scrollProgress: 0 });

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = docH > 0 ? scrollY / docH : 0;
      setScrollState({ scrollY, scrollProgress });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return scrollState;
}
