# English World

A game for practising everyday English. See [PLAN.md](PLAN.md).

## Run

    npm install
    npm run dev

Open http://localhost:3000.

Without any keys, the game uses a scripted cashier and keeps progress in memory.

## Connect Supabase and the AI

1. In the Supabase SQL editor, run `supabase/schema.sql`.
2. Copy `.env.example` to `.env.local` and add your keys.
3. Restart `npm run dev`.
