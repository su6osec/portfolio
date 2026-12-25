// Animated logo: the same cream plush Muse companion as the hero 3D model,
// drawn as a crisp little SVG so it stays readable at nav size (a second
// WebGL canvas at 36px would be muddy and wasteful). It bobs, blinks,
// waves, and does a happy hop when you hover the brand.
export default function MuseLogo() {
  return (
    <svg
      className="muse-logo shrink-0"
      viewBox="0 0 64 64"
      width="36"
      height="36"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="32" cy="32" r="30" fill="#211c2e" />
      <circle cx="32" cy="32" r="30" fill="none" stroke="#8b5cf6" strokeWidth="2" />
      <g className="logo-body">
        {/* waving arm */}
        <ellipse className="logo-arm" cx="49" cy="38" rx="5" ry="10" fill="#e4cda6" />
        {/* resting arm */}
        <ellipse cx="15" cy="42" rx="5" ry="10" fill="#e4cda6" transform="rotate(16 15 42)" />
        {/* onesie body */}
        <ellipse cx="32" cy="43" rx="15" ry="16" fill="#f0dcbc" />
        {/* hood + face */}
        <circle cx="32" cy="27" r="15" fill="#f0dcbc" />
        <ellipse cx="32" cy="29" rx="10" ry="9" fill="#f7e3c0" />
        <ellipse cx="25.5" cy="32" rx="2.6" ry="1.6" fill="#f2a7a0" opacity="0.75" />
        <ellipse cx="38.5" cy="32" rx="2.6" ry="1.6" fill="#f2a7a0" opacity="0.75" />
        <circle className="logo-eye" cx="28.4" cy="28" r="1.5" fill="#241d16" />
        <circle className="logo-eye" cx="35.6" cy="28" r="1.5" fill="#241d16" />
        <path d="M29.6 32.4 q2.4 2.2 4.8 0" stroke="#8a5a44" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* stitched seam + glowing badge */}
        <circle cx="32" cy="42" r="1" fill="#c9a97e" />
        <circle cx="32" cy="47" r="1" fill="#c9a97e" />
        <path className="logo-badge" d="M39 40 l2.6 3.4 -2.6 3.4 -2.6 -3.4 Z" fill="#8b5cf6" />
        {/* feet */}
        <ellipse cx="25" cy="59" rx="5" ry="2.8" fill="#e4cda6" />
        <ellipse cx="39" cy="59" rx="5" ry="2.8" fill="#e4cda6" />
      </g>
    </svg>
  );
}
