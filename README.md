# Emberfall Duels

[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/Arjuna2510/best-card-game-20261218-0000/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/Arjuna2510/best-card-game-20261218-0000/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

**A card duel of fire and tide — Vesper's hand is face up. Yours is the trap.**

An original, fully playable turn-based card battler in a single self-contained
HTML file (no dependencies, no network, no external assets). Duel Vesper, the
Ashen Oracle, whose hand is always face up — so every turn is an
open-information puzzle: read her cards, then strike around them.

## How to play

Open `game/index.html` in desktop Chrome, pick a difficulty, and press **DUEL**.

- **Mouse:** click a glowing card to play it; **END TURN** passes.
- **Keyboard:** `1`–`7` play a card, `Space`/`Enter` ends the turn (or
  starts/restarts on overlays), `←`/`→` highlight a card, `R` restarts,
  `M` mutes the WebAudio sound effects.

## Rules

- Both duelists start at **30 life**, a 24-card deck, and a 5-card hand.
- Each turn your **energy** refills (growing from 3 up to 6 as rounds pass)
  and you draw 1 card (hand limit 7).
- Spend energy on 18 original cards across 4 suits — **Ember ▲, Tide ●,
  Thorn ◆, Star ✦** — with 8 effect types: damage, pierce (ignores shield),
  shield, heal, draw, surge (extra energy), drain, and burn.
- **Kindle:** play 3 cards of one suit in a single turn for a bonus 4 damage.
- **Shield** absorbs damage before life; **burn** ticks at the start of the
  victim's turn; an empty deck causes escalating **fatigue**.
- First to reduce the rival to 0 life wins. Vesper's AI hunts lethal, times
  heals and shields, values early burn, and chases her own Kindle — at
  Easy / Normal / Hard.

## Screenshots (1280×480)

Deterministic renders of the game's own code via `?demo=` states
(`title`, `table`, `action`, `win`, `loss`):

1. `screenshots/01-title.png` — title screen with difficulty select.
2. `screenshots/02-table.png` — mid-duel table, both hands face up,
   life/shield/burn/energy visible, Kindle at 2 of 3.
3. `screenshots/03-kindled.png` — Pyre Nova slams down, Kindle triggers.
4. `screenshots/04-victory.png` — victory screen with final stats.

## Entry layout (make.fun program/v1)

- `main.ts` — Node 22, zero dependencies. Writes `game/`, `screenshots/`
  (validated 1280×480, ≤256 KiB each) and `dossier.json` to
  `$MAKEFUN_OUTPUT_DIR` or `/output`. Two runs are byte-identical.
- `game/index.html` — the whole game, inline CSS/JS only.
- `dossier.json` — title, tagline, rules, features, controls, captions.
- `LICENSE` — MIT (SPDX).

Run it: `MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts`
