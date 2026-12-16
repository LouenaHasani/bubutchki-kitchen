/* Bubutchki's Kitchen recipes.
   To add a recipe, copy the block between { and }, give it a new id (letters and hyphens),
   and change the text. In steps and notes:
     {i:bulgur}        the scaled amount and name of an ingredient
     {n:2 tbsp}        an amount that scales with the servings
     {x:one|several}   first text at the base servings, second text above it
   A step with m: 25 gets a 25 minute timer.
   In ingredient names, {n:...} and {x:...} work too. An ingredient without q and u
   (like "salt and black pepper") is listed without an amount.
   {h: "For the dip"} in the ingredients starts a new group under that heading.
   Optional: oven and kit are shown under the title when given,
   makes: [24, "dumplings"] adds "about 24 dumplings" to the servings,
   and icon picks the picture on the recipe card ("pumpkin", "pot", "dumplings", "stew" or "tomatoes"). */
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
  },
  {
    id: "crispy-dumplings",
    icon: "dumplings",
    title: "Crispy dumplings with cabbage and smoked tofu",
    lede: "Pan-fried dumplings with golden, crunchy bottoms and soft steamed tops, with a soy and vinegar dip and a spicy gochujang dip.",
    time: "About 1 hour 15 minutes",
    kit: "Stainless steel pan",
    makes: [24, "dumplings"],
    base: 2, min: 2, max: 6, by: 2,
    ing: [
      {h: "For the dumplings"},
      {id: "wrappers", q: 24, u: "", n: "round dumpling wrapper (gyoza wrapper, from the freezer at an Asian supermarket), thawed", np: "round dumpling wrappers (gyoza wrappers, from the freezer at an Asian supermarket), thawed", k: "dumpling wrapper", kp: "dumpling wrappers"},
      {id: "cabbage", q: 250, u: "g", n: "Chinese cabbage (Chinakohl){x:, about a quarter of a head|}", k: "Chinese cabbage"},
      {id: "salt", q: 0.5, u: "tsp", n: "salt", k: "salt"},
      {id: "tofu", q: 150, u: "g", n: "smoked tofu (Räuchertofu)", k: "smoked tofu"},
      {id: "carrot", q: 1, u: "", n: "small carrot", np: "small carrots", k: "carrot", kp: "carrots"},
      {id: "onions", q: 3, u: "", n: "spring onion", np: "spring onions", k: "spring onion", kp: "spring onions"},
      {id: "ginger", q: 3, u: "cm", n: "piece of ginger", k: "ginger"},
      {id: "garlic", q: 1, u: "", n: "garlic clove", np: "garlic cloves", k: "garlic clove", kp: "garlic cloves"},
      {id: "soy", q: 1, u: "tbsp", n: "soy sauce", k: "soy sauce"},
      {id: "sesame", q: 1, u: "tsp", n: "toasted sesame oil", k: "sesame oil"},
      {id: "cornflour", q: 1, u: "tsp", n: "cornflour (Speisestärke)", k: "cornflour"},
      {id: "oil", q: 2, u: "tbsp", n: "rapeseed or sunflower oil, for frying", k: "oil"},
      {h: "For the soy and vinegar dip"},
      {id: "dsoy", q: 2, u: "tbsp", n: "soy sauce", k: "soy sauce"},
      {id: "dvinegar", q: 2, u: "tbsp", n: "rice vinegar or black vinegar", k: "vinegar"},
      {id: "chilioil", q: 1, u: "tsp", n: "chili oil", k: "chili oil"},
      {h: "For the spicy gochujang dip"},
      {id: "gochujang", q: 1, u: "tbsp", n: "gochujang (Korean chili paste)", k: "gochujang"},
      {id: "gsoy", q: 1, u: "tbsp", n: "soy sauce", k: "soy sauce"},
      {id: "gvinegar", q: 1, u: "tbsp", n: "rice vinegar", k: "rice vinegar"},
      {id: "honey", q: 1, u: "tsp", n: "honey or sugar", k: "honey"},
      {id: "gsesame", q: 1, u: "tsp", n: "toasted sesame oil", k: "sesame oil"},
      {id: "ggarlic", q: 1, u: "", n: "small garlic clove", np: "small garlic cloves", k: "garlic clove", kp: "garlic cloves"},
      {id: "flakes", q: 0.5, u: "tsp", n: "chili flakes", k: "chili flakes"},
      {id: "seeds", q: 1, u: "tsp", n: "toasted sesame seeds", k: "sesame seeds"}
    ],
    steps: [
      {t: "Salt the cabbage", m: 15, x: "Chop the cabbage very finely, toss it with the salt and leave it."},
      {t: "Make the dips", x: "While the cabbage sits, stir each dip together in its own small bowl, with the garlic for the spicy one grated. Make one dip or both."},
      {t: "Prepare the rest", x: "Crumble the tofu finely. Grate the carrot, ginger and garlic, and slice the spring onions thinly."},
      {t: "Squeeze the cabbage", x: "Wring it out hard in a clean tea towel so the filling doesn't go soggy."},
      {t: "Mix the filling", x: "Mix the cabbage with the tofu, carrot, spring onions, ginger, garlic, soy sauce, sesame oil and cornflour. Taste it, and add a little more soy sauce if it needs it."},
      {t: "Fold", x: "Put a heaped teaspoon of filling on a wrapper and wet the edge with water. Fold it into a half moon and press it firmly shut. Set the dumplings on a floured plate, not touching."},
      {t: "Heat the pan", m: 2, x: "Heat the dry pan over medium-high heat until a drop of water rolls around like a ball. Then add 1 tbsp oil."},
      {t: "Fry", m: 3, x: "Add 12 dumplings, flat side down, and don't move them until the bottoms are golden."},
      {t: "Steam", m: 5, x: "Pour in 80 ml water, put the lid on straight away and turn the heat down to medium."},
      {t: "Crisp again", m: 2, x: "Take the lid off and let the bottoms crisp up. Once they're crisp they let go of the pan by themselves, so wait rather than scrape."},
      {t: "Second batch", x: "{x:Wipe the pan, heat it again with the rest of the oil and cook the other 12 the same way. You can eat the first batch while the second one cooks.|Wipe the pan, heat it again with 1 tbsp oil and cook the next 12 the same way. Keep going until all the dumplings are cooked. You can eat each batch while the next one cooks.}"}
    ],
    notes: [
      "Stainless steel only sticks when the pan is too cold or the dumplings are moved too soon.",
      "For a lacy crust that joins the dumplings together, stir 1 tsp flour into the steaming water.",
      "Uncooked dumplings freeze well. Freeze them on a tray first, then bag them. Cook them from frozen and steam them 2 minutes longer.",
      "The spicy dip gets hotter with more chili flakes. A teaspoon of water loosens it if it's too thick."
    ]
  },
  {
    id: "mushroom-bourguignon",
    icon: "stew",
    title: "Mushroom bourguignon",
    lede: "A rich red wine stew of well-browned mushrooms, carrots and shallots.",
    time: "About 1 hour 15 minutes",
    kit: "Large cast iron pot",
    base: 2, min: 1, max: 4, by: 1,
    ing: [
      {id: "mushrooms", q: 500, u: "g", n: "brown mushrooms, or a mix with oyster mushrooms", k: "mushrooms"},
      {id: "shallots", q: 6, u: "", n: "small shallot", np: "small shallots", k: "shallot", kp: "shallots"},
      {id: "carrots", q: 2, u: "", n: "carrot (about {n:200 g})", np: "carrots (about {n:200 g})", k: "carrot", kp: "carrots"},
      {id: "garlic", q: 2, u: "", n: "garlic clove", np: "garlic cloves", k: "garlic clove", kp: "garlic cloves"},
      {id: "oil", q: 2, u: "tbsp", n: "olive oil", k: "olive oil"},
      {id: "butter", q: 15, u: "g", n: "butter", k: "butter"},
      {id: "paste", q: 1, u: "tbsp", n: "tomato paste", k: "tomato paste"},
      {id: "flour", q: 1, u: "tbsp", n: "flour", k: "flour"},
      {id: "wine", q: 250, u: "ml", n: "dry red wine, such as Pinot Noir", k: "red wine"},
      {id: "stock", q: 250, u: "ml", n: "vegetable stock", k: "vegetable stock"},
      {id: "soy", q: 1, u: "tbsp", n: "soy sauce", k: "soy sauce"},
      {id: "thyme", q: 3, u: "", n: "sprig thyme", np: "sprigs thyme", k: "thyme sprig", kp: "thyme sprigs"},
      {id: "bay", q: 1, u: "", n: "bay leaf", np: "bay leaves", k: "bay leaf", kp: "bay leaves"},
      {id: "season", n: "salt and black pepper", k: "salt and pepper"},
      {id: "parsley", n: "a small handful of parsley", k: "parsley"},
      {id: "serve", n: "crusty bread or mashed potatoes, to serve", k: "bread or mashed potatoes"}
    ],
    steps: [
      {t: "Prepare", x: "Cut the mushrooms so they're all about the same size. Peel and halve the shallots, cut the carrots into thick slices and slice the garlic."},
      {t: "Heat the pot", m: 4, x: "Heat it over medium-high heat with {n:1 tbsp} oil. Cast iron needs the full time to heat up."},
      {t: "Brown the first half", m: 6, x: "Add half the mushrooms in one layer and leave them for 4 minutes, then stir and brown them for 2 more. Tip them onto a plate."},
      {t: "Brown the second half", m: 6, x: "Add the rest of the oil and do the same with the other half. Salt all the mushrooms lightly."},
      {t: "Soften the vegetables", m: 8, x: "Turn the heat to medium. Melt the butter and cook the shallots and carrots until the shallots are golden at the edges. Add the garlic for the last minute."},
      {t: "Tomato paste and flour", m: 2, x: "Stir until the paste turns a shade darker."},
      {t: "Add the wine", m: 3, x: "Pour it in, scrape up the brown bits from the bottom and let it bubble."},
      {t: "Simmer", m: 30, x: "Add the stock, soy sauce, thyme, {x:bay leaf|bay leaves} and the mushrooms with their juices. Set the lid on slightly open and simmer gently until the carrots are tender."},
      {t: "Finish", x: "Take out the thyme stalks and the {x:bay leaf|bay leaves}. Season with salt and pepper and scatter parsley over the top."}
    ],
    notes: [
      "Browning the mushrooms in two batches matters. Crowded mushrooms steam instead of browning, and the browning is where the flavour comes from.",
      "Cook with a light, fruity red you'd happily drink.",
      "It tastes even better the next day. If the pot isn't enamelled, move leftovers into a bowl, because wine shouldn't sit in bare iron."
    ]
  },
  {
    id: "cherry-tomato-pasta",
    icon: "tomatoes",
    title: "Blistered cherry tomato pasta with lemon ricotta",
    lede: "Cherry tomatoes baked in a hot oven until they burst into a sweet sauce, with garlic, chili and lemon ricotta on top.",
    time: "About 45 minutes",
    oven: "Oven 220°C, fan 200°C",
    kit: "Small cast iron pot",
    base: 2, min: 1, max: 4, by: 1,
    ing: [
      {id: "pasta", q: 200, u: "g", n: "spaghetti or rigatoni", k: "pasta"},
      {id: "tomatoes", q: 400, u: "g", n: "cherry tomatoes", k: "cherry tomatoes"},
      {id: "oil", q: 2, u: "tbsp", n: "olive oil", k: "olive oil"},
      {id: "garlic", q: 3, u: "", n: "garlic clove", np: "garlic cloves", k: "garlic clove", kp: "garlic cloves"},
      {id: "chili", n: "a pinch of chili flakes", k: "chili flakes"},
      {id: "season", n: "salt and black pepper", k: "salt and pepper"},
      {id: "ricotta", q: 125, u: "g", n: "ricotta", k: "ricotta"},
      {id: "lemon", n: "zest of {x:half an unwaxed lemon|1 unwaxed lemon}", k: "lemon zest"},
      {id: "cheese", q: 20, u: "g", n: "Parmesan or vegetarian hard cheese, grated", k: "Parmesan"},
      {id: "basil", n: "a handful of basil leaves", k: "basil"}
    ],
    steps: [
      {t: "Heat the oven", x: "Heat the oven to 220°C (200°C fan) with a shelf in the middle."},
      {t: "Fill the pot", x: "Peel the garlic and press each clove flat with the side of a knife. Put the whole tomatoes, the garlic, the oil, the chili, {n:0.5 tsp} salt and some pepper in the {x:small|large} cast iron pot and stir so everything is coated. Push the garlic down between the tomatoes so it doesn't burn."},
      {t: "Bake", m: 30, x: "Put the pot in the oven without the lid and bake until the tomatoes have burst and are browned in spots."},
      {t: "Put the water on", x: "While the tomatoes bake, bring a big pot of water to the boil and salt it well."},
      {t: "Lemon ricotta", x: "Stir the ricotta with the lemon zest, a pinch of salt and some pepper."},
      {t: "Start the pasta", m: 10, x: "When the tomatoes have about 10 minutes left, add the pasta to the water."},
      {t: "Make it saucy", x: "Take the pot out with oven gloves, because the handles are very hot. Squash the tomatoes and garlic with a spoon and stir in {n:4 tbsp} pasta water."},
      {t: "Toss", x: "Keep a cup of pasta water and drain the pasta. Toss it in its pot with the sauce, the Parmesan and a splash of the pasta water, then tear in the basil."},
      {t: "Serve", x: "Top each bowl with spoonfuls of the lemon ricotta."}
    ],
    notes: [
      "If your oven has a grill, switch it on for the last 3 minutes so the tops char.",
      "For more than 2 servings, bake the tomatoes in the large cast iron pot.",
      "In winter, cherry tomatoes on the vine taste best. Add a pinch of sugar if they're sour.",
      "Let the pot cool a little before you wash it. Cold water in a very hot cast iron pot can crack the enamel."
    ]
  }
];
