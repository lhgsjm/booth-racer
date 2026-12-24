# Booth Racer 🏎️🎙️

An esports caster-booth racing mini-game built for the **Cloud9 × JetBrains Hackathon**.

You are the caster. Your booth has wheels. Dodge broadcast cables 🔌 and cameras 🎥,
grab coffee ☕ for bonus points, and survive as the race speeds up!

## Play
Open `index.html` in any browser, or play the GitHub Pages build:
https://lhgsjm.github.io/booth-racer/

- Choose **Rookie**, **Pro** or **Elite**, then press **Start race**.
- Steer with **← / →** or drag on the track. Hold **↑** or the **Boost** button to double speed and base scoring (60 → 120 points per second).
- Start with **3 seconds** of boost. Release to conserve it. Coffee adds **200** points and restores **1 second** of boost (up to 3 seconds). Watch the meter at the bottom of the track.
- One collision ends the broadcast. Survive **45 seconds** to win.
- Toggle synthesized sound effects with **Sound**. After a crash or victory, save a **1200 × 630 PNG** scorecard to share.
- Each difficulty has its own local top five. If browser storage is unavailable, scores last only until reload.

## GRID-inspired match feed

Three 15-second rounds turn match intensity into track pressure: **Opening** (2 kills), **Retake** (5), and **Clutch** (8). Difficulty adds 0, 1 or 2 pressure points. Higher pressure speeds up the track and reduces the gap between spawns.

A two-second track banner shows each round’s kill count and flags speed increases. These are fictional, embedded stats, not live GRID data. The game needs no API key, account, network connection or server when opened locally.

## Built with JetBrains tools
Developed in **IntelliJ IDEA 2026.1** with **Junie** (JetBrains AI agent).
The `.idea/` and `.junie/` folders are kept in this repo as evidence of the
JetBrains workflow used during the hackathon.

## Tech
Pure HTML/CSS/JavaScript + Canvas. No dependencies, no build step.

## License
MIT
