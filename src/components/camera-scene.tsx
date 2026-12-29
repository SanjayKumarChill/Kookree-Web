import type { SceneId } from "@/lib/demo";

const palettes: Record<SceneId, { sky: string; floor: string; accent: string }> = {
  entrance: { sky: "#243044", floor: "#1a2230", accent: "#f5c518" },
  gate: { sky: "#1d2a24", floor: "#152019", accent: "#ff7442" },
  ward: { sky: "#24343a", floor: "#1b282d", accent: "#7ddec0" },
  warehouse: { sky: "#2a261f", floor: "#1d1a15", accent: "#f0b429" },
  counter: { sky: "#2a2433", floor: "#1d1924", accent: "#c8c2ff" },
  apron: { sky: "#1c2838", floor: "#141c28", accent: "#8eb6ff" },
  corridor: { sky: "#22262e", floor: "#171a20", accent: "#d7d2c6" },
  dock: { sky: "#17303a", floor: "#10242c", accent: "#5ec8d8" },
};

function Person({ x, y, fill = "#d9d3c5", scale = 1 }: { x: number; y: number; fill?: string; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle cx="0" cy="-16" r="5.2" fill={fill} />
      <path d="M-6  -9c0-2 12-2 12 0v16c0 2-3 3-6 3s-6-1-6-3Z" fill={fill} />
      <path d="M-5 10v12M5 10v12" stroke={fill} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

export function CameraScene({
  scene,
  highlight = false,
  label,
}: {
  scene: SceneId;
  highlight?: boolean;
  label?: string;
}) {
  const palette = palettes[scene];

  return (
    <div className="relative overflow-hidden rounded-xl bg-[#10141b]">
      <svg viewBox="0 0 320 180" className="block h-full w-full" role="img" aria-label={label ?? `${scene} camera view`}>
        <rect width="320" height="180" fill={palette.sky} />
        <rect y="118" width="320" height="62" fill={palette.floor} />
        <path d="M0 118h320" stroke="rgba(255,255,255,0.12)" />
        {scene === "entrance" ? (
          <>
            <rect x="118" y="28" width="84" height="90" rx="4" fill="#31415a" />
            <rect x="128" y="40" width="28" height="78" fill="#1a2433" />
            <rect x="164" y="40" width="28" height="78" fill="#1a2433" />
            <Person x={146} y={108} fill="#e7c7a4" />
            <Person x={176} y={110} fill="#c9b39a" />
            <rect x="138" y="86" width="46" height="28" rx="3" fill="none" stroke={palette.accent} strokeWidth="1.6" />
          </>
        ) : null}
        {scene === "gate" ? (
          <>
            <rect x="40" y="36" width="18" height="82" fill="#2c3b32" />
            <rect x="262" y="36" width="18" height="82" fill="#2c3b32" />
            <path d="M58 70h204" stroke="#8aa090" strokeWidth="3" />
            <path d="M58 92h204" stroke="#8aa090" strokeWidth="3" />
            <Person x={168} y={112} fill="#d7c2a6" />
            <rect x="176" y="92" width="14" height="18" rx="2" fill="#3d4a3f" />
            <rect x="150" y="78" width="48" height="52" rx="3" fill="none" stroke={palette.accent} strokeWidth="1.6" />
          </>
        ) : null}
        {scene === "ward" ? (
          <>
            <rect x="24" y="48" width="70" height="40" rx="3" fill="#31464c" />
            <rect x="226" y="48" width="70" height="40" rx="3" fill="#31464c" />
            <Person x={150} y={128} fill="#e4d2bc" scale={0.9} />
            <ellipse cx="168" cy="132" rx="28" ry="8" fill="#cbb79f" />
            <rect x="128" y="108" width="62" height="36" rx="3" fill="none" stroke={palette.accent} strokeWidth="1.6" />
          </>
        ) : null}
        {scene === "warehouse" ? (
          <>
            <path d="M40 118 160 48 280 118" fill="#3a3428" />
            <rect x="70" y="96" width="54" height="28" rx="3" fill="#c9a227" />
            <circle cx="82" cy="126" r="6" fill="#111" />
            <circle cx="112" cy="126" r="6" fill="#111" />
            <Person x={210} y={112} fill="#d9c3a4" />
            <path d="M150 118h90" stroke="#f5c518" strokeDasharray="6 5" />
            <rect x="62" y="84" width="78" height="50" rx="3" fill="none" stroke={palette.accent} strokeWidth="1.6" />
          </>
        ) : null}
        {scene === "counter" ? (
          <>
            <rect x="36" y="78" width="248" height="18" rx="3" fill="#4a3f5c" />
            <Person x={78} y={112} />
            <Person x={108} y={114} fill="#cbb79f" />
            <Person x={138} y={112} fill="#e0c8aa" />
            <Person x={168} y={115} fill="#d2b89a" />
            <Person x={198} y={113} fill="#c4ae96" />
            <Person x={228} y={114} fill="#e7d0b4" />
            <rect x="64" y="86" width="180" height="48" rx="3" fill="none" stroke={palette.accent} strokeWidth="1.6" />
          </>
        ) : null}
        {scene === "apron" ? (
          <>
            <ellipse cx="168" cy="78" rx="78" ry="22" fill="#2c3d55" />
            <rect x="92" y="70" width="150" height="16" rx="8" fill="#3d5270" />
            <circle cx="118" cy="108" r="16" fill="#243246" />
            <Person x={214} y={118} fill="#d9c3a4" />
            <Person x={236} y={120} fill="#cbb79f" />
            <rect x="96" y="58" width="156" height="72" rx="3" fill="none" stroke={palette.accent} strokeWidth="1.6" />
          </>
        ) : null}
        {scene === "corridor" ? (
          <>
            <path d="M40 118 120 40h80l80 78" fill="#2a303a" />
            <rect x="148" y="52" width="24" height="66" fill="#1a1e26" />
            <ellipse cx="168" cy="128" rx="34" ry="8" fill="#cbb79f" />
            <circle cx="142" cy="122" r="5" fill="#d7c4aa" />
            <rect x="136" y="116" width="58" height="16" rx="6" fill="#d7c4aa" />
            <rect x="128" y="108" width="78" height="32" rx="3" fill="none" stroke={palette.accent} strokeWidth="1.6" />
          </>
        ) : null}
        {scene === "dock" ? (
          <>
            <rect y="96" width="320" height="28" fill="#1d4652" />
            <path d="M70 108c18-16 70-16 92 0v10H70Z" fill="#d7e4e8" />
            <rect x="40" y="70" width="16" height="48" fill="#2a4a54" />
            <rect x="250" y="64" width="28" height="54" fill="#2a4a54" />
            <rect x="62" y="86" width="112" height="36" rx="3" fill="none" stroke={palette.accent} strokeWidth="1.6" />
          </>
        ) : null}
        <text x="12" y="18" fill="rgba(255,255,255,0.72)" fontSize="9" fontFamily="ui-monospace, monospace">
          {label ?? scene.toUpperCase()}
        </text>
      </svg>
      {highlight ? (
        <>
          <div className="pointer-events-none absolute inset-0 rounded-xl ring-4 ring-bird" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-16 scanline" />
        </>
      ) : null}
    </div>
  );
}
