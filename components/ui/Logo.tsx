/** NoodlePark logosu: buharı tüten kase işareti ve yazı. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <path
        d="M14 8c-2 2.6 2 4 0 6.6M20 6.5c-2 2.6 2 4 0 6.6M26 8c-2 2.6 2 4 0 6.6"
        stroke="#FFB347"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />
      <path d="M6 19h28a14 13 0 0 1-28 0z" fill="#FFB347" />
      <path d="M15 33.5h10" stroke="#FFB347" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-semibold tracking-tight ${className}`}>
      Noodle<span className="text-amber">Park</span>
    </span>
  );
}
