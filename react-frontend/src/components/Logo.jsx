import React from 'react';

/**
 * Custom Brand SVG Logo for Digital E-Bus Pass.
 * Features a Deep Navy Indigo (#0F294A) and Vibrant Saffron Orange (#F97316)
 * transit emblem with a modern Indian city bus silhouette and Emerald Teal (#0D9488) accent.
 */
export default function Logo({ size = 42 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Digital E-Bus Pass Logo"
    >
      <defs>
        <linearGradient id="indianBusLogoGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F294A" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>
      </defs>

      {/* Deep Navy-to-Teal Rounded Emblem */}
      <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#indianBusLogoGrad)" />

      {/* Saffron Top Accent Stripe */}
      <rect x="11" y="7" width="26" height="2.6" rx="1.3" fill="#F97316" />

      {/* Indian City Bus Body */}
      <rect x="11.5" y="12" width="25" height="20" rx="5" fill="#FFFFFF" fillOpacity="0.97" />

      {/* Panoramic Bus Windshield */}
      <rect x="14.5" y="15" width="19" height="8" rx="2" fill="#0F294A" />

      {/* Route LED Destination Board */}
      <rect x="19" y="13" width="10" height="1.5" rx="0.75" fill="#F97316" />

      {/* Headlights */}
      <circle cx="16.5" cy="27.2" r="1.9" fill="#F97316" />
      <circle cx="31.5" cy="27.2" r="1.9" fill="#F97316" />

      {/* Smart QR / Bus Corridor Wave */}
      <path
        d="M12 36.5C17 34.5 22 38.5 28 36.5C31.5 35.3 34 35.3 36 36.2"
        stroke="#5EEAD4"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
