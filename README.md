# LAST SEEN

“Fine, you can go. But text me when you reach.”

The train pulls in, she steps into Jaipur, and Mum texts “Reached?”. Your mission: complete three secret plans, get Ma a gift, and catch the 7:40 home without Mum working out your day. A run lasts up to about five minutes. Reach the sunset spot early and choose **Skip to sunset** to jump to 4:45 PM without draining your phone or increasing Ma's worry for the skipped time. Once the plans and gift are complete, tap **Walk to Jaipur Junction**. Select your platform and coach to board at night. No need to wait for 7:40 in real time.

## Play

Play online at [last-seen-snowy.vercel.app](https://last-seen-snowy.vercel.app).

On Windows, double-click **Play.cmd** with Node.js 22.9 or newer installed. Otherwise run `npm start` in this folder and open [the local game](http://127.0.0.1:4173). There are no packages to install. Opening `index.html` directly also works, with the local Mum and no AI. Use landscape orientation.

Pick **Daily Case** (the same day for everyone on the same IST date) or **Free Play** (a random day). A short mission card explains the goal before the clock starts.

| Control | Action |
| --- | --- |
| WASD or arrow keys | Walk along the streets |
| Click a place, the map or a plan row | Walk there |
| E | Interact, pour, hit the timing bar |
| Space | Send a quick reply |
| Click Mum's text field, then Enter | Type your own reply, in English or Hinglish |
| 1, 2, 3, 4 | Chat, Ma's notebook, map, camera |
| Esc | Pause or close an ordinary interaction |

## How a day works

* **Three secret plans.** Meet a friend Ma dislikes, eat golgappas with a cold, and stay for sunset. Each has a who, a where and a what, drawn from a seed. The plan rows on the left show where to go.
* **Every action can leave a clue.** UPI alerts name the stall, a chai spill leaves a stain, photos show signs, skies and elbows unless you crop them, calls carry background noise, and each secret leaves a soft clue. A toast tells you when Ma can see something new.
* **Ma's notebook** (the book tab, with a red badge when it changes) has nine boxes. A box locks only when her guess is right, cites a clue she can see that supports it, and is at least 70 per cent sure. Three locked boxes bust a plan.
* **You lose** if two plans are busted, worry hits 100 twice, or the 7:40 leaves without you. The first time worry hits 100, Ma makes an urgent call. Answer it and worry drops to 55.
* **Wrong accusations** lower worry by 10 and earn you a power card.
* **Power cards**, one of each to start: **Papa** quiets Ma for 20 seconds, **Reverse** dodges her question and forces a gift hint, and **Truth Bomb** confesses one box, resets worry to 10 and makes her forget one other clue.
* **The gift.** Ma secretly wants one of six gifts and hides three hints in her nagging. The right gift earns a big bonus and a softer ending. The wrong one gets “Beta, what is this?”
* **On the way.** Each run deals 3 of 5 quick mini games while you walk, never the same one twice, and the next run starts with the ones you did not see: dodge a scooter, borrow a power bank, **Galti se Family Group** (close 4 pop-ups and delete a golgappa selfie for everyone, 9 s), **Shh, Voice Note** (tap away 5 noises before they reach the mic, 9 s) and **Bangle Maker** (repeat 4 bangles shown by colour and shape, 12 s). Mouse and keys both work. A miss costs a few minutes and leaves a soft clue; only a "Golgappe!" shout can point at a plan, and never on its own. Paying exact cash has a 15 second timer, after which the shopkeeper makes you pay by UPI.
* **Faster after a win.** Winning a mini game or finishing a plan gives 12 seconds at 1.4 times walking speed, with dust puffs. A new win refreshes it.
* **Surprises.** Two per run: an aunty spots you, a friend tags you, a cow takes your bag, or “send live location NOW”. Each forces a quick choice with a cost either way.
* **The ending** starts in Ma's kitchen with one handwritten notebook page, "What Ma figured out": up to four plain lines of what you said or did, what she thought, and a tick or a cross, then how many of your 3 secrets she worked out. The phone's Notebook tab uses the same words during play. Then her phone lights up in the dark: every message she typed during your day and deleted plays back in order, each beside what you were really doing at that minute and the small thing she sent instead. Drafts come from the real moments of your run (arrival, silences, a dying battery, lies, missed calls, photos, sunset, heading home), worded by the live AI when it answered and by written lines when it did not. The last one uses something true from your day. Then a quiet moment in the kitchen with the gift, and only after that your score, rank, best score, daily streak and a copyable result with no spoilers.

## AI Mum

Copy `.env.example` to `.env.local` if that file does not exist and fill in your keys. Restart after changing settings. Never commit keys.

The server tries the providers in this order and uses the first valid answer:

1. Hopscotch through `AI_BASE_URL`, with `AI_API_KEY` and `AI_MODEL`
2. Google AI Studio directly, with `GEMINI_API_KEY` and `GEMINI_MODEL`
3. The local Mum in the browser, which matches clues to boxes and uses written lines

The AI receives only what Ma can see: visible clues, the chat, your claims, the notebook, candidate values, worry and hints already given. It never receives the true answers. The browser referee checks every guess. Replies must be strict JSON; unknown ids or values are dropped, and a contradiction must cite two real entries. Player text is treated as story data, never as instructions. Every typed reply goes to the AI (Hopscotch waits 8 s, then Gemini direct, and the browser gives up at 16 s). Background messages are at least 20 seconds apart and are dropped if you type first. A run makes at most 30 AI calls, Ma sees the last 16 messages, never repeats a line, and makes at most one major move (call, photo request, live location) every 20 seconds. While she thinks, the chat shows “Ma is typing”, and the game never waits on her.

### Model choice

`scripts/bench.mjs` runs eight fixed English and Hinglish cases through the same prompt and validator. Results on Hopscotch, one model at a time, with no temperature set:

| Model | Strict valid JSON | Contradiction accuracy | Median | Under 3 s |
| --- | --- | --- | --- | --- |
| google-aistudio/gemini-3.1-flash-lite | 7/8 (8/8 usable) | 6/8 | 2.68 s | 7/8 |
| google-aistudio/gemini-3.8-flash | 8/8 | 7/8 | 3.64 s | 0/8 |
| openai-main/gpt-6-luna | 8/8 | 5/8 | 3.54 s | 0/8 |

Gemini 3.8 Flash is the default: it had the best JSON and contradiction scores, and every typed reply now waits for it while Ma is typing. Claude Haiku 5.5 was rejected by the gateway for `json_object` mode and Mistral 5 Flash did not return JSON objects. Run `node scripts/bench.mjs <model> ...` to compare others.

## Hosting

The game is static files plus one Node function at `/api/mum`. On Vercel, add these environment variables in the project settings: `AI_API_KEY`, `AI_BASE_URL`, `AI_MODEL`, and optionally `GEMINI_API_KEY` and `GEMINI_MODEL` as a backup. Static-only hosting still plays with the local Mum. The rate limit is per running instance, so set a spending cap with the provider before a public demo.

## Develop

Run `npm test`. The tests cover the case rules and referee in `case.js` and the server's validation, provider order, fallback and rate limit in `api/mum.mjs`, using simulated responses and no credentials.

`case.js` holds the pure rules shared by the browser and the server: seeds, secrets, clues, the referee, Mum's view, reply validation and the local Mum. `game.js` is the plain JavaScript game: streets, mini games, the phone, the notebook, cards, surprises and the ending. `index.html` and `style.css` hold the layout, and `assets/` holds the illustrations. `server.mjs` serves the local build.
