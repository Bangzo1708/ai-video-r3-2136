import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `LOCK-3: 1 sheet, 1 seed, 1 voice, 1 look
TEMPLATE [CHAR]+[ACTION]+[LIGHT], Pixar-style 3D, soft warm light, 9:16. NEG morphing, extra limbs, eye/scarf drift, text.
WORKFLOW 1) Flux character sheet front/side/3 expressions -> MILO_REF.png. 2) Kling img2vid: ref .85, seed 4217 all scenes, 1080x1920, 24fps, 5s each, CFG 7, motion .35, locked camera, 5% push-in. 3) ElevenLabs saved Milo voice: warm meow, pitch+2, stability .65; rain -18dB, piano 72BPM/C, mix -14LUFS CapCut.
CHAR=Milo, small orange tabby, big green eyes, blue knitted scarf (verbatim always).
S1 0-5s CHAR alone, gentle rain, paper lantern unlit; sad meow, rain only.
S2 5-10s CHAR touches lantern: warm gold glow, rain to sparkles; piano in, hopeful meow.
S3 10-15s CHAR shares light with friends under one big umbrella; rain fades, piano resolves.
CARRY same ref+seed+voice+style; last frame=next first-frame ref; reroll on eye/scarf/stripe drift.
VERDICT seed/ref/voice change=recast Milo; lock all 3, scene 3 is scene 1's cat.
`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // File permissions are best-effort; the written entry is what counts.
}
console.log(`wrote ${outFile} (${entry.length} chars)`);
