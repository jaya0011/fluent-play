import { Cab, Person, Road } from "./parts";

export type SceneName = "home" | "cab" | "cafe";

type Props = { name: SceneName; goalsMet: string[]; done: boolean; square?: boolean };

export function Scene({ name, goalsMet, done, square }: Props) {
  return (
    <svg
      viewBox="0 0 800 450"
      role="img"
      aria-label={`${name} scene`}
      preserveAspectRatio="xMidYMid slice"
      className={`block w-full ${square ? "aspect-video" : "rounded-2xl"}`}
    >
      {name === "home" && <Home done={done} />}
      {name === "cab" && <Ride done={done} />}
      {name === "cafe" && <Cafe goalsMet={goalsMet} />}
    </svg>
  );
}

function Home({ done }: { done: boolean }) {
  return (
    <>
      <rect width="800" height="450" fill="#f3e3cc" />
      {/* window onto the street; the cab arrives when the booking is done */}
      <svg x="430" y="60" width="300" height="220" viewBox="0 0 300 220">
        <rect width="300" height="220" fill="#bfe3f5" />
        <rect y="160" width="300" height="60" fill="#555a63" />
        {done && (
          <g className="anim-arrive">
            <g transform="translate(40 80)">
              <Cab />
            </g>
          </g>
        )}
      </svg>
      <path d="M430 60h300v220h-300zM580 60v220" fill="none" stroke="#8a5a3b" strokeWidth="10" />
      <rect y="360" width="800" height="90" fill="#a86b42" />
      {/* clock, picture, lamp and plant */}
      <circle cx="350" cy="90" r="34" fill="#fff" stroke="#8a5a3b" strokeWidth="6" />
      <path d="M350 70v20l14 10" fill="none" stroke="#3b2418" strokeWidth="5" strokeLinecap="round" />
      <rect x="70" y="70" width="120" height="85" rx="6" fill="#bfe3f5" stroke="#8a5a3b" strokeWidth="6" />
      <path d="M76 150l34-40 26 26 20-18 28 32z" fill="#4f7a5a" />
      <path d="M70 360V250" stroke="#5b4636" strokeWidth="7" />
      <path d="M40 255l14-45h32l14 45z" fill="#ffd166" />
      <path d="M760 362q-50-30-25-95 22 30 25 60 5-55 35-75 8 70-35 110z" fill="#4f7a5a" />
      <path d="M735 350h50l-8 45h-34z" fill="#c2603f" />
      <ellipse cx="300" cy="412" rx="220" ry="26" fill="#d9825f" />
      <Person x={220} y={230} shirt="#d9822b" />
      <g transform="translate(300 270)">
        <g className={done ? undefined : "anim-ring"}>
          <rect x="-14" y="-30" width="28" height="52" rx="6" fill="#222" />
          <rect x="-10" y="-24" width="20" height="36" fill="#7fd1ae" />
        </g>
      </g>
    </>
  );
}

function Ride({ done }: { done: boolean }) {
  return (
    <g className={done ? "anim-stopped" : undefined}>
      <Road />
      {done && (
        <g className="anim-arrive">
          <path d="M600 190h170v130H600z" fill="#8a5a3b" />
          <path d="M590 190h190l-20-35H610z" fill="#c2603f" />
          <text x="685" y="235" textAnchor="middle" fontSize="28" fill="#fff3d6">CAFÉ</text>
          <path d="M665 260h40v60h-40z" fill="#fff3d6" />
        </g>
      )}
      <g transform="translate(230 260)">
        <g className="anim-bounce">
          <Cab />
        </g>
      </g>
    </g>
  );
}

function Cafe({ goalsMet }: { goalsMet: string[] }) {
  const big = goalsMet.includes("size");
  return (
    <>
      <rect width="800" height="450" fill="#f6d9b0" />
      <path d="M260 40h280v220H260zM400 40v220M260 150h280" fill="#fff3d6" stroke="#8a5a3b" strokeWidth="8" />
      <path d="M30 120h180M590 120h180" stroke="#8a5a3b" strokeWidth="10" />
      <path d="M45 75h34v45H45zM95 85h34v35H95zM145 70h34v50h-34z" fill="#c2603f" />
      <Person x={560} y={200} shirt="#2f5d62" />
      <rect y="320" width="800" height="130" fill="#a86b42" />
      <rect y="320" width="800" height="18" fill="#7c4a2c" />
      {/* the order builds on the counter as the player is understood */}
      {goalsMet.includes("drink") && (
        <g transform={`translate(285 325) scale(${big ? 1.3 : 1})`}>
          <g className="anim-pop">
            <path d="M-35-65h70l-10 65h-50z" fill="#fff" />
            <path d="M-31-43h62v22h-62z" fill="#c2603f" />
            {goalsMet.includes("where") && <rect x="-40" y="-75" width="80" height="12" rx="5" fill="#3b2418" />}
            <path className="anim-steam" d="M-12-82q-12-14 0-28M13-82q-12-14 0-28" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          </g>
        </g>
      )}
    </>
  );
}
