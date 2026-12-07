/* Bubutchki's Kitchen recipes.
   To add a recipe, copy the block between { and }, give it a new id (letters and hyphens),
   and change the text. In steps and notes:
     {i:bulgur}        the scaled amount and name of an ingredient
     {n:2 tbsp}        an amount that scales with the servings
     {x:one|several}   first text at the base servings, second text above it
   A step with m: 25 gets a 25 minute timer. */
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
  }
];
