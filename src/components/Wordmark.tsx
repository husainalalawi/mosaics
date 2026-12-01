// PLACEHOLDER LOGO: swap for the final identity when it's ready.
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`wordmark ${className}`} aria-label="Mosaics">
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <rect x="0" y="0" width="7" height="7" fill="currentColor" />
        <rect x="9" y="0" width="7" height="7" fill="currentColor" opacity=".45" />
        <rect x="0" y="9" width="7" height="7" fill="currentColor" opacity=".45" />
        <rect x="9" y="9" width="7" height="7" transform="rotate(45 12.5 12.5)" fill="currentColor" />
      </svg>
      <span>MOSAICS</span>
    </span>
  );
}
