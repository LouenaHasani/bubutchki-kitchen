# Bubutchki's Kitchen

Christmas recipes with kitchen timers, a large step by step cook mode, and Bubutchki the cat in a Santa hat.
It works in any browser and can be installed to the home screen like an app. It keeps working without internet.

- App and install page: `https://louenahasani.github.io/bubutchki-kitchen/#install`
- Stuffed pumpkin: `https://louenahasani.github.io/bubutchki-kitchen/#stuffed-pumpkin`
- Fusilli with crispy mushrooms, chestnuts and sage butter (cast iron pot, about 15 minutes): `https://louenahasani.github.io/bubutchki-kitchen/#mushroom-chestnut-fusilli`
- Crispy dumplings with cabbage and smoked tofu (stainless steel pan): `https://louenahasani.github.io/bubutchki-kitchen/#crispy-dumplings`
- Mushroom bourguignon (large cast iron pot): `https://louenahasani.github.io/bubutchki-kitchen/#mushroom-bourguignon`
- Blistered cherry tomato pasta with lemon ricotta (small cast iron pot in the oven): `https://louenahasani.github.io/bubutchki-kitchen/#cherry-tomato-pasta`

Every recipe page shows its own QR code at the bottom, so new recipes get a code automatically.

A phone's camera opens these codes in the browser, because iPhones never open a web address in an app on the home screen. To open a recipe in the app instead, open the app, tap **Scan a recipe code** on the start page and point the camera at the code. The scanner only reads the Kitchen's own codes and works without internet.

Bubutchki sits on a red cushion and kneads it now and then (not on phones set to reduce motion). Tap him and he jumps and purrs, and he purrs again when a recipe is finished in cook mode. Android phones buzz along with the purr. iPhones don't let websites vibrate, so there you feel one gentle tap under your finger instead, the one iOS gives when you flip a switch (iOS 18 or newer): a see-through label over the cat, the paw button and the last "Done" in cook mode passes your tap to a hidden switch. The paw button in the top corner turns the purring, the buzz and the tap off, and the phone remembers the choice. Timer alarms always ring.

## Adding a recipe

1. Open `recipes.js` and copy a recipe block. Give it a new `id` (lowercase letters and hyphens). The recipe's address is the site address plus `#` and that id. `oven` and `kit` are optional and show under the title; `icon` picks the card picture (`pumpkin`, `pot`, `dumplings`, `stew` or `tomatoes`). A line like `{h: "For the dip"}` in the ingredients starts a new group under that heading, an ingredient without `q` and `u` is listed without an amount, and `makes: [24, "dumplings"]` adds the count to the servings.
2. In `sw.js`, change `VERSION` so phones load the new version.

Everything is plain HTML, CSS and JavaScript with no build step. Saved ticks, servings and timers stay on each phone only.
Fonts: Atkinson Hyperlegible and Fredoka (SIL Open Font License, see `fonts/`). QR codes: qrcode-generator by Kazuhiko Arase (MIT). Reading QR codes: jsQR by Cosmo Wolfe (Apache License 2.0).
