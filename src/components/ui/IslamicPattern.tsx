interface IslamicPatternProps {
  id: string;
  stroke?: string;
  className?: string;
}

export default function IslamicPattern({
  id,
  stroke = "currentColor",
  className = "opacity-[0.09]",
}: IslamicPatternProps) {
  return (
    <svg
      aria-hidden
      className={`h-full w-full pointer-events-none select-none text-brand ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
    >
      <defs>
        <pattern id={id} x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
          <g stroke={stroke} strokeWidth="1.2" fill="none">
            <rect x="0" y="0" width="80" height="80" />
            <path d="M 40 0 L 80 40 L 40 80 L 0 40 Z" />
            <path d="M 20 0 L 80 60 M 60 0 L 0 60 M 80 20 L 20 80 M 0 20 L 60 80" />
            <polygon points="40,10 50,30 70,40 50,50 40,70 30,50 10,40 30,30" />
            <circle cx="40" cy="40" r="8" />
            <circle cx="0" cy="0" r="6" />
            <circle cx="80" cy="0" r="6" />
            <circle cx="0" cy="80" r="6" />
            <circle cx="80" cy="80" r="6" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
