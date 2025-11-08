export default function HawkcareLogo({ size = 40 }) {
  // Simple shield + cross icon in HawkCare+ colors
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="HawkCare Health Shield"
    >
      <defs>
        <linearGradient id="hc-maroon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7a0019" />
          <stop offset="1" stopColor="#8f0f25" />
        </linearGradient>
      </defs>
      {/* Shield */}
      <path
        d="M32 6c6.4 4.1 13.6 6.2 20 6.8v19.4c0 8.4-5.1 16.7-13.9 21.4A30.6 30.6 0 0 1 32 56a30.6 30.6 0 0 1-6.1-2.4C17.1 48.9 12 40.6 12 32.2V12.8C18.4 12.2 25.6 10.1 32 6z"
        fill="url(#hc-maroon)"
      />
      {/* White cross */}
      <path
        d="M36.5 22h-9v7.5H20v9h7.5V46h9v-7.5H44v-9h-7.5V22z"
        fill="#ffffff"
        stroke="#ffffff"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}
