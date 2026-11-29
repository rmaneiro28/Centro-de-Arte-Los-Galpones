import { useState } from "react";

/**
 * Imagen editorial con carga progresiva y respaldo arquitectónico/botánico
 * en caso de que la red esté limitada o la URL externa no responda.
 */
export default function EditorialImage({
  src,
  alt,
  className = "",
  label = "Los Galpones · Caracas",
  dark = false,
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden ${
          dark
            ? "bg-gradient-to-br from-[#111613] via-[#1C3A2B]/60 to-[#111613] text-[#F6F4EF]"
            : "bg-gradient-to-br from-[#E3E8E1] via-[#F6F4EF] to-[#B85D3B]/20 text-[#1C3A2B]"
        } ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 400 260"
          className="h-full w-full opacity-30"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M40 220V110L120 75L200 110V220M200 220V95L280 65L360 95V220"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="305" cy="60" r="28" stroke="currentColor" strokeWidth="1" />
          <path
            d="M20 220H380"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
        <span className="absolute bottom-4 left-4 text-xs tracking-widest uppercase opacity-75">
          {label}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
