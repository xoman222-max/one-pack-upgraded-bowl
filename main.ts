// One Pack, One Seriously Upgraded Bowl — make.fun entry.
// Writes one upgraded instant-noodle recipe (1-1000 chars)
// to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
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
3. Brown butter in the fat 1 min; whisk in sachet, miso, soy, water; boil.
4. Add noodles, 2.5 min medium-high; spinach in last 30 sec.
5. Off heat, add vinegar and chilli oil. Serve in a warm bowl; top with the rest.
Variations: (a) Spicy: 1 tsp gochujang in the broth, no chilli oil. (b) Veggie: 100 g mushrooms, fried, instead of bacon.
Tips: 1. Cook noodles 30 sec under packet time. 2. Acid and chilli oil go in off heat. 3. Warm the bowl and eat at once: noodles turn soggy in 5 min.`;

// Length gate: the recipe must fit the 1-1000 character window.
// Counts code points (not UTF-16 units) so any non-ASCII stays honest,
// and fails loudly with the actual count instead of silently shipping
// an over-long entry.
function validateRecipe(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `recipe is ${chars} characters, must be 1-${MAX_CHARS}`,
    );
  }
  if (!text.trim()) {
    throw new Error("recipe is only whitespace");
  }
  // Completeness gate: an entry missing any of these loses to any
  // complete recipe, so refuse to ship it.
  const required = [
    "450 ml",
    "80 g",
    "6.5 min",
    "30 sec",
    "Variations:",
    "(a) Spicy:",
    "(b) Veggie:",
    "Tips: 1.",
    "2.",
    "3.",
  ];
  for (const needle of required) {
    if (!text.includes(needle)) {
      throw new Error(`recipe is missing required part: ${needle}`);
    }
  }
}

validateRecipe(RECIPE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");

// Re-read what was written and re-check: the shipped file, not just
// the in-memory string, must be inside the 1-1000 character window.
const shipped = readFileSync(outPath, "utf8");
if (shipped !== RECIPE) {
  throw new Error("written entry.txt does not match the recipe");
}
validateRecipe(shipped);
