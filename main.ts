import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Santal 33 homage at kitchen scale: a 30 g batch, 20% fragrance
// oils (6 g) in perfumer's alcohol. Sandalwood and ambroxan carry
// the creamy-woody body; cardamom and violet lift the opening;
// iris, leather and papyrus give the dry, papery heart; cedar
// keeps the base upright. Every note gets a gram weight so a
// beginner can repeat the batch exactly.
const text = [
  "Santal 33, kitchen-table version — 30 g batch, 20% oils.",
  "Weigh into a clean glass bottle: sandalwood oil 1.8 g, ambroxan 1.2 g, cedarwood 0.9 g, iris butter 0.6 g, leather accord 0.45 g, papyrus oil 0.45 g, cardamom 0.3 g, violet leaf 0.3 g (6 g oils total).",
  "Add perfumer's alcohol to 30 g, cap, and shake until clear.",
  "Macerate 3–4 weeks in a dark cupboard, shaking gently every few days; the cardamom sparkle settles into the sandalwood and the leather softens.",
  "Rest one week more, filter through a coffee filter if cloudy, then bottle.",
  "Patch test on the inner elbow for 24 hours before wearing; keep away from eyes and broken skin.",
  "Expect creamy sandalwood first, a dry papery-leather heart, and that warm ambroxan trail that lingers on a sweater.",
  "Two sprays on skin, one on fabric; for a lighter daytime version, dilute 10 g of the finished perfume with 10 g more alcohol.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
