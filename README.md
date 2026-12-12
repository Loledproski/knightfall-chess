# ♞ Knightfall Chess

<p align="center">
  <strong>Play the move. Know the story.</strong>
</p>

<p align="center">
  A modern, interactive chess platform combining competitive gameplay, intelligent AI opponents, real-time multiplayer, Stockfish-powered analysis, and a structured chess learning academy.
</p>

<p align="center">
  <a href="https://knightfall-chess.onrender.com">
    <img src="https://img.shields.io/badge/▶_PLAY_KNIGHTFALL-CCFF4D?style=for-the-badge&labelColor=10241B" alt="Play Knightfall">
  </a>
  <a href="https://github.com/Loledproski/knightfall-chess">
    <img src="https://img.shields.io/badge/GITHUB-SOURCE_CODE-181717?style=for-the-badge&logo=github" alt="GitHub Repository">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-Vanilla%20ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black">
  <img src="https://img.shields.io/badge/Node.js-20%2B-339933?style=flat-square&logo=node.js&logoColor=white">
  <img src="https://img.shields.io/badge/Stockfish-18-B45309?style=flat-square">
  <img src="https://img.shields.io/badge/Firebase-Authentication%20%26%20Firestore-FFCA28?style=flat-square&logo=firebase&logoColor=black">
  <img src="https://img.shields.io/badge/WebSocket-Real--Time-2563EB?style=flat-square">
  <img src="https://img.shields.io/badge/Three.js-3D%20Graphics-black?style=flat-square&logo=threedotjs">
  <img src="https://img.shields.io/badge/License-MIT-2E7D32?style=flat-square">
</p>

---

## 📸 Preview

<p align="center">
  <img src="screenshots/landing-page.png" width="100%" alt="Knightfall Chess Landing Page">
</p>

---

## 🎯 About the Project

Knightfall Chess is a browser-based chess platform designed to bring together competitive chess, intelligent opponents, interactive learning, and detailed game analysis in one application.

Instead of simply allowing players to finish a chess game, Knightfall helps them understand how they played, identify mistakes, recognize tactical opportunities, and improve their chess knowledge.

Players can:

- Play against friends locally on the same device.
- Challenge AI opponents across 10 difficulty levels.
- Compete against other players through real-time online matchmaking.
- Create private rooms and invite friends using six-digit codes.
- Analyze completed games using Stockfish 18.
- Compare White and Black performance through detailed statistics.
- Learn chess through interactive lessons and assessments.
- Save and revisit completed matches.

The application is built using HTML5, CSS3, Vanilla JavaScript, Node.js, WebSockets, Firebase, Three.js, and WebAssembly.

---

# ✨ Key Features

## ♟️ 1. Chess Gameplay

Knightfall provides three primary gameplay modes.

**Local Pass-and-Play**
- Two players can play on the same device.
- Board flipping for comfortable gameplay.
- Move history and captured-piece tracking.
- Sound effects and interactive board controls.

**Play Against AI**
- Ten progressively challenging AI opponents.
- Adjustable AI difficulty.
- Choose to play as White or Black.
- Progressive opponent unlocking.
- Varied opening repertoire.

**Online Multiplayer**
- Real-time gameplay through WebSockets.
- Automatic public matchmaking.
- Private friend rooms with six-digit codes.
- Synchronized moves and game state.
- Reconnection and room rejoining support.
- Online chat and quick messages.
- Draw offers and responses.
- Resignation and rematch functionality.

### Chess Rules

The game supports:
- Legal piece movement.
- Check and checkmate detection.
- Stalemate and draw handling.
- Castling.
- En passant.
- Pawn promotion.
- Turn management.
- Game clocks.

### Time Controls

| Mode | Duration |
|---|---:|
| Bullet | 1 minute |
| Blitz | 5 minutes |
| Rapid | 30 minutes |
| Classical | 60 minutes |

---

## 🤖 2. AI Challenge Ladder

Knightfall features a ten-level AI challenge ladder powered by Stockfish 18.

### Available Opponents

| Level | Opponent | Approximate Strength Label |
|---|---|---:|
| 1 | Beginner | 400 |
| 2 | Apprentice | 700 |
| 3 | Intermediate | 1000 |
| 4 | Advanced | 1300 |
| 5 | Master | 1600 |
| 6 | Paul Morphy | 1900 |
| 7 | José Raúl Capablanca | 2200 |
| 8 | Bobby Fischer | 2500 |
| 9 | Garry Kasparov | 2900 |
| 10 | Magnus Carlsen | 3200+ |

### AI Features

- Configurable Stockfish skill levels.
- Different search depths and thinking times.
- Calibrated playing strength.
- Controlled move variation at lower difficulty levels.
- Diverse opening variations.
- Progressive unlocking system.

Defeat the Master opponent to begin unlocking the five legendary chess opponents.

*The displayed strengths are configured difficulty labels, not official FIDE ratings.*

---

## 🌐 3. Real-Time Online Multiplayer

Knightfall uses a custom Node.js WebSocket server to coordinate online chess matches.

### Public Matchmaking
- Join the public matchmaking queue.
- Find another waiting player.
- Pair players based on their selected time controls.
- Synchronize moves between both players.

### Private Friend Rooms
- Generate a unique six-digit room code.
- Share the code with a friend.
- Join an existing room using the code.
- Start a direct multiplayer match.

### Online Interaction
- Live move synchronization.
- Opponent profiles and avatars.
- In-game chat.
- Draw offers and responses.
- Rematch requests.
- Resignation.
- Reconnection and room synchronization.

---

# 🧠 4. Stockfish 18 Analysis Studio

One of Knightfall's major features is its dedicated Analysis Studio.

Completed matches can be reviewed using Stockfish 18 running through WebAssembly in the browser.

The objective is to help players understand not just what happened during a game, but why particular moves were strong or weak.

### Engine Analysis

- Stockfish 18 WebAssembly integration.
- Position evaluation.
- Best-move identification.
- Centipawn-loss-based move assessment.
- Move-by-move analysis.
- Algebraic notation (SAN).
- Universal Chess Interface notation (UCI).
- Engine recommendations.
- Interactive game replay.

### Six Move-Quality Categories

Knightfall provides six primary move-quality categories.

| Classification | Symbol | Meaning |
|---|---|---|
| Brilliant | !! | Exceptional move |
| Great | ! | Strong move |
| Best | ★ | Engine-preferred or strong move |
| Mistake | ? | Incorrect decision |
| Miss | ✕ | Missed opportunity |
| Blunder | ?? | Serious mistake |

### Interactive Move Filters

Players can filter their game history using the six move classifications.

- Brilliant
- Great
- Best
- Mistake
- Miss
- Blunder

The selected filter is synchronized with the player-comparison statistics and move list, allowing players to quickly locate specific types of moves.

### Interactive Replay

- Move-by-move navigation.
- Previous and next move controls.
- Automatic replay playback.
- Board position reconstruction.
- Move notation and evaluation.
- Tactical event visualization.
- Review of historical matches.

---

# 📖 5. Opening Recognition & Strategy Insights

Knightfall includes an opening recognition system covering more than 60 classic chess openings and variations.

The Analysis Studio identifies recognizable opening lines and presents strategic guidance based on the detected opening.

### Features

- Recognition of 60+ chess openings and variations.
- Opening-name identification.
- Opening strategy explanations.
- Best-line adherence tracking.
- Consecutive accurate opening-move tracking.
- Opening performance insights.

Players can understand the strategic purpose behind their opening moves rather than memorizing notation without context.

---

# 📊 6. Player Comparison Dashboard

Knightfall introduces a dedicated White-versus-Black performance comparison system.

The dashboard analyzes both players independently and presents their performance side by side.

### Accuracy Comparison
- White's accuracy percentage.
- Black's accuracy percentage.
- Individual move-quality statistics.

### Move Distribution

The dashboard tracks the number of:

- Brilliant moves.
- Great moves.
- Best moves.
- Mistakes.
- Missed opportunities.
- Blunders.

### Estimated Game Rating

Knightfall calculates an estimated game-performance rating for both players based on their analysis statistics.

### Game Phase Breakdown

Players can compare their performance across three game phases.

| Phase | Ply Range |
|---|---|
| Opening | 1–16 |
| Middlegame | 17–48 |
| Endgame | 49 onwards |

Each player receives separate phase grades based on their move-quality and accuracy statistics.

The phase breakdown is expandable and collapsible.

**Note:** Accuracy and estimated game ratings are application-generated analysis metrics. They are not official FIDE ratings or standardized tournament performance ratings.

---

# ⚡ 7. Tactical Event Animations

Knightfall includes a tactical animation system that makes important chess events easier to recognize visually.

Six major tactical events are detected and animated directly on the chessboard.

### Animation Types

**1. Capture**
- Expanding impact rings.
- Captured-piece visual effects.
- Material gain callouts.

**2. Exchange / Trade**
- Dual shockwave effects.
- Exchange indicators.
- Material trade visualization.

**3. Check**
- Animated attacker-to-king visual beam.
- King danger pulse.
- Check notification.

**4. Fork**
- Branching tactical beams.
- Multiple target indicators.
- Fork notification.

**5. Castling**
- Animated king and rook movement paths.
- Coordinated landing-square effects.
- Castling notification.

**6. En Passant**
- Diagonal capture animation.
- Vacated-square visual effect.
- En passant notification.

### Animation Integration

Tactical effects are supported across:
- Live Play Arena.
- Analysis Studio replay.
- Interactive Chess Academy board.

The animation system reconstructs tactical events from recorded moves, allowing players to revisit important moments during game analysis.

---

# 🎓 8. Knightfall Chess Academy

Knightfall includes an interactive chess-learning platform designed to teach beginners chess from the fundamentals.

Instead of relying entirely on static tutorials, the Academy allows learners to interact directly with a chessboard.

### Learning Curriculum

The Academy is organized into six progressive learning modules containing 18 interactive lessons.

| Module | Topic |
|---|---|
| 1 | Introduction to Chess |
| 2 | Learning Every Chess Piece |
| 3 | Special Chess Rules |
| 4 | Chess Tactics |
| 5 | Chess Strategy |
| 6 | Practical Chess Training |

### Four-Stage Learning System

Every lesson follows a structured learning process.

**Stage 1 — Introduction**
- Learn the concept.
- Understand the chess rule.
- Read explanations and examples.

**Stage 2 — Demonstration**
- Watch chess moves demonstrated on an interactive board.
- Understand piece movement and tactical patterns.
- Replay demonstrations.

**Stage 3 — Guided Practice**
- Solve interactive board exercises.
- Receive immediate feedback.
- Request hints from the chess tutor.
- Practice the concept directly.

**Stage 4 — Assessment**
- Complete an interactive lesson test.
- Answer chess-related questions.
- Receive marks and performance feedback.
- Unlock subsequent lessons after passing.

### Learning Progress Dashboard

The Academy tracks:
- Completed lessons.
- Overall assessment marks.
- Average test scores.
- Learning streak.
- Unlocked lessons.
- Topics requiring revision.
- Recommended next lesson.

Lessons unlock progressively after achieving the required assessment score.

---

# 🔐 9. Authentication & Match History

Knightfall integrates Firebase Authentication and Cloud Firestore to support user accounts and match-history synchronization.

### Google Authentication
- Google sign-in.
- User profile display.
- Profile avatar customization.
- Sign-out functionality.

### Match History

Completed AI and online matches can be stored and reviewed.

Guest users:
- Matches are saved locally.
- History remains available through browser storage.

Authenticated users:
- Match history synchronizes with Firestore.
- Guest matches can be synchronized after signing in.
- Historical matches can be opened in Analysis Studio.

### Match Records

Saved records include:
- Opponent name.
- Match result.
- Player color.
- Time control.
- Move count.
- PGN notation.
- Final FEN position.
- UCI move transcript.
- Match timestamp.

### Security

Firestore security rules enforce:
- Authentication requirements.
- Verified-email requirements.
- User-owned match records.
- Document field validation.
- Restricted record updates.
- Default-deny access for unspecified collections.

---

# 🎨 10. Themes & Personalization

Knightfall provides six handcrafted chessboard themes.

| Theme | Style |
|---|---|
| Classic | Traditional chessboard |
| Medieval | Medieval-inspired design |
| Sci-Fi | Futuristic visual theme |
| Nature | Natural colors |
| Luxury | Premium appearance |
| Fun | Playful visual design |

Additional customization:
- Light mode.
- Dark mode.
- Board flipping.
- Sound effects toggle.
- Custom player avatars.
- Responsive interface.

---

# 📸 Application Screenshots

## Home & Match History

The Knightfall dashboard provides access to dedicated chess workspaces, recent matches, and cloud-synchronized game archives.

![Knightfall Home Dashboard](screenshots/home-dashboard.webp)

## Play Arena

Challenge Stockfish-powered AI opponents, customize your board, select time controls, or play against other players.

![Knightfall Play Arena](screenshots/play-arena-ai.webp)

### Online Multiplayer

Play through public matchmaking or create private six-digit rooms to challenge friends.

![Knightfall Online Multiplayer](screenshots/online-multiplayer.webp)

## Analysis Studio

Review completed games with Stockfish 18, explore opening insights, filter move classifications, and compare player performance.

![Knightfall Analysis Studio](screenshots/analysis-studio.webp)

## Chess Academy

Learn chess through interactive lessons, guided board exercises, assessments, and progress tracking.

![Knightfall Chess Academy](screenshots/chess-academy-dashboard.webp)

### Interactive Learning Curriculum

Explore the progressive curriculum, unlock lessons, practice chess concepts, and complete five-mark assessments.

![Knightfall Academy Curriculum](screenshots/academy-curriculum.webp)

## Cloud Match History

Access separate AI and online match archives, copy FEN snapshots, export PGN game records, and reopen matches in Analysis Studio.

![Knightfall Match History](screenshots/match-history.webp)

---

# 🛠️ Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | HTML5 | Application structure |
| Styling | CSS3 | Responsive interface and animations |
| Application Logic | Vanilla JavaScript (ES6+) | Chess gameplay and application functionality |
| Backend | Node.js | HTTP server and multiplayer coordination |
| Communication | WebSockets | Real-time multiplayer |
| Chess Engine | Stockfish 18 | AI gameplay and game analysis |
| Engine Runtime | WebAssembly | Browser-based Stockfish execution |
| Authentication | Firebase Authentication | Google sign-in |
| Database | Cloud Firestore | Cloud match-history storage |
| 3D Graphics | Three.js | 3D visual elements |
| Fonts | Google Fonts | Typography |
| Hosting | Render | Application deployment |

### Architecture Overview

```text
                    KNIGHTFALL CHESS
                           |
             +-------------+-------------+
             |                           |
        FRONTEND                    BACKEND
             |                           |
     HTML / CSS / JS                Node.js
             |                           |
     +-------+-------+                   |
     |       |       |                   |
   Chess   Stockfish  Three.js       WebSocket
   Logic     18       Graphics        Server
     |       |                           |
     |       |                    +------+------+
     |       |                    |             |
     |       |                Matchmaking   Private Rooms
     |       |                    |             |
     +-------+--------------------+-------------+
             |
       FIREBASE SERVICES
             |
       +-----+------+
       |            |
   Firebase       Firestore
   Authentication  Database
       |            |
       +------------+
             |
       Match History
       Cloud Sync
```

---

# 📂 Project Structure

```text
knightfall-chess/
│
├── engine/
│   ├── stockfish-18-lite-single.js
│   ├── stockfish-18-lite-single.wasm
│   └── NOTICE.md
│
├── screenshots/
│   ├── landing-page.png
│   ├── ai-settings.png
│   ├── online-matchmaking.png
│   ├── gameplay.png
│   ├── analysis.png
│   ├── replay.png
│   └── themes.gif
│
├── public/
│   └── assets/
│       └── aistudio/
│
├── .github/
│   └── ISSUE_TEMPLATE/
│
├── app.js
├── index.html
├── styles.css
├── server.js
├── academy-data.js
├── package.json
├── bun.lock
├── firebase-applet-config.json
├── firestore.rules
├── firestore.rules.test.ts
├── security_spec.md
├── CONTRIBUTING.md
├── SECURITY.md
├── CODE_OF_CONDUCT.md
├── LICENSE
└── README.md
```

---

# 🚀 Run Locally

### Prerequisites

- Node.js 20 or later.
- npm.
- A modern web browser.
- Internet connection for external CDN resources and Firebase services.

### 1. Clone the Repository

```bash
git clone https://github.com/Loledproski/knightfall-chess.git
```

### 2. Enter the Project Directory

```bash
cd knightfall-chess
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Application

```bash
npm start
```

### 5. Open Knightfall

Visit:

```text
http://localhost:3000
```

The Node.js server serves the application and handles WebSocket connections.

### Additional Commands

Check JavaScript syntax:

```bash
npm run build
```

Run the development server:

```bash
npm run dev
```

---

# 🔥 Firebase Configuration

Firebase services are used for Google authentication and cloud match-history synchronization.

To configure your own Firebase project:

1. Create a Firebase project.
2. Register a web application.
3. Enable Google Authentication.
4. Create a Cloud Firestore database.
5. Configure the Firebase web application settings.
6. Update `firebase-applet-config.json` with your Firebase configuration.
7. Publish the repository's `firestore.rules` to your Firestore database.
8. Add your local and deployed application domains to Firebase Authentication's authorized domains.

The configuration file should contain the required project settings, including:

```json
{
  "apiKey": "YOUR_FIREBASE_API_KEY",
  "authDomain": "YOUR_PROJECT.firebaseapp.com",
  "projectId": "YOUR_PROJECT_ID",
  "appId": "YOUR_FIREBASE_APP_ID",
  "firestoreDatabaseId": "YOUR_FIRESTORE_DATABASE_ID",
  "storageBucket": "YOUR_PROJECT.firebasestorage.app",
  "messagingSenderId": "YOUR_MESSAGING_SENDER_ID"
}
```

Firebase cloud synchronization requires a correctly configured project and authenticated, verified users.

---

# 🔌 Application Endpoints

### HTTP

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Application homepage |
| GET | `/play` | Play Arena |
| GET | `/analysis` | Analysis Studio |
| GET | `/academy` | Chess Academy |
| POST | `/api/academy/validate-assessment` | Validate Academy assessment results |

### WebSocket

```text
/ws
```

The WebSocket connection manages:
- Public matchmaking.
- Private room creation and joining.
- Move synchronization.
- Room synchronization.
- Chat messages.
- Draw offers.
- Rematch requests.
- Resignation.
- Player reconnection.

---

# 🔒 Security

Knightfall includes dedicated Firestore security rules and a security specification.

Security-related implementation includes:

- Default-deny Firestore access.
- Verified-user restrictions for cloud match records.
- User-specific database paths.
- Match record validation.
- Restricted modification of completed match records.
- Input validation for Academy assessment requests.
- Sanitization of online player profile information.

For security concerns, please refer to [SECURITY.md](SECURITY.md).

---

# 🗺️ Future Roadmap

Knightfall Chess will continue evolving with additional competitive, educational, and social features.

### Competitive Chess
- Ranked matchmaking.
- Global player leaderboards.
- Tournament system.
- Extended player statistics.

### Chess Learning
- Dedicated tactical puzzle trainer.
- Advanced opening explorer.
- Endgame training scenarios.
- More interactive learning modules.

### Social Features
- Friends and player connections.
- Spectator mode.
- Expanded online interaction.

### Platform Improvements
- Progressive Web App support.
- Expanded mobile experience.
- Additional board and piece customization.
- Further performance optimization.

---

# 📜 License

Knightfall Chess is distributed under the MIT License.

See [LICENSE](LICENSE) for details.

**Stockfish Notice:** The bundled Stockfish.js 18 WebAssembly engine is distributed under GPL-3.0-or-later. Refer to [engine/NOTICE.md](engine/NOTICE.md) and the upstream Stockfish.js project for the applicable licensing information.

---

# 🙏 Acknowledgements

- [Stockfish](https://stockfishchess.org/) — Chess engine.
- [Stockfish.js](https://github.com/nmrugg/stockfish.js) — WebAssembly engine integration.
- [Firebase](https://firebase.google.com/) — Authentication and Firestore.
- [Three.js](https://threejs.org/) — 3D graphics.
- [Node.js](https://nodejs.org/) — Backend runtime.
- [Render](https://render.com/) — Application hosting.

---

<p align="center">
  <strong>♞ Knightfall Chess</strong>
  <br>
  <em>Play the move. Know the story.</em>
  <br><br>
  Built with ❤️ by <strong>Harsh Mishra</strong>
  <br><br>
  ⭐ If you enjoy Knightfall Chess, consider starring the repository!
</p>
