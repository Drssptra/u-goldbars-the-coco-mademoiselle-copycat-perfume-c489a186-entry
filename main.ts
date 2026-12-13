import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const title = "Mademoiselle in a Jam Jar";

export const recipe = `Mademoiselle in a Jam Jar — an original inspired-by blend (not Chanel's formula)

Makes 10 ml. Need: dark glass spray bottle, 8 ml perfumer's alcohol (or 95% vodka; fractionated coconut oil if alcohol-free), droppers, coffee filter.

Top: 12 drops sweet orange (Sicilian-style) + 10 drops bergamot FCF
Heart: 8 drops rose absolute (or geranium), 6 drops jasmine, 4 drops lychee fragrance oil
Base: 6 drops patchouli, 4 drops vetiver, 5 drops vanilla oleoresin/extract, 4 drops white musk fragrance oil

Twist: steep a thumb of orange peel + 1 tsp dried rose petals in the alcohol 24h, strain — jammy homemade brightness no straight copy has.

Mix into the strained infused alcohol in order base → heart → top, swirling 10 seconds after each layer and resting 5 minutes between layers so the heavy base anchors first; top up to 10 ml with alcohol if short. Cap, macerate dark/cool 14 days, swirling daily; sharp on day 3, rounded by day 14. Filter through the coffee filter, bottle, rest 48h before first wear.

Wear: 2 sprays on pulse points, don't rub. Citrus sparkle, rosy-lychee heart, warm patchouli-vanilla-musk drydown, 4-6 hours.

Safety: patch-test inside elbow 24h; fragrance ≤20%, bergamot FCF only, no sun on sprayed skin, skip if pregnant/for children, stop if irritated. Not IFRA-certified.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log(recipe);
