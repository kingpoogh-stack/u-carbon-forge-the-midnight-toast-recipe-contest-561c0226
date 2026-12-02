import { mkdirSync, writeFileSync } from "node:fs";

// Midnight Honey-Butter Toast — one slice, four pantry ingredients,
// butter-side-down pan-fry twist. Written to /output/entry.txt.
const RECIPE = `Midnight Honey-Butter Toast

One thick slice of white bread. Butter one side well — a tablespoon — and lay it butter-side down in a cold pan. Medium heat, and don't touch it: two minutes later the underside is deep gold and shatteringly crisp. Flip for thirty seconds on the bare side. While it still sizzles, drizzle a teaspoon of honey so it melts into the crumb, dust with a pinch of cinnamon, and finish with a few flakes of sea salt. Sweet, salty, buttery, warm all the way through. Eat it standing in the kitchen, straight off the board — midnight rules.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} characters)`);
