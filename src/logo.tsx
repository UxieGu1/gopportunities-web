/**
 * Gopportunities brand logo system.
 *
 * Icon concept: G-shape arc with a rightward arrow — reads as "Go →"
 * Communicates: Go + Opportunity + Forward momentum + Developer-friendly
 *
 * The G arc is a C-shape (opening faces right). The horizontal "bar" of
 * the G extends outward to the right and terminates with an arrowhead,
 * transforming the classic G into a directional "Go" glyph.
 */

interface IconProps {
  size?: number;
  className?: string;
}

export function GopportunitiesIcon({ size = 36, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Badge background */}
      <rect width="40" height="40" rx="10" fill="#4F46E5" />

      {/* G arc – C-shape with opening facing right
          Center ≈ (16, 20), radius 11
          Arc from top-right opening (~22, 11) counterclockwise to bottom-right (~22, 29) */}
      <path
        d="M 22 11 A 11 11 0 1 0 22 29"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Horizontal bar extending rightward (becomes the arrow shaft) */}
      <path
        d="M 15 20 L 32 20"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Arrow chevron at the right end of the bar */}
      <path
        d="M 27 15.5 L 32 20 L 27 24.5"
        stroke="white"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

// ─── Logo variants ─────────────────────────────────────────────────────────────

/** Full logo: icon + logotype. Used in sidebar, auth, and marketing. */
export function GopportunitiesLogo({
  collapsed = false,
  className = "",
  size = 32,
}: {
  collapsed?: boolean;
  className?: string;
  size?: number;
}) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <GopportunitiesIcon size={size} className="flex-shrink-0" />
      {!collapsed && (
        <span className="font-semibold text-gray-900 dark:text-white text-[15px] tracking-tight leading-none select-none">
          gopportunities
        </span>
      )}
    </div>
  );
}

/** Auth logo: used on the indigo left panel of auth screens (always on dark bg). */
export function GopportunitiesAuthLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <GopportunitiesIcon size={36} />
      <span className="font-bold text-white text-xl tracking-tight leading-none select-none">
        gopportunities
      </span>
    </div>
  );
}
