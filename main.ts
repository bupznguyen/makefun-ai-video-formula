import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Best AI Video Formula for Animation — Lock Character, Sound & Quality.
// Writes one compact, repeatable formula (<=1000 chars) to entry.txt.
const ENTRY = `TEMPLATE: Pixar-style 3D, 9:16, 1080x1920, 24fps, [MILO], soft warm light, gentle rain, slow smooth motion, seed 4242.
LOCK CHARACTER: Milo, small orange tabby, big green eyes, blue knitted scarf. Carry milo-ref.png + seed 4242 into every scene; reject frames where scarf or eyes change.
LOCK SOUND: Milo's voice = warm soft male whisper (ElevenLabs voice 'Milo', stability 0.6). SFX: soft rain loop -18dB; lantern chime on light-up. Music: gentle piano 60bpm ('Rainy Lullaby', Suno).
LOCK QUALITY: 9:16, 24fps, Pixar-style 3D, soft warm lighting, motion strength 0.3, 5s per scene, Runway Gen-4.
WORKFLOW: still ref -> image-to-video per scene -> check frame 1 vs ref -> stitch.
S1: Milo walks alone through gentle rain, lantern unlit, scarf dripping.
S2: Lantern lights warm gold; rain turns to sparkles around Milo.
S3: Milo shares the light with two friends under one big umbrella.
HANDOFF: Stitch 3 clips in CapCut, rain -18dB under piano, export 1080x1920 H.264.`;

if (ENTRY.length > 1000) {
  throw new Error(`Entry too long: ${ENTRY.length} characters (max 1000)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
