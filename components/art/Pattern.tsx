/** Jaali lattice with a small flower in each opening. Uses the text colour. */
export function Pattern({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute inset-0 size-full ${className}`}>
      <defs>
        <pattern id={id} width="56" height="72" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M28 0C28 18 56 18 56 36C56 54 28 54 28 72C28 54 0 54 0 36C0 18 28 18 28 0Z" />
            <path d="M28 27C24 32 24 32 19 36C24 40 24 40 28 45C32 40 32 40 37 36C32 32 32 32 28 27Z" />
            <circle cx="0" cy="0" r="3" />
            <circle cx="56" cy="0" r="3" />
            <circle cx="0" cy="72" r="3" />
            <circle cx="56" cy="72" r="3" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
