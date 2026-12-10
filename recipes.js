/* Bubutchki's Kitchen recipes.
   To add a recipe, copy the block between { and }, give it a new id (letters and hyphens),
   and change the text. In steps and notes:
     {i:bulgur}        the scaled amount and name of an ingredient
     {n:2 tbsp}        an amount that scales with the servings
     {x:one|several}   first text at the base servings, second text above it
   A step with m: 25 gets a 25 minute timer.
   Optional: oven and kit are shown under the title when given,
   and icon picks the picture on the recipe card ("pumpkin" or "pot"). */
window.RECIPES = [
  {
    id: "stuffed-pumpkin",
    title: "Stuffed pumpkin with cherry bulgur",
    lede: "Roast pumpkin halves filled with spiced bulgur, dried cherries, walnuts and feta.",
    time: "About 1 hour",
    oven: "Oven 200°C, fan 180°C",
    base: 2, min: 2, max: 8, by: 2,
    ing: [
      {id: "pumpkin", q: 1, u: "", n: "medium pumpkin, about 1.2 kg (green kabocha or Hokkaido)", np: "medium pumpkins, about 1.2 kg each (green kabocha or Hokkaido)", k: "pumpkin"},
      {id: "oil", q: 3, u: "tbsp", n: "olive oil", k: "olive oil"},
      {id: "salt", q: 1, u: "tsp", n: "salt", k: "salt"},
      {id: "bulgur", q: 120, u: "g", n: "coarse bulgur", k: "bulgur"},
      {id: "stock", q: 250, u: "ml", n: "hot vegetable stock", k: "hot stock"},
      {id: "cherries", q: 60, u: "g", n: "dried cherries", k: "dried cherries"},
      {id: "onion", q: 1, u: "", n: "small red onion, finely chopped", np: "small red onions, finely chopped", k: "red onion", kp: "red onions"},
      {id: "garlic", q: 2, u: "", n: "garlic cloves, minced", k: "garlic cloves"},
      {id: "cumin", q: 1, u: "tsp", n: "ground cumin", k: "cumin"},
      {id: "cinnamon", q: 0.25, u: "tsp", n: "ground cinnamon", k: "cinnamon"},
      {id: "chili", q: 0.5, u: "tsp", n: "chili flakes (pul biber if you have it)", k: "chili flakes"},
      {id: "walnuts", q: 40, u: "g", n: "walnuts, roughly chopped", k: "walnuts"},
      {id: "feta", q: 100, u: "g", n: "feta, crumbled", k: "feta"},
      {id: "parsley", q: 15, u: "g", n: "fresh parsley, chopped (a small handful)", k: "parsley"},
      {id: "pom", q: 1, u: "tbsp", n: "pomegranate molasses", k: "pomegranate molasses"},
      {id: "lemon", q: 1, u: "tbsp", n: "lemon juice", k: "lemon juice"},
      {id: "yogurt", q: 150, u: "g", n: "plain yogurt, to serve", k: "yogurt"}
    ],
    steps: [
      {t: "Heat the oven", x: "Heat the oven to 200°C (180°C fan) and line a baking tray with baking paper."},
      {t: "Prep the pumpkin", x: "Cut {x:the pumpkin|each pumpkin} in half through the stem and scoop out the seeds. Rub the insides with {n:1 tbsp} of the olive oil and sprinkle with {i:salt}. Leave the skin on, you can eat it."},
      {t: "Roast cut side down", m: 25, x: "Lay the halves cut side down on the tray and roast. Start the next two steps while it is in the oven."},
      {t: "Soak the bulgur and cherries", m: 15, x: "Put {i:bulgur} and {i:cherries} in a bowl, pour over {i:stock}, cover with a plate and leave until the liquid is soaked up."},
      {t: "Cook the onion and spices", m: 8, x: "Warm the remaining {n:2 tbsp} olive oil in a pan and cook {i:onion} over medium heat until soft. Add {i:garlic}, {i:cumin}, {i:cinnamon} and {i:chili} and stir for 1 more minute."},
      {t: "Flip the pumpkin", m: 10, x: "Turn the halves cut side up and roast until a knife slides easily into the thickest part."},
      {t: "Toast the walnuts", m: 3, x: "Toast {i:walnuts} in a dry pan, shaking often, until they smell nutty."},
      {t: "Mix the filling", x: "Fluff the bulgur with a fork. Stir in the onion mixture, the walnuts, {i:parsley}, {i:pom}, {i:lemon} and half of the feta ({n:50 g}). Taste and add salt if needed."},
      {t: "Fill and bake", m: 10, x: "Pile the filling into the halves, pressing it in and mounding it up. Scatter over the rest of the feta and bake until it is golden at the edges."},
      {t: "Serve", x: "Spoon {i:yogurt} over or beside the halves and eat them straight from the shell, skin and all."}
    ],
    notes: [
      "If your cherries are the sweet kind, the pomegranate molasses and lemon keep the filling from getting too sweet.",
      "No pomegranate molasses: use 1 extra tbsp lemon juice and 1 tsp honey.",
      "Leftover filling makes a good cold salad the next day."
    ]
  },
  {
    id: "mushroom-chestnut-fusilli",
    icon: "pot",
    title: "Fusilli with crispy mushrooms, chestnuts and sage butter",
    lede: "A quick sauce from the small cast iron pot: crisp mushrooms, sage butter, chestnuts and a splash of Marsala, made while the large fusilli cook.",
    time: "About 15 minutes",
    kit: "Small cast iron pot",
    base: 2, min: 1, max: 2, by: 1,
    ing: [
      {id: "pasta", q: 200, u: "g", n: "large fusilli", k: "fusilli"},
      {id: "psalt", q: 1, u: "tbsp", n: "salt for the pasta water", k: "salt"},
      {id: "oil", q: 1, u: "tbsp", n: "olive oil", k: "olive oil"},
      {id: "mushrooms", q: 250, u: "g", n: "oyster mushrooms (or brown mushrooms, sliced)", k: "mushrooms"},
      {id: "salt", q: 0.25, u: "tsp", n: "salt for the mushrooms", k: "salt"},
      {id: "butter", q: 30, u: "g", n: "butter", k: "butter"},
      {id: "sage", q: 8, u: "", n: "fresh sage leaf", np: "fresh sage leaves", k: "sage leaf", kp: "sage leaves"},
      {id: "chestnuts", q: 100, u: "g", n: "cooked chestnuts (the vacuum packed kind)", k: "chestnuts"},
      {id: "garlic", q: 2, u: "", n: "garlic clove, pressed or finely grated", np: "garlic cloves, pressed or finely grated", k: "garlic clove", kp: "garlic cloves"},
      {id: "marsala", q: 60, u: "ml", n: "dry Marsala", k: "Marsala"},
      {id: "cheese", q: 40, u: "g", n: "Parmesan or a vegetarian hard cheese, finely grated, plus more to serve", k: "Parmesan"},
      {id: "lemon", q: 1, u: "tsp", n: "lemon juice", k: "lemon juice"},
      {id: "pepper", q: 0.25, u: "tsp", n: "black pepper, freshly ground", k: "black pepper"}
    ],
    steps: [
      {t: "Kettle on, pot on", x: "Fill the kettle and switch it on. Set the cast iron pot on medium low heat with {i:oil} so it warms up slowly while you get ready. From now on its handles and lid get very hot, so keep oven gloves next to the hob."},
      {t: "Get everything ready", x: "Tear {i:mushrooms} into strips about a finger wide (slice brown mushrooms). Crumble {i:chestnuts} into small pieces with your fingers, pull {i:sage} off their stems, press or grate {i:garlic} and finely grate {i:cheese}."},
      {t: "Start the pasta", m: 11, x: "Pour the boiled water into a large pot, add {i:psalt}, cover and bring it back to the boil. Add {i:pasta}, stir for the first minute so the spirals don't stick, and start the timer. Cook it 1 minute less than the packet says. Do the next steps while it cooks."},
      {t: "Sear the mushrooms", m: 6, x: "Turn the heat under the cast iron pot up to medium high. Drop in one piece of mushroom: when it sizzles straight away, add the rest. Leave them alone for 3 minutes so they can brown, then stir and cook for 3 minutes more. At first they hiss and squeak, then they go quieter and start to crackle. They are ready when they smell roasted and the edges feel crisp when you press them with the spoon. Sprinkle over {i:salt}."},
      {t: "Sage butter and chestnuts", m: 2, x: "Turn the heat down to medium. Add {i:butter} and the sage leaves. The butter foams and sizzles. Stir for about 1 minute, until the sage crackles and the butter smells nutty. Add the chestnuts and the garlic and stir for 1 minute more, just until the garlic smells sweet."},
      {t: "Add the Marsala", m: 1, x: "Pour in {i:marsala}. It hisses and steams. Scrape the bottom with a wooden spoon to lift the browned bits and let it bubble until the sharp smell of alcohol has gone. If the pasta still needs a few minutes, take the pot off the heat. Cast iron keeps everything hot."},
      {t: "Toss it together", x: "When the pasta timer rings, bite a piece: it should be cooked but still a little firm in the middle. Scoop out a mug of the pasta water. Lift the pasta straight into the cast iron pot with tongs or a slotted spoon. A little water coming along with it helps. Over low heat, add the grated cheese and a good splash of the pasta water and toss for about 1 minute, until the sauce turns creamy and coats the pasta. If it feels dry or sticky, add more water, a splash at a time. Finish with {i:lemon} and {i:pepper}, then taste and add salt if it needs it."},
      {t: "Serve from the pot", x: "Put a board on the table, carry the pot over with oven gloves and serve straight from it, with more cheese to grate over. Cast iron holds the heat, so seconds stay warm."}
    ],
    notes: [
      "The pasta sets the pace. Everything else happens while it cooks, so the whole dish takes about as long as the packet time plus 3 minutes.",
      "Oyster mushrooms get the crispest. Brown mushrooms work too but let out more water, so give them 2 or 3 minutes longer.",
      "No Marsala: dry white wine or dry sherry work too. Without alcohol, use the same amount of pasta water and a little more lemon.",
      "Let the pot cool a little before you wash it. Cold water in a very hot cast iron pot can crack the enamel.",
      "Good with a sharp green salad on the side and a glass of an earthy red, such as a Xinomavro."
    ]
  }
];
