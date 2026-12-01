// One Pack, One Seriously Upgraded Bowl
// make.fun competition: u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4
// Writes the champion recipe (winner of a 12-candidate internal head-to-head
// tournament judged on the competition rubric) to /output/entry.txt.
// Deterministic: same text on every run, no network, no clock, no env input
// except an optional MAKEFUN_OUTPUT override used only for local testing.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Champion recipe — black-garlic miso butter bowl.
// Chosen for: a genuine one-pack broth with exact amounts, all four taste
// layers (savoury miso, acid vinegar, heat chilli, rich butter + black garlic
// oil), a fresh twist beyond cheese-and-soy, and one-pot beginner steps.
const RECIPE = [
  "BLACK-GARLIC MISO BUTTER BOWL — one pack instant noodles, half the seasoning sachet.",
  "Broth boost: 500 ml water, 1 tbsp white miso, 1 tsp soy sauce, 1 tsp rice vinegar, 1 tsp sesame oil, ½ tsp sugar.",
  "Protein: 1 egg. Veg: 60 g sliced mushrooms, 1 spring onion, sliced.",
  "Toppings: 1 tbsp butter, 1 tsp black garlic oil, pinch chilli flakes.",
  "Cook: 1) Boil water; whisk in miso, soy, vinegar, sesame oil, sugar. 2) Add noodles; cook 2 min, loosening with chopsticks. 3) Stir in mushrooms; cook 1 min. 4) Crack egg in, lid on, lowest heat 2 min for a jammy yolk. 5) Off heat, swirl in butter and black garlic oil until glossy; top with spring onion and chilli.",
  "Variations: swap mushrooms for 60 g shredded rotisserie chicken; swap miso for 1 tbsp peanut butter plus lime juice.",
  "Tips: half the sachet keeps salt in check. The lid makes the egg jammy with no extra pan. Eat at once — noodles drink the broth fast.",
].join("\n");

const OUT = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

// Gate self-check: entry must be UTF-8 text of 1 to 1000 characters.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe is ${RECIPE.length} characters, outside the 1-1000 gate`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} characters to ${OUT}`);
