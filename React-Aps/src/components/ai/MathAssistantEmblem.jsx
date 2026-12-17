import React from "react";

export const PROFESSOR_PHOTO_URL = "/images/prof-khadir.jpg";

/**
 * Symbole mathématique sur mesure pour le Mentor / Assistant Maths CPGE :
 * Orbite géométrique inclinée + sceau Sigma (∑) doré et blanc, sans aucune icône IA générique.
 */
export function MathAssistantEmblem({ size = 28, tone = "light", className = "", style = {} }) {
  const gradId = React.useId();
  const isAdaptive = tone === "adaptive";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: "inline-block", flexShrink: 0, ...style }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${gradId}-ring`} x1="4" y1="6" x2="36" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isAdaptive ? "#d97706" : "#fde68a"} stopOpacity="0.95" />
          <stop offset="55%" stopColor={isAdaptive ? "#2563eb" : "#93c5fd"} stopOpacity="0.9" />
          <stop offset="100%" stopColor={isAdaptive ? "#1e3a8a" : "#ffffff"} stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id={`${gradId}-sigma`} x1="11" y1="9" x2="29" y2="31" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e0f2fe" />
        </linearGradient>
      </defs>

      {/* Orbite mathématique elliptique (référence analytique / précision) */}
      <ellipse
        cx="20"
        cy="20"
        rx="16.5"
        ry="10.2"
        transform="rotate(-28 20 20)"
        stroke={isAdaptive ? "currentColor" : `url(#${gradId}-ring)`}
        strokeWidth="1.75"
        strokeLinecap="round"
        opacity={isAdaptive ? "0.78" : "0.88"}
      />

      {/* Second arc subtil en contre-symétrie */}
      <ellipse
        cx="20"
        cy="20"
        rx="16.5"
        ry="10.2"
        transform="rotate(28 20 20)"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.34"
      />

      {/* Point focal doré sur l'orbite */}
      <circle cx="32.4" cy="11.6" r="2.3" fill={isAdaptive ? "#d97706" : "#fde68a"} />

      {/* Sigma (∑) sculpté au centre */}
      <path
        d="M26.6 13.6V11.2H13.4L20.8 20L13.4 28.8H26.6V26.4"
        stroke={isAdaptive ? "currentColor" : `url(#${gradId}-sigma)`}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Portrait circulaire soigné du Pr. Anass Khadir pour tous les espaces « Contacter le professeur ».
 */
export function ProfessorAvatar({ size = 28, className = "", style = {}, alt = "Pr. Anass Khadir" }) {
  return (
    <img
      src={PROFESSOR_PHOTO_URL}
      alt={alt}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={`ak-prof-avatar ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        objectFit: "cover",
        objectPosition: "center 18%",
        flexShrink: 0,
        display: "inline-block",
        ...style,
      }}
    />
  );
}

export default MathAssistantEmblem;
