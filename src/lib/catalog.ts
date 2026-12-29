import { missions } from "@/content/missions";
import type { Progress } from "./progress";

export const MISSION_COUNT = missions.length;

export type ArtKind = "reply" | "talk" | "fix";

export type Game = {
  /** A drawn card, the icon on a coloured background, or the path of a picture in public/. */
  art: ArtKind | "icon" | `/${string}`;
  icon: string;
  title: string;
  tagline: string;
  /** Missing while the game is not built yet. */
  href?: string;
};

export type Category = Omit<Game, "href"> & { slug: string; games: Game[] };

type Entry = { title: string; tagline: string; href?: string; art?: Game["art"] };

/** A game takes its picture and icon from its type. */
function category(slug: string, art: Game["art"], icon: string, title: string, tagline: string, entries: Entry[]): Category {
  return { slug, art, icon, title, tagline, games: entries.map((e) => ({ art, icon, ...e })) };
}

/** Add a new game to its type here. Leave out href until it is built. */
export const categories: Category[] = [
  category("real-life", "/art/coffee-shop.webp", "☕", "Real Life Simulator", "Order, ask, explore!", [
    { title: "Order a Coffee", tagline: "Get your drink at the café", href: "/mission/cafe-01" },
    { title: "Find the Office", tagline: "Ask for directions", href: "/mission/street-01" },
    { title: "Buy Some Milk", tagline: "Ask the price at the shop", href: "/mission/shop-01" },
    { title: "Dinner for Two", tagline: "Order at a restaurant", href: "/mission/dinner-01", art: "/art/missions/dinner-01.webp" },
    { title: "Visit the Doctor", tagline: "Explain how you feel", href: "/mission/doctor-01", art: "/art/missions/doctor-01.webp" },
    { title: "Buy a Train Ticket", tagline: "Book your journey", href: "/mission/ticket-01", art: "/art/missions/ticket-01.webp" },
    { title: "Return a Damaged Item", tagline: "Ask for an exchange", href: "/mission/return-01", art: "/art/missions/return-01.webp" },
    { title: "The Wrong Order", tagline: "Fix it politely", href: "/mission/wrong-01", art: "/art/missions/wrong-01.webp" },
    { title: "Report a Lost Bag", tagline: "Get help at the station", href: "/mission/lostbag-01", art: "/art/missions/lostbag-01.webp" },
  ]),
  category("conversations", "/art/chat-scene.webp", "👥", "Talk to Anyone", "Chat with people!", [
    { title: "Cab Ride", tagline: "Chat with your driver", href: "/mission/cab-01" },
    { title: "Running Late", tagline: "Explain it at the office", href: "/mission/office-01" },
    { title: "Job Interview", tagline: "Answer with confidence", href: "/mission/interview-01", art: "/art/missions/interview-01.webp" },
    { title: "Calm an Unhappy Client", tagline: "Keep their trust", href: "/mission/client-01", art: "/art/missions/client-01.webp" },
  ]),
  category("phone-calls", "/art/phone-call.webp", "📞", "Phone Call Panic", "Handle the call!", [
    { title: "Book a Cab", tagline: "Call and arrange your ride", href: "/mission/home-01" },
  ]),
  category("replies", "/art/reply-like-a-pro.webp", "💬", "Reply Like a Pro", "Smart replies!", [
    { title: "Message from a Friend", tagline: "Send a quick reply", href: "/mission/chat-01" },
  ]),
  category("corrections", "/art/fix-my-english.webp", "✅", "Fix My English", "Find & correct!", []),
];

/** The cards for the types. A type opens once it has a game to play. */
export const categoryCards: Game[] = categories.map(({ slug, art, icon, title, tagline, games }) => ({
  art,
  icon,
  title,
  tagline,
  href: games.some((g) => g.href) ? `/games/${slug}` : undefined,
}));

const talk: Game = { art: "/art/chat-scene.webp", icon: "👥", title: "Talk to Anyone", tagline: "Start conversations!", href: "/mission/cab-01" };
const phone: Game = { art: "/art/phone-call.webp", icon: "📞", title: "Phone Call Panic", tagline: "Handle the call!", href: "/mission/home-01" };
const coffee: Game = { art: "/art/coffee-shop.webp", icon: "☕", title: "Real Life Simulator", tagline: "Order a coffee at the café", href: "/mission/cafe-01" };
const reply: Game = { art: "/art/reply-like-a-pro.webp", icon: "💬", title: "Reply Like a Pro", tagline: "Smart replies!", href: "/mission/chat-01" };
const fix: Game = { art: "/art/fix-my-english.webp", icon: "✅", title: "Fix My English", tagline: "Find & correct!" };
const grammar: Game = { art: "/art/grammar-quest.webp", icon: "📝", title: "Grammar Quest", tagline: "Choose the right form!" };
const practice: Game = { art: "/art/english-practice.webp", icon: "📖", title: "English Practice", tagline: "Read, learn, repeat!", href: "/phrases" };
const speedster: Game = { art: "/art/speedster.webp", icon: "🏆", title: "Speedster", tagline: "Answer faster!" };
const learner: Game = { art: "/art/top-learner.webp", icon: "👑", title: "Top Learner", tagline: "Show your skills!", href: "/progress" };
const achievements: Game = { art: "/art/achievements.webp", icon: "🏅", title: "Achievements", tagline: "Track your journey!", href: "/achievements" };

export type Section = { id: string; icon: string; title: string; tagline: string; tint: string; games: Game[] };

/** The panels on the Games page. The first two games of each show under "All Games". */
export const sections: Section[] = [
  { id: "conversation", icon: "💬", title: "Conversation Practice", tagline: "Speak with confidence!", tint: "from-violet-100", games: [talk, phone, coffee, reply] },
  { id: "grammar", icon: "📗", title: "Grammar Games", tagline: "Get grammar right!", tint: "from-emerald-50", games: [fix, grammar] },
  { id: "skills", icon: "🎧", title: "Skill Boosters", tagline: "Level up your language skills!", tint: "from-orange-50", games: [practice, speedster] },
  { id: "challenges", icon: "⭐", title: "Fun Challenges", tagline: "Play & win!", tint: "from-pink-50", games: [learner, achievements] },
];

const [conversation, grammarGames, , challenges] = sections;

/** The filter buttons under the banner. */
export const tabs: (Section & { label: string })[] = [
  { ...conversation, label: "Conversation" },
  { ...grammarGames, label: "Grammar" },
  { id: "listening", label: "Listening", icon: "🎧", title: "Listening", tagline: "Train your ears!", tint: "from-sky-50", games: [phone] },
  { id: "vocabulary", label: "Vocabulary", icon: "⭐", title: "Vocabulary", tagline: "Grow your words!", tint: "from-amber-50", games: [practice] },
  { ...challenges, label: "Challenges", icon: "🏆" },
];

export const games = sections.flatMap((s) => s.games);

export const badges: { icon: string; title: string; how: string; earned: (p: Progress) => boolean }[] = [
  { icon: "⭐", title: "First Step", how: "Finish one mission", earned: (p) => p.completed >= 1 },
  { icon: "💬", title: "Talker", how: "Finish three missions", earned: (p) => p.completed >= 3 },
  { icon: "🚀", title: "Regular", how: "Play three days in a row", earned: (p) => p.streak >= 3 },
  { icon: "👑", title: "Top Learner", how: "Collect nine stars", earned: (p) => p.totalStars >= 9 },
];
