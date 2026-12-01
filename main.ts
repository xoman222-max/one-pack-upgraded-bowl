// One Pack, One Seriously Upgraded Bowl — make.fun entry.
// Writes one upgraded instant-noodle recipe (1-1000 chars)
// to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 1000;

const RECIPE = `BROWN-BUTTER CORN RAMEN (1 pack)
Base: 1 pack chicken instant noodles + sachet, 450 ml water.
Broth: 1 tbsp butter, browned; 1 tbsp white miso; 1 tsp soy sauce; 1 tsp rice vinegar; 1 tsp chilli oil.
Protein: 80 g streaky bacon, diced.
Veg: 1 corn cob, charred kernels; 2 spring onions, sliced; 1 handful spinach.
Egg: 1 egg, 6.5 min, halved. Top: 1 tsp toasted sesame, 1 tsp crispy shallots.
1. Boil egg 6.5 min; cool in cold water, peel.
2. Crisp bacon on medium 3 min; set aside, keep the fat.
3. Brown butter in the fat 1 min; whisk in sachet, miso, soy and water; boil.
4. Add noodles, 2.5 min medium-high; spinach in last 30 sec.
5. Off heat, add vinegar and chilli oil. Serve in a warm bowl; top with the rest.
Variations: (a) Spicy: 1 tsp gochujang in the broth, skip the chilli oil. (b) Veggie: 100 g mushrooms, fried, for the bacon.
Tips: 1. Cook noodles 30 sec under packet time. 2. Acid and chilli oil go in off heat. 3. Warm the bowl and eat at once: noodles turn soggy in 5 min.`;

if (RECIPE.length < 1 || RECIPE.length > MAX_CHARS) {
  throw new Error(
    `recipe is ${RECIPE.length} characters, must be 1-${MAX_CHARS}`,
  );
}
if (!RECIPE.trim()) {
  throw new Error("recipe is only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
