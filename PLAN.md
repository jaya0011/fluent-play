# English World: Build Plan

A web game where Hindi speakers practise real-life English by playing missions. The player should feel they are getting things done in a town, not studying.

*"English World" is a working title.*

## 1. Goal and audience

**Player:** an adult or older student who knows some English words but freezes when speaking, and builds sentences in Hindi first.

**Promise:** "Handle one real situation in English in 5 minutes."

**Skills covered:** face-to-face talk, work and client communication, shops and restaurants, WhatsApp replies, phone calls, listening, and thinking in English.

## 2. Design rules

1. **Success means being understood.** The coffee arrives even if the grammar is imperfect.
2. **Never interrupt a conversation to correct.** Feedback comes after the mission.
3. **Speak first, type if you must.** Every mission works both ways.
4. **One mission, one situation, under 5 minutes.**
5. **Hindi help fades.** Full hint at level 1, keyword only at level 2, none from level 3.
6. **Mistakes have funny, harmless results.** Say "I want coffee hot no sugar give" and the cashier checks what you meant.

## 3. The game

### World

A small town on a map. Each place unlocks the next.

| Place | Skill | Example missions |
|---|---|---|
| Café | Ordering | Order a coffee; the order is wrong, fix it politely |
| Market | Shops | Ask the price; return a damaged item |
| Phone booth | Calls | Book a doctor's appointment; take a message |
| Chat corner | WhatsApp | Reply to a friend; decline an invite kindly |
| Office | Colleagues | Ask for leave; give a status update |
| Client tower | Clients | Explain a delay; handle an angry client |
| Station | Public places | Ask directions; report a lost bag |

### Core loop

1. **Scene:** an illustration, a one-line goal and a character who speaks first.
2. **Play:** the player replies by voice or text for 4 to 8 turns.
3. **Twist:** something changes ("Sorry, we're out of milk").
4. **Result:** stars, a reward and at most 3 tips.
5. **Replay:** say the improved sentence aloud to earn a bonus star.

### Mini-games for "stop translating"

- **Quick Reply:** a picture or message appears and the player answers before the timer ends. Too little time to translate.
- **Picture Talk:** describe a scene without any Hindi prompt.
- **Echo:** hear a line once, then repeat it with the same rhythm.
- **Tone Switch:** send one message to a friend, then to a boss.

### Progression

- **Stars per mission:** goal achieved, clear enough to understand, polite and natural.
- **Confidence level:** rises with completed missions and unlocks places.
- **Phrase backpack:** useful phrases collected in play, brought back after 1, 3 and 7 days.
- **Daily visitor:** one new short mission a day. A missed day costs nothing.

## 4. MVP scope

**In:** Café and Chat corner, 10 missions, text and voice input, spoken character lines, feedback card, phrase backpack, guest play, sign-in to save progress.

**Out for now:** multiplayer, leaderboards, native apps, live phone-call simulation, payments, avatar customisation.

**The question the MVP answers:** do people replay missions and come back the next day?

## 5. Tech stack

| Need | Choice | Note |
|---|---|---|
| Framework | Next.js (latest stable), App Router, TypeScript | |
| Styling | Tailwind CSS, Motion for animation | Mobile first |
| Database | Supabase (PostgreSQL) | Server uses the secret key |
| Sign-in | Supabase Auth (Google) | Guests first |
| AI conversation | Claude API via `@anthropic-ai/sdk` | Server only |
| Speech to text | Web Speech API | Support varies by browser; always offer typing. Some browsers send audio to their own servers |
| Text to speech | Pre-generated audio for scripted lines, browser voice for the rest | |
| Validation | Zod | |
| Tests | Vitest, Playwright | |
| Hosting | Docker on your own server, or a managed Next.js host | |

## 6. Architecture

```
Browser (scene, mic, chat)
   |  POST /api/turn
Next.js server  -- checks sign-in, rate limit, input length
   |-- loads mission + history from Supabase
   |-- calls Claude
   '-- saves the turn, returns the character's reply + goal progress
```

The server owns the mission state. The browser never sends a system prompt or decides its own score, and the API key stays on the server.

### Folders

```
src/
  app/
    page.tsx                  landing
    map/page.tsx              town map
    mission/[id]/page.tsx     play screen
    result/[attemptId]/page.tsx
    backpack/page.tsx
    api/turn/route.ts
    api/finish/route.ts
  components/                 Scene, ChatBubble, MicButton, FeedbackCard
  content/missions/           one file per mission
  lib/                        ai, speech, scoring, db
supabase/schema.sql
public/art/                   original illustrations and audio
```

### Mission as data

New missions should need no new code.

```ts
export const orderCoffee = {
  id: "cafe-01",
  place: "cafe",
  title: "Order a Coffee",
  level: 1,
  character: { name: "Meera", role: "cashier", mood: "friendly, a bit busy" },
  opening: "Hi! What would you like to order?",
  goals: ["name a drink", "choose a size", "say have here or take away"],
  twist: "The player's first choice of milk is unavailable.",
  phrases: ["Can I get a...?", "To take away, please."],
  hintHindi: "Order dene ke liye 'Can I get...' se shuru karo.",
  maxTurns: 8,
};
```

### Data model

| Table | Main fields |
|---|---|
| User | id, name, level, createdAt |
| Attempt | id, userId, missionId, stars, status, startedAt |
| Turn | id, attemptId, speaker, text, createdAt |
| Phrase | id, userId, text, nextReviewAt, strength |

## 7. AI design

**Two separate jobs:**

| Job | When | Returns |
|---|---|---|
| Actor | Every turn | `reply`, `goalsMet[]`, `understood`, `missionOver` |
| Coach | Once, at the end | stars for clarity and politeness, up to 3 tips (what you said, a more natural way, why in simple words), 2 phrases to save |

**Settings**

- **Model:** `claude-opus-5-6`, at `effort: "low"` for the actor and `"medium"` for the coach.
- **Output:** structured outputs with a JSON schema. Check `stop_reason` and handle refusals and invalid output with a "Sorry, could you say that again?" line.
- **Refusal fallback:** enable server-side fallback (`fallbacks: "default"`, beta `server-side-fallback-2026-07-01`).
- **Data:** this model requires 30-day data retention.

**Actor instructions, in outline:** stay in character; use short, simple English matched to the level; never correct grammar; if the meaning is unclear, ask as a real cashier would; steer back politely if the player goes off topic.

**Scoring:** code awards the goal star from `goalsMet`. The coach judges clarity and politeness. Never penalise accent, and be careful with speech-to-text errors: show the transcript so the player can edit it before sending.

### Running cost

Rough estimate for one 10-turn mission, assuming about 2,000 input and 400 output tokens per turn and ignoring caching and the coach call:

| Model | Price per 1M tokens (input / output) | Per mission |
|---|---|---|
| Claude Opus 5.6 | $4 / $20 | about $0.16 |
| Claude Sonnet 5.6 | $2 / $10 | about $0.08 |
| Claude Haiku 5.5 | $0.10 / $0.50 | about $0.004 |

For a free app this matters. Before launch, test Haiku as the actor against Opus on real player sentences, and keep Opus if the quality gap is noticeable. Set a daily mission limit per player and a monthly spend limit.

## 8. Safety and privacy

- Do not store audio. Store text only, and let players delete their history.
- Ask before using the microphone and say where speech is processed.
- Rate limit by user and IP, and cap message length.
- Decide the minimum age before launch. Serving under-18s in India brings parental consent duties under the DPDP Act, so get this checked.

## 9. Art and audio

Use an original, warm, flat illustration style with your own recurring characters. Make or license all art, sound and music, and keep a record of each licence.

The current café mockup image carries a `speakablejapanese.com` watermark. Do not ship it.

## 10. Build phases

| Phase | Build | Done when |
|---|---|---|
| 0. Paper test | Act out 3 missions over chat with 5 people | They want to try another |
| 1. One mission | Café scene, text chat, actor API | "Order a Coffee" plays start to finish on a phone |
| 2. Feedback | Coach, stars, feedback card | Testers understand every tip |
| 3. Voice | Mic, transcript editing, spoken lines | Works on Android Chrome; typing works everywhere |
| 4. Content | 10 missions, town map, backpack | A new mission is added by writing one file |
| 5. Accounts | Sign-in, saved progress, limits, analytics | Progress survives a change of device |
| 6. Beta | 30 to 50 players | Retention and cost numbers collected |

## 11. Success measures

These are starting targets to revise after the beta.

| Measure | Target |
|---|---|
| First mission completed | 70% of starters |
| Return the next day | 30% |
| Return after 7 days | 15% |
| Missions replayed | 25% |
| Replies given without the hint, by mission 10 | Rising |

## 12. Risks

| Risk | Response |
|---|---|
| Feels like a chatbot, not a game | Goals, twists, visible consequences, a map that changes |
| Speech recognition mishears Indian accents | Editable transcript, typing, test with real users early |
| AI cost outruns income | Daily limit, cheaper actor model, scripted openings |
| Wrong or harsh feedback | Review 50 real transcripts each week during beta |

## 13. First tasks

1. `npx create-next-app@latest english-world --typescript --tailwind --app --src-dir`
2. Write the `cafe-01` mission file.
3. Build the play screen with text input only.
4. Add `/api/turn` with the actor.
5. Put it in front of 5 people before building anything else.
