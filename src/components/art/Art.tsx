import type { ArtKind } from "@/lib/catalog";

/** Original drawings. To use painted art later, replace these with <Image>. */

export function Girl({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 300" className={className} aria-hidden>
      <defs>
        <radialGradient id="skin" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#ffd9c0" />
          <stop offset="1" stopColor="#eea887" />
        </radialGradient>
        <linearGradient id="hoodie" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b79cff" />
          <stop offset="1" stopColor="#7c55e0" />
        </linearGradient>
      </defs>
      <path d="M68 130q-8-105 82-108 92 0 86 108 0 70 30 112-52 28-84-14H118q-30 40-84 16 34-46 34-114z" fill="#4a2c24" />
      <path d="M58 300q4-98 92-98t92 98z" fill="url(#hoodie)" />
      <path d="M122 205q28 30 56 0l-6-18h-44z" fill="#eea887" />
      <ellipse cx="150" cy="128" rx="68" ry="74" fill="url(#skin)" />
      <path d="M80 122q-2-78 70-80 74 2 72 82-30-8-48-42-30 36-94 40z" fill="#4a2c24" />
      <ellipse cx="124" cy="132" rx="11" ry="13" fill="#3a2119" />
      <circle cx="128" cy="127" r="4" fill="#fff" />
      <path d="M163 134q13-13 26 0" fill="none" stroke="#3a2119" strokeWidth="5" strokeLinecap="round" />
      <circle cx="106" cy="158" r="11" fill="#ff8f8f" opacity=".45" />
      <circle cx="194" cy="158" r="11" fill="#ff8f8f" opacity=".45" />
      <path d="M128 165q22 30 46 0z" fill="#9c2f3f" />
      <path d="M135 168h32q-16 9-32 0z" fill="#fff" />
      <path d="M76 118q0-100 74-100t74 100" fill="none" stroke="#8b63e8" strokeWidth="14" strokeLinecap="round" />
      <rect x="52" y="102" width="34" height="62" rx="17" fill="#9d7af2" />
      <rect x="214" y="102" width="34" height="62" rx="17" fill="#9d7af2" />
      <path d="M136 215v45M166 215v45" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path d="M186 268l6-18 9 12 9-12 6 18z" fill="#ffc83d" />
    </svg>
  );
}

export function Cat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 190" className={className} aria-hidden>
      <path d="M45 190q-5-70 55-70t55 70z" fill="#f4b26a" />
      <path d="M48 70L45 18l38 28zM152 70l3-52-38 28z" fill="#f4b26a" />
      <ellipse cx="100" cy="86" rx="60" ry="52" fill="#f8c083" />
      <ellipse cx="100" cy="108" rx="34" ry="24" fill="#fff4e4" />
      <ellipse cx="76" cy="84" rx="8" ry="10" fill="#3a2119" />
      <ellipse cx="124" cy="84" rx="8" ry="10" fill="#3a2119" />
      <circle cx="79" cy="80" r="3" fill="#fff" />
      <circle cx="127" cy="80" r="3" fill="#fff" />
      <path d="M94 99h12l-6 7zM100 106q-8 10-16 2M100 106q8 10 16 2" fill="#c65b5b" stroke="#8a4a3a" strokeWidth="2" />
      <path d="M42 76q0-52 58-52t58 52" fill="none" stroke="#7c55e0" strokeWidth="9" />
      <rect x="30" y="68" width="22" height="40" rx="11" fill="#8b63e8" />
      <rect x="148" y="68" width="22" height="40" rx="11" fill="#8b63e8" />
      <path d="M40 132l60 14 60-14v48l-60 12-60-12z" fill="#3f7fd6" />
      <path d="M100 146v46" stroke="#fff" strokeWidth="3" />
      <circle cx="44" cy="158" r="12" fill="#f8c083" />
      <circle cx="156" cy="158" r="12" fill="#f8c083" />
    </svg>
  );
}

export function Skyline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 260" className={className} aria-hidden preserveAspectRatio="xMidYMax slice">
      <g fill="#8f86c9" opacity=".55">
        <path d="M0 260v-90h40v-30l20-25 20 25v30h40v90zM230 260v-80h70v80z" />
      </g>
      <path d="M150 260V60h60v200z" fill="#c99a6b" />
      <path d="M145 62l35-50 35 50z" fill="#6f6aa8" />
      <path d="M180 12V0" stroke="#6f6aa8" strokeWidth="3" />
      <circle cx="180" cy="95" r="22" fill="#fff8e7" stroke="#7a5a3a" strokeWidth="4" />
      <path d="M180 82v13l10 6" stroke="#3a2119" strokeWidth="3" fill="none" />
      <path d="M160 135v110M172 135v110M188 135v110M200 135v110" stroke="#a87c52" strokeWidth="4" />
      <g fill="#7fae7a">
        <circle cx="120" cy="245" r="35" />
        <circle cx="240" cy="248" r="30" />
        <circle cx="285" cy="240" r="38" />
      </g>
    </svg>
  );
}

const Phone = ({ fill }: { fill: string }) => (
  <g>
    <rect x="95" y="14" width="110" height="180" rx="18" fill="#2c2a4a" />
    <rect x="102" y="24" width="96" height="170" rx="10" fill={fill} />
  </g>
);

const sky: Record<ArtKind, [string, string]> = {
  coffee: ["#ffe1b8", "#f3a76a"],
  reply: ["#c4e4ff", "#a9b8ff"],
  talk: ["#c7a8ff", "#ff9fc8"],
  call: ["#ffd59a", "#c99be8"],
  fix: ["#dcebb4", "#f4c98a"],
};

export function CardArt({ kind }: { kind: ArtKind }) {
  const [top, bottom] = sky[kind];
  return (
    <svg viewBox="0 0 300 180" className="block aspect-[5/3] w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={`bg-${kind}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="300" height="180" fill={`url(#bg-${kind})`} />
      {kind === "coffee" && (
        <>
          <rect x="60" y="45" width="180" height="135" fill="#fbe8cd" />
          <rect x="85" y="16" width="130" height="34" rx="6" fill="#8a5a3b" />
          <text x="150" y="40" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#fff3d6">COFFEE</text>
          <path d="M60 58h180v18q-15 14-30 0-15 14-30 0-15 14-30 0-15 14-30 0-15 14-30 0-15 14-30 0z" fill="#e0624f" />
          <rect x="85" y="90" width="70" height="55" fill="#8fc9d9" />
          <circle cx="215" cy="112" r="24" fill="#4a2c24" />
          <path d="M180 180q0-48 35-48t35 48z" fill="#3f7fd6" />
          <rect x="180" y="122" width="16" height="28" rx="3" fill="#2c2a4a" />
        </>
      )}
      {kind === "reply" && (
        <>
          <Phone fill="#eef2ff" />
          <g fill="#c9d4fb"><rect x="112" y="50" width="66" height="24" rx="10" /><rect x="128" y="120" width="60" height="24" rx="10" /></g>
          <rect x="122" y="84" width="66" height="26" rx="10" fill="#7ed39a" />
          <path d="M215 70h64v38h-44l-16 12z" fill="#63c97f" />
          <path d="M22 100h62v36l-14-8H22z" fill="#fff" />
        </>
      )}
      {kind === "talk" && (
        <>
          <circle cx="85" cy="85" r="42" fill="#4a2c24" />
          <circle cx="90" cy="94" r="32" fill="#f4b795" />
          <path d="M40 180q5-55 50-55t45 55z" fill="#ff86a6" />
          <circle cx="80" cy="92" r="4" fill="#3a2119" /><circle cx="103" cy="92" r="4" fill="#3a2119" />
          <path d="M80 108q11 11 23 0" stroke="#9c2f3f" strokeWidth="4" fill="none" />
          <rect x="170" y="52" width="90" height="72" rx="30" fill="#fff" />
          <rect x="183" y="68" width="64" height="40" rx="18" fill="#23213f" />
          <circle cx="201" cy="86" r="6" fill="#5de0f0" /><circle cx="229" cy="86" r="6" fill="#5de0f0" />
          <path d="M180 180q0-52 35-52t35 52z" fill="#eef2ff" />
          <rect x="160" y="70" width="14" height="34" rx="7" fill="#7c55e0" /><rect x="256" y="70" width="14" height="34" rx="7" fill="#7c55e0" />
        </>
      )}
      {kind === "call" && (
        <>
          <Phone fill="#3b3d7a" />
          <text x="150" y="70" textAnchor="middle" fontSize="13" fill="#fff">Incoming</text>
          <text x="150" y="88" textAnchor="middle" fontSize="13" fill="#fff">Call...</text>
          <circle cx="128" cy="140" r="17" fill="#35c46a" /><circle cx="172" cy="140" r="17" fill="#f0525a" />
          <text x="128" y="146" textAnchor="middle" fontSize="16">📞</text>
          <path d="M28 45h50v30H50l-12 10z" fill="#ffb347" /><path d="M224 90h52v32h-36l-12 10z" fill="#ff7b93" />
        </>
      )}
      {kind === "fix" && (
        <>
          <g transform="rotate(-6 150 95)">
            <rect x="65" y="35" width="170" height="120" rx="10" fill="#fffaf0" />
            <text x="150" y="85" textAnchor="middle" fontSize="23" fontWeight="bold" fill="#2c2a4a">I am agree</text>
            <text x="150" y="115" textAnchor="middle" fontSize="23" fontWeight="bold" fill="#2c2a4a">with you.</text>
          </g>
          <circle cx="232" cy="135" r="20" fill="#f0525a" />
          <path d="M223 126l18 18M241 126l-18 18" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
