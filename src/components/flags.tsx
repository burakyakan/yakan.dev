export function FlagTR({ className = "h-3.5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <mask id="tr-crescent-mask">
          <rect width="24" height="16" fill="white" />
          <circle cx="11.1" cy="8" r="3.45" fill="black" />
        </mask>
      </defs>
      <rect
        x="0.75"
        y="0.75"
        width="22.5"
        height="14.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle
        cx="9.8"
        cy="8"
        r="4.3"
        fill="currentColor"
        mask="url(#tr-crescent-mask)"
      />
      <path
        fill="currentColor"
        d="M13.65 8l3.9-1.27-2.41 3.32V5.95l2.41 3.32L13.65 8Z"
      />
    </svg>
  );
}

export function FlagGB({ className = "h-3.5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      <rect x="0.75" y="0.75" width="22.5" height="14.5" rx="2" />
      <path d="M1.5 1.5l21 13M22.5 1.5l-21 13" strokeWidth="1.5" opacity="0.7" />
      <path d="M12 0.75v14.5M0.75 8h22.5" strokeWidth="2.2" />
    </svg>
  );
}

export function FlagES({ className = "h-3.5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="0.75"
        y="0.75"
        width="22.5"
        height="14.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M0.75 4.4h22.5M0.75 11.6h22.5"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M4.3 6.2v3.6M9.5 6.2v3.6"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M5.5 6.6h2.8v1.9a1.4 1.4 0 0 1-2.8 0V6.6Z"
        fill="currentColor"
      />
      <path
        d="M5.6 5.7h2.6"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FlagTRFilled({ className = "h-3.5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 16" fill="none" className={className} aria-hidden="true">
      <defs>
        <mask id="tr-filled-mask">
          <rect width="24" height="16" rx="2" fill="white" />
          <circle cx="9.8" cy="8" r="4.3" fill="black" />
          <circle cx="11.1" cy="8" r="3.45" fill="white" />
          <path
            fill="black"
            d="M13.65 8l3.9-1.27-2.41 3.32V5.95l2.41 3.32L13.65 8Z"
          />
        </mask>
      </defs>
      <rect width="24" height="16" rx="2" fill="currentColor" mask="url(#tr-filled-mask)" />
    </svg>
  );
}

export function FlagGBFilled({ className = "h-3.5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 16" fill="none" className={className} aria-hidden="true">
      <defs>
        <clipPath id="gb-clip">
          <rect width="24" height="16" rx="2" />
        </clipPath>
        <mask id="gb-filled-mask">
          <rect width="24" height="16" rx="2" fill="white" />
          <path d="M0 0l24 16M24 0L0 16" stroke="black" strokeWidth="2.8" />
          <path d="M12 0v16M0 8h24" stroke="black" strokeWidth="4.6" />
        </mask>
      </defs>
      <rect x="0.375" y="0.375" width="23.25" height="15.25" rx="2" stroke="currentColor" strokeWidth="1" opacity="1" />
      <g clipPath="url(#gb-clip)">
        <rect width="24" height="16" fill="currentColor" mask="url(#gb-filled-mask)" />
        <path d="M0 0l24 16M24 0L0 16" stroke="currentColor" strokeWidth="1" opacity="0.85" />
        <path d="M12 0v16M0 8h24" stroke="currentColor" strokeWidth="2.2" />
      </g>
    </svg>
  );
}

export function FlagESFilled({ className = "h-3.5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 16" fill="none" className={className} aria-hidden="true">
      <defs>
        <clipPath id="es-clip">
          <rect width="24" height="16" rx="2" />
        </clipPath>
      </defs>
      <g clipPath="url(#es-clip)">
        <rect width="24" height="4.2" fill="currentColor" />
        <rect y="11.8" width="24" height="4.2" fill="currentColor" />
        <rect y="4.2" width="24" height="7.6" fill="currentColor" opacity="0.12" />
        <path d="M4.3 6.2v3.6M9.5 6.2v3.6" stroke="currentColor" strokeWidth="0.85" strokeLinecap="round" opacity="0.75" />
        <path d="M5.5 6.6h2.8v1.9a1.4 1.4 0 0 1-2.8 0V6.6Z" fill="currentColor" />
        <path d="M5.6 5.7h2.6" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
      </g>
      <rect x="0.75" y="0.75" width="22.5" height="14.5" rx="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}