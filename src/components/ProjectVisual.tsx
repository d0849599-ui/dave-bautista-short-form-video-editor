import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ProjectVisualProps {
  src?: string;
  alt: string;
  title: string;
  index?: string;
  visualType?: 'photo' | 'blueprint';
  className?: string;
  imgClassName?: string;
}

export function ProjectVisual({
  src,
  alt,
  title,
  index = '06',
  visualType = 'photo',
  className = '',
  imgClassName = '',
}: ProjectVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (visualType === 'blueprint' || !src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-[#2a2e33] select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 640 480"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id={`grid-${index}`}
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="rgba(238,240,243,0.06)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="640" height="480" fill="#2a2e33" />
          <rect width="640" height="480" fill={`url(#grid-${index})`} />

          {/* Architectural isometric stacked sheets */}
          <g transform="translate(320, 240)">
            <polygon
              points="0,126 -170,40 0,-46 170,40"
              fill="#32363c"
              stroke="rgba(238,240,243,0.18)"
              strokeWidth="1.25"
            />
            <polygon
              points="0,78 -170,-8 0,-94 170,-8"
              fill="#363b42"
              stroke="rgba(238,240,243,0.22)"
              strokeWidth="1.25"
            />
            <polygon
              points="0,30 -170,-56 0,-142 170,-56"
              fill="#3d434b"
              stroke="rgba(238,240,243,0.34)"
              strokeWidth="1.25"
            />

            {/* Index rule lines on top plane */}
            <line
              x1="-92"
              y1="-56"
              x2="18"
              y2="-112"
              stroke="rgba(238,240,243,0.4)"
              strokeWidth="1.5"
            />
            <line
              x1="-64"
              y1="-42"
              x2="46"
              y2="-98"
              stroke="rgba(238,240,243,0.25)"
              strokeWidth="1.5"
            />
            <line
              x1="-36"
              y1="-28"
              x2="74"
              y2="-84"
              stroke="rgba(238,240,243,0.25)"
              strokeWidth="1.5"
            />

            {/* Signal red architectural registration mark */}
            <line
              x1="-170"
              y1="-56"
              x2="0"
              y2="30"
              stroke="#d9382c"
              strokeWidth="2.5"
            />
            <circle cx="0" cy="30" r="4.5" fill="#d9382c" />

            {/* Vertical guide drops */}
            <line
              x1="-170"
              y1="-56"
              x2="-170"
              y2="40"
              stroke="rgba(238,240,243,0.16)"
              strokeDasharray="4 4"
            />
            <line
              x1="170"
              y1="-56"
              x2="170"
              y2="40"
              stroke="rgba(238,240,243,0.16)"
              strokeDasharray="4 4"
            />
            <line
              x1="0"
              y1="30"
              x2="0"
              y2="126"
              stroke="rgba(238,240,243,0.16)"
              strokeDasharray="4 4"
            />
          </g>

          {/* Outer hairline frame ticks */}
          <path
            d="M 32 52 L 32 32 L 52 32 M 608 52 L 608 32 L 588 32 M 32 428 L 32 448 L 52 448 M 608 428 L 608 448 L 588 448"
            fill="none"
            stroke="rgba(238,240,243,0.22)"
            strokeWidth="1.25"
          />
        </svg>

        {hasError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#2a2e33]/95 p-6 text-center">
            <Layers className="h-5 w-5 text-[#a6afbc]" strokeWidth={1.5} />
            <span className="text-sm font-medium text-[#eef0f3]">{title}</span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-5 py-4 text-xs font-mono text-[#a6afbc] tabular-nums">
          <span>Archive Spec {index}</span>
          <span>Isometric Index</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#2a2e33] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
      />
    </div>
  );
}
