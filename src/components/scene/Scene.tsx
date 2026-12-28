import { Cab, Road } from "./parts";

export type SceneName = "home" | "cab" | "cafe" | "shop" | "street" | "office" | "chat";

/** Scenes that are a single picture. */
const pictures = {
  shop: "/art/milk-shop.svg",
  street: "/art/london-banner.png",
  office: "/art/phone-call.webp",
  chat: "/art/chat-scene.webp",
};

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
      {name in pictures && (
        <image href={pictures[name as keyof typeof pictures]} width="800" height="450" preserveAspectRatio="xMidYMid slice" />
      )}
    </svg>
  );
}

function Home({ done }: { done: boolean }) {
  return (
    <>
      <image href="/art/phone-call.webp" width="800" height="450" preserveAspectRatio="xMidYMid slice" />
      {/* the cab pulls up once the booking is done */}
      {done && (
        <svg x="530" y="290" width="250" height="140" viewBox="0 0 300 170" className="anim-pop">
          <rect width="300" height="170" rx="20" fill="#bfe3f5" />
          <rect y="125" width="300" height="45" fill="#555a63" />
          <g className="anim-arrive">
            <g transform="translate(25 40)">
              <Cab />
            </g>
          </g>
        </svg>
      )}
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
      <image href="/art/coffee-shop.webp" width="800" height="450" preserveAspectRatio="xMidYMid slice" />
      {/* the order builds on the counter as the player is understood */}
      {goalsMet.includes("drink") && (
        <g transform={`translate(748 372) scale(${big ? 1.05 : 0.8})`}>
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
