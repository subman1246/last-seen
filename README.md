# Last Seen | Text Me When You Reach

“Fine, you can go. But text me when you reach.”

First Yes is a browser adventure about a girl's first day alone in Jaipur. Reach Hawa Mahal, send a photograph and catch the 7:40 train home. On the ride back, open Mum's phone.

## Play

On Windows, double-click **Play.cmd** with Node.js 22.9 or newer installed. Otherwise run `npm start` in this folder and open [the local game](http://127.0.0.1:4173). There are no runtime packages to install. For an offline game with written dialogue, open `index.html` directly. Use landscape orientation.

Choose **First Yes**. Wait for the train and Mum's “Reached?” Press **Space** to reply. Follow the trail or click the destination postcard to walk. The diary fills in as things happen. Watch for the countdown and the cost of a miss. The trip continues if time runs out on a challenge. **Esc** pauses both clocks.

| Control | Action |
| --- | --- |
| WASD or arrow keys | Walk along the streets |
| E | Interact, pour or take a photo |
| Space | Send a quick reply |
| 1, 2, 3 | Chat, map, camera |
| Click a destination or the map | Walk there |
| Click Mum's text field, then Enter | Send your own line |
| Esc | Pause or close an ordinary interaction |

The game draws four different travelling encounters from six possibilities. The player can also stop at stalls and visit six optional photo spots. Timing, amounts, matching plates and movement are checked by the game. Charging at the marked shop always works, even when the phone is flat. Silence increases Mum's worry. The 7:40 deadline, battery, shared photos and actual messages shape the ending. Only the daytime chapter is playable. Bazaar at Dusk and Last Train remain locked.

## AI dialogue

Copy `.env.example` to `.env.local` only if that file does not exist. Fill in a Hopscotch key in `AI_API_KEY` and keep the template model and endpoint, or use a direct Google AI Studio key in `GEMINI_API_KEY`. With both configured the server tries the gateway first, then Google on failure. Restart after changing settings. Never commit keys.

The server passes a bounded game summary and the most recent nine in-game messages to the configured service. Use fictional messages. The model writes check-ins and unsent drafts, chooses an illustrated daydream and suggests a photo to collect. Secret keys stay on the server. A run can make up to eight story requests. A valid result updates the pause screen to **Live AI connected**. If neither provider answers, the game uses written scenes. A file opened offline makes no story requests.

For hosting, serve the static files and the Node function at `/api/mum` on the same origin. Set secrets in the hosting dashboard. Static-only hosting plays the offline story. The built-in rate limit is per running server instance. Set a spending cap on the provider before opening a public demo.

## Verify or continue development

Run `npm test` for server validation, provider routing, fallback, response filtering and rate limit tests. These use simulated responses and need no credentials. Open the game in a second run, ignore a text, let a countdown expire and compare the diary and Mum's final rewind.

The game is plain JavaScript in `game.js`. The street graph, encounter selection and countdown live there. The single-frame layout is in `index.html` and `style.css`. The 28 illustrated images in `assets/` include the traveller, walk cycle, portraits, backgrounds, photo scenes and daydreams. `api/mum.mjs` validates the story data and provider responses. `server.mjs` serves the local build.
