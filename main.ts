import { mkdirSync, writeFileSync } from "node:fs";

// Fluffy High-Protein Donuts — one complete recipe for 1 kg of flour.
// Writes the recipe text to /output/entry.txt.
const recipe = `Fluffy High-Protein Donuts — 1 kg Flour

Mix 1 kg high-protein flour, 11 g instant yeast, 100 g sugar and 15 g salt. Warm 480 ml milk to 40°C, whisk in 2 eggs and 80 g melted butter. Pour into the dry mix and knead 12 minutes until smooth and elastic — it should pass the windowpane test. Cover and proof 60 minutes at 30°C until doubled. Punch down, roll 1.5 cm thick, cut 8 cm rings, rest 30 minutes. Fry in oil at 172°C, 60–75 seconds per side, until deep golden and pillowy inside. Drain on a rack, never on paper.

Toppings: (1) Vanilla glaze — dip the tops in 200 g icing sugar whisked with 3 tbsp milk and 1 tsp vanilla. (2) Cinnamon sugar — 100 g sugar with 2 tsp cinnamon, tossed while warm.

Tips: (1) Keep the oil at 170–175°C — too cool and the donuts soak up grease; too hot and they brown raw inside. (2) Never over-proof: if a dent springs back slowly, fry now, or the rings collapse. (3) Rest the dough 10 minutes after mixing so the strong flour hydrates — it stays soft for days.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
