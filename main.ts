// One Pound, One Perfect Banana Cake — make.fun entry.
// Writes one complete classic banana cake recipe (1 lb each of flour,
// butter, sugar, eggs and very ripe bananas) to /output/entry.txt.
// Deterministic: the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `ONE-POUND BANANA CAKE

Heat the oven to 350°F (175°C); grease and line a 9×5-inch loaf pan.

Beat 1 lb (454 g) butter with 1 lb (454 g) sugar until pale and fluffy, 4 minutes. Beat in 1 lb (454 g) eggs, about 9 large, one at a time. Mash 1 lb (454 g) very ripe bananas, skins nearly black, and stir in. Sift in 1 lb (454 g) flour with 2 tsp baking powder and 1 tsp salt, folding until just combined.

Pour into the pan and bake 55–65 minutes, until a skewer comes out clean. Cool in the pan 10 minutes, then turn out and cool fully before slicing — a tender, moist crumb with deep banana aroma.

VARIATIONS: Fold in 100 g walnuts and 100 g dark chocolate chips, or scatter a brown-sugar cinnamon crumb on top before baking.

TIPS: Use bananas with black-spotted skins; the riper the fruit, the sweeter and stronger the banana flavour. Stop folding the moment the flour disappears, or the rise turns uneven. Pull it out the moment the skewer is clean; five extra minutes dries the crumb.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
