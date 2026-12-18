// Emberfall Duels — make.fun program/v1 entrypoint.
// Node 22, zero dependencies, no network. Writes game/, screenshots/ and
// dossier.json into $MAKEFUN_OUTPUT_DIR (or /output). Two runs are
// byte-identical: fixed file order, no timestamps, no randomness.
import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_SHOT_BYTES = 256 * 1024;
const SHOTS = ["01-title.png", "02-table.png", "03-kindled.png", "04-victory.png"];
const GAME_FILES = ["index.html"];

function findRoot(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const candidates = [here, resolve(here, ".."), process.cwd()];
  for (const c of candidates) {
    if (existsSync(join(c, "game", "index.html")) && existsSync(join(c, "screenshots", SHOTS[0]))) {
      return c;
    }
  }
  throw new Error("entry assets not found next to main.ts");
}

function atomicCopy(src: string, dst: string): void {
  const tmp = dst + ".tmp";
  copyFileSync(src, tmp);
  renameSync(tmp, dst);
}

function pngSize(buf: Buffer): { w: number; h: number } {
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  for (let i = 0; i < 8; i++) if (buf[i] !== sig[i]) throw new Error("not a PNG");
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
}

const DOSSIER = {
  title: "Emberfall Duels",
  tagline: "A card duel of fire and tide — Vesper's hand is face up. Yours is the trap.",
  genre: "turn-based card battler vs AI",
  rules:
    "Both duelists start at 30 life with a 24-card deck and a 5-card hand. " +
    "Each turn energy refills (growing from 3 to 6 as rounds pass) and you draw 1. " +
    "Spend energy to strike, pierce shields, raise shield, heal, drain, burn, draw or surge. " +
    "Playing 3 cards of one suit in a single turn Kindles a bonus 4 damage. " +
    "Burn ticks at the start of the victim's turn; shield absorbs damage before life; " +
    "an empty deck causes escalating fatigue. First to reduce the rival to 0 life wins. " +
    "Vesper's hand is always face up, so every turn is a readable puzzle.",
  features: [
    "Fully playable duel vs an AI with real decisions (lethal detection, heal/shield timing, Kindle chasing, burn valuation) at Easy / Normal / Hard",
    "18 original cards across 4 suits (Ember, Tide, Thorn, Star) with 8 effect types: damage, pierce, shield, heal, draw, surge, drain, burn",
    "Kindle combo system: chain 3 cards of one suit in a turn for bonus damage",
    "Face-up opponent hand turns every turn into open-information tactics",
    "Animated card slams, floating damage numbers, Kindle banner, HP/energy/shield/burn tracking, win & loss screens, match record",
    "WebAudio oscillator sound effects with mute; zero external assets, zero network",
    "Deterministic demo states via ?demo=title|table|action|win|loss for reproducible screenshots",
  ],
  controls:
    "Mouse: click a glowing card to play it, END TURN button to pass. " +
    "Keyboard: 1-7 play a card, Space/Enter ends the turn (or starts/restarts on overlays), " +
    "Left/Right arrows highlight a card, R restarts, M mutes.",
  screenshots: [
    { file: "01-title.png", caption: "Title screen — Emberfall Duels, difficulty select, hero cards fanned." },
    { file: "02-table.png", caption: "Mid-duel table — both hands face up, life/shield/burn/energy visible, Kindle at 2 of 3." },
    { file: "03-kindled.png", caption: "Action moment — Pyre Nova slams down and the Kindle bonus triggers." },
    { file: "04-victory.png", caption: "Victory screen — final life totals, rounds played and match record." },
  ],
};

function main(): void {
  const root = findRoot();
  const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const gameOut = join(out, "game");
  const shotsOut = join(out, "screenshots");
  mkdirSync(gameOut, { recursive: true });
  mkdirSync(shotsOut, { recursive: true });

  for (const f of GAME_FILES) atomicCopy(join(root, "game", f), join(gameOut, f));

  for (const f of SHOTS) {
    const src = join(root, "screenshots", f);
    const buf = readFileSync(src);
    const { w, h } = pngSize(buf);
    if (w !== 1280 || h !== 480) throw new Error(f + " is " + w + "x" + h + ", expected 1280x480");
    if (buf.length > MAX_SHOT_BYTES) throw new Error(f + " exceeds 256 KiB");
    atomicCopy(src, join(shotsOut, f));
  }

  const dossier = JSON.stringify(DOSSIER, null, 2) + "\n";
  const tmp = join(out, "dossier.json.tmp");
  writeFileSync(tmp, dossier);
  renameSync(tmp, join(out, "dossier.json"));

  const total = SHOTS.reduce((n, f) => n + statSync(join(shotsOut, f)).size, 0);
  console.log("Emberfall Duels: wrote game/ (" + GAME_FILES.length + " file), screenshots/ (" +
    SHOTS.length + " PNGs, " + total + " bytes), dossier.json -> " + out);
}

main();
