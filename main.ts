// Revision after length check: 769/1000 confirmed, kept as written.
// Entry: midnight pantry rescue recipe card, cap 1000 characters.
// Structured card: title, time, ingredients with exact grams,
// numbered method, one pro tip, as the brief asks for clarity.
// Dish chosen for true 3am conditions: kettle and one bowl only,
// every ingredient shelf-stable, nothing fresh required at all.
// Sauce ratio is the memorable core: peanut, soy, vinegar, sugar
// in a 2:2:1:1 balance, loosened with hot noodle water so it
// coats instead of clumping, which is where most versions fail.
// Chilli and sesame are marked optional so the card still works
// with a bare cupboard; ratios stay exact for reproducibility.
// Six dishes were pairwise-judged in candidates.md; tuna melt
// and spam rice lost on missing cheese and a pan to wash.
// Length is guarded in code so an over-cap edit fails loudly.
// Output goes to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text = `3AM PEANUT PANTRY NOODLES (serves 1, 6 minutes, kettle + 1 bowl)
Ingredients: 85g instant noodles (discard seasoning), 30g peanut butter, 15ml soy sauce, 8ml rice vinegar or lemon juice, 6g sugar, 5ml chilli oil (optional), 3g sesame seeds (optional), 60ml hot noodle water.
Method:
1. Noodles in bowl, cover with boiling water, lid on, 3 minutes.
2. Meanwhile whisk peanut butter, soy, vinegar, sugar and chilli oil into a thick paste.
3. Drain noodles, keeping 60ml water. Whisk water into paste a spoon at a time until it pours like double cream.
4. Toss noodles through sauce 30 seconds until glossy; shower sesame seeds.
Pro tip: sauce too thick means add water, never more soy — salt cannot be undone at 3am. Ratio to remember: peanut:soy:vinegar:sugar = 2:2:1:1.`;
const CAP = 1000;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP}`);
