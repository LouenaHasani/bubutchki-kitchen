# Bubutchki's Kitchen

Christmas recipes with kitchen timers, a large step by step cook mode, and Bubutchki the cat in a Santa hat.
It works in any browser and can be installed to the home screen like an app. It keeps working without internet.

- App and install page: `https://louenahasani.github.io/bubutchki-kitchen/#install`
- Stuffed pumpkin: `https://louenahasani.github.io/bubutchki-kitchen/#stuffed-pumpkin`
- Fusilli with crispy mushrooms, chestnuts and sage butter (cast iron pot, about 15 minutes): `https://louenahasani.github.io/bubutchki-kitchen/#mushroom-chestnut-fusilli`

Every recipe page shows its own QR code at the bottom, so new recipes get a code automatically.

## Adding a recipe

1. Open `recipes.js` and copy a recipe block. Give it a new `id` (lowercase letters and hyphens). The recipe's address is the site address plus `#` and that id. `oven` and `kit` are optional and show under the title; `icon` picks the card picture (`pumpkin` or `pot`).
2. In `sw.js`, change `VERSION` so phones load the new version.

Everything is plain HTML, CSS and JavaScript with no build step. Saved ticks, servings and timers stay on each phone only.
Fonts: Atkinson Hyperlegible and Fredoka (SIL Open Font License, see `fonts/`). QR codes: qrcode-generator by Kazuhiko Arase (MIT).
