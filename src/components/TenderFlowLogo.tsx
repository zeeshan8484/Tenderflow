export function TenderFlowLogo({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="TenderFlow logo"
    >
      <rect width="32" height="32" rx="7" fill="#0D7377" />
      <path
        d="M8 10h10a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H8v-4z"
        fill="white"
        opacity="0.9"
      />
      <path
        d="M8 16h14a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H8v-4z"
        fill="white"
      />
      <path
        d="M8 22h7a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H8v-4z"
        fill="white"
        opacity="0.7"
      />
      <circle cx="25" cy="8" r="4" fill="#14FFEC" opacity="0.9" />
      <path
        d="M23 8l1.5 1.5L27 6"
        stroke="#0D7377"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
