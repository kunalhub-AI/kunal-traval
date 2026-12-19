import React, { useMemo, useState } from 'react';

interface DestinationImageProps {
  src: string;
  alt: string;
  destinationName: string;
  stateName?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

function buildDestinationFallbackSvg(name: string, stateName?: string): string {
  const safeName = name.replace(/[<>&'"]/g, '');
  const safeState = (stateName || 'Incredible India').replace(/[<>&'"]/g, '');
  // Deterministic hue based on destination name
  let hash = 0;
  for (let i = 0; i < safeName.length; i++) hash = (hash * 31 + safeName.charCodeAt(i)) % 360;
  const accentHue = 32 + (hash % 20);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="650" viewBox="0 0 1000 650">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0d1017"/>
        <stop offset="55%" stop-color="#171b24"/>
        <stop offset="100%" stop-color="hsl(${accentHue}, 65%, 16%)"/>
      </linearGradient>
      <radialGradient id="glow" cx="72%" cy="28%" r="48%">
        <stop offset="0%" stop-color="rgba(245,158,11,0.38)"/>
        <stop offset="100%" stop-color="rgba(245,158,11,0)"/>
      </radialGradient>
    </defs>
    <rect width="1000" height="650" fill="url(#bg)"/>
    <rect width="1000" height="650" fill="url(#glow)"/>
    <path d="M0 520 L220 340 L390 450 L620 260 L820 410 L1000 300 L1000 650 L0 650 Z" fill="rgba(255,255,255,0.05)"/>
    <path d="M0 570 L280 430 L520 510 L760 360 L1000 470 L1000 650 L0 650 Z" fill="rgba(245,158,11,0.08)"/>
    <text x="64" y="485" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="#f59e0b" letter-spacing="4">${safeState.toUpperCase()}</text>
    <text x="64" y="548" font-family="system-ui, sans-serif" font-size="52" font-weight="800" fill="#ffffff">${safeName}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const DestinationImage: React.FC<DestinationImageProps> = ({
  src,
  alt,
  destinationName,
  stateName,
  className = '',
  loading = 'lazy',
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const fallbackSrc = useMemo(
    () => buildDestinationFallbackSvg(destinationName, stateName),
    [destinationName, stateName]
  );

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0e1118]">
      {!loaded && !failed && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#141821] via-[#1c2230] to-[#11141c]" />
      )}
      <img
        src={failed ? fallbackSrc : src}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setFailed(true);
          setLoaded(true);
        }}
        className={`${className} transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
