# ♞ Knightfall Chess

<p align="center">
  <b>Play the move. Know the story.</b>
  <br><br>
  A modern chess platform combining AI opponents, real-time multiplayer, Stockfish-powered game analysis, and an interactive chess learning academy.
</p>

<p align="center">
  <a href="https://knightfall-chess.ai.studio/">
    <img src="https://img.shields.io/badge/▶_PLAY_KNIGHTFALL-CCFF4D?style=for-the-badge&labelColor=10241B" alt="Play Knightfall">
  </a>
  <a href="https://github.com/Loledproski/knightfall-chess">
    <img src="https://img.shields.io/badge/SOURCE_CODE-GitHub-173026?style=for-the-badge&logo=github" alt="Source Code">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black">
  <img src="https://img.shields.io/badge/Node.js-20%2B-339933?style=flat-square&logo=node.js&logoColor=white">
  <img src="https://img.shields.io/badge/Stockfish-18-B45309?style=flat-square">
  <img src="https://img.shields.io/badge/Firebase-Authentication%20%26%20Firestore-FFCA28?style=flat-square&logo=firebase">
  <img src="https://img.shields.io/badge/WebSocket-Real--Time-2563EB?style=flat-square">
  <img src="https://img.shields.io/badge/Three.js-3D%20Graphics-black?style=flat-square&logo=threedotjs">
  <img src="https://img.shields.io/badge/License-MIT-2E7D32?style=flat-square">
</p>

---

## 📸 Preview

<p align="center">
  <img src="screenshots/home-dashboard.webp" width="100%" alt="Knightfall Chess Home Dashboard">
</p>

---

## ♟️ About Knightfall

Knightfall Chess is a browser-based chess platform designed to bring competitive gameplay, intelligent analysis, and interactive chess education together in one application.

Players can challenge AI opponents, compete with friends through real-time multiplayer, analyze completed games using Stockfish 18, and improve their chess knowledge through a structured learning academy.

Knightfall goes beyond traditional chess gameplay by helping players understand their decisions, identify mistakes, recognize tactical opportunities, and track their improvement.

### Four Dedicated Workspaces

- **Home & History:** Navigate the platform and access saved matches.
- **Play Arena:** Play locally, challenge AI opponents, or compete online.
- **Analysis Studio:** Review games using Stockfish 18 and detailed performance statistics.
- **Chess Academy:** Learn chess through guided lessons, interactive exercises, and assessments.

---

# ✨ Highlights

- ♟ Local Pass-and-Play Chess
- 🤖 10-Level AI Challenge Ladder
- 👑 Five Unlockable Legendary Chess Opponents
- 🌐 Real-Time Online Multiplayer
- 🔐 Six-Digit Private Friend Rooms
- 🧠 Stockfish 18 WebAssembly Engine
- 📊 Detailed Game Analysis and Player Comparison
- 📖 Recognition of 60+ Classic Chess Openings
- 🎬 Interactive Game Replay
- ⚡ Tactical Event Animations
- 🎓 Interactive Chess Academy
- 📝 Lesson Assessments
- ☁️ Firebase Authentication and Cloud Match History
- 📋 FEN and PGN Export
- 🎨 Six Handcrafted Board Themes
- 🌙 Light and Dark Mode
- 📱 Responsive User Interface

---

# ⚔️ Features

## 1. Chess Gameplay

Knightfall provides multiple ways to experience chess.

### Local Pass-and-Play

- Two-player gameplay on the same device.
- Select your playing side.
- Interactive chessboard.
- Move history and captured-piece tracking.
- Live chess clocks.

### AI Challenge

Challenge progressively stronger AI opponents across ten difficulty levels.

| Level | Opponent | Approximate Strength |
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

The first five opponents provide progressive difficulty, followed by five legendary chess challenges.

*Strength values are configured opponent labels, not official FIDE ratings.*

### Time Controls

| Duration | Format |
|---|---|
| 1 Minute | Bullet |
| 5 Minutes | Blitz |
| 30 Minutes | Rapid |
| 60 Minutes | Classical |

### Chess Rules

- Legal piece movement.
- Check and checkmate detection.
- Stalemate and draw handling.
- Castling.
- En passant.
- Pawn promotion.
- Turn management.
- Move notation.
- Clock management.

---

## 2. Real-Time Online Multiplayer

Knightfall uses a custom Node.js WebSocket server to coordinate multiplayer games.

### Public Matchmaking

- Join the matchmaking queue.
- Automatically find another waiting player.
- Real-time move synchronization.
- Shared game state.
- Multiple time controls.

### Private Rooms

Challenge friends using private six-digit room codes.

1. Create a private room.
2. Generate a unique room code.
3. Share the code with a friend.
4. Join an existing room.
5. Start a private match.

### Multiplayer Interaction

- Real-time move updates.
- Player profile information.
- In-game chat.
- Draw offers and responses.
- Rematch requests.
- Resignation.
- Reconnection and game-state synchronization.

---

## 3. Stockfish 18 Analysis Studio

Knightfall integrates Stockfish 18 through WebAssembly to provide engine-powered chess analysis directly in the browser.

The Analysis Studio helps players understand the quality of their moves and the decisions that shaped a completed game.

### Engine Features

- Stockfish 18 WebAssembly integration.
- Position evaluation.
- Best-move recommendations.
- Move-by-move analysis.
- Centipawn-loss-based evaluation.
- SAN and UCI move notation.
- Interactive board replay.
- Engine-assisted game review.

### Move Classification

Knightfall classifies moves to help players understand the quality of their decisions.

| Classification | Symbol | Description |
|---|---|---|
| Brilliant | !! | Exceptional move |
| Great | ! | Particularly strong move |
| Best | ★ | Strong or engine-preferred move |
| Excellent | — | Very strong move |
| Good | — | Solid move |
| Book | — | Recognized opening theory |
| Inaccuracy | — | Small loss of advantage |
| Mistake | ? | Significant error |
| Miss | ✕ | Missed opportunity |
| Blunder | ?? | Major mistake |

### Interactive Move Filters

Players can use move-quality classifications to identify specific decisions and review important moments in a game.

---

## 4. Opening Recognition & Strategy Insights

The Analysis Studio includes an opening recognition system covering more than 60 classic chess openings and variations.

### Features

- Opening-name recognition.
- Opening-line identification.
- Opening progression tracking.
- Best-line adherence.
- Strategic explanations.
- Opening performance insights.

Players can understand how their opening choices compare with established chess theory.

---

## 5. Player Comparison Dashboard

Knightfall provides a dedicated White-versus-Black performance comparison.

### Performance Statistics

- Separate White and Black accuracy percentages.
- Move-quality distribution.
- Brilliant, Great, Best, Mistake, Miss and Blunder counts.
- Estimated game-performance ratings.

### Game Phase Breakdown

The game is divided into three phases:

| Phase | Ply Range |
|---|---|
| Opening | 1–16 |
| Middlegame | 17–48 |
| Endgame | 49 onwards |

Each player's performance can be examined across these phases.

*Accuracy and game-performance ratings are application-generated estimates, not official Elo or FIDE ratings.*

---

## 6. Interactive Game Replay

Revisit completed games through an interactive replay interface.

- Previous and next move navigation.
- Full game replay.
- Position reconstruction.
- Move notation.
- Engine evaluations.
- Move-quality indicators.
- Tactical event visualization.

Replay makes it easier to understand how a position developed and where a game changed direction.

---

## 7. Tactical Event Animations

Knightfall provides visual feedback for important chess events.

| Event | Visual Feedback |
|---|---|
| Capture | Impact and capture effects |
| Exchange | Material trade visualization |
| Check | King danger and check notification |
| Fork | Multiple-target tactical indicators |
| Castling | Coordinated king and rook movement |
| En Passant | Special diagonal capture effect |

These animations help players recognize important chess events and make tactical moments more engaging.

---

## 8. Knightfall Chess Academy

**Learn chess step by step, from the fundamentals to practical play.**

The Chess Academy is an interactive learning environment designed for beginners.

It combines structured explanations, visual demonstrations, guided board practice, and assessments.

### Learning Curriculum

The Academy contains six progressive modules and 18 interactive lessons.

| Module | Subject |
|---|---|
| 1 | Introduction to Chess |
| 2 | Learning Every Chess Piece |
| 3 | Special Chess Rules |
| 4 | Chess Tactics |
| 5 | Chess Strategy |
| 6 | Practical Chess Training |

### Four-Stage Learning System

**Stage 1 – Introduction**

Learn the concept through structured explanations and examples.

**Stage 2 – Demonstration**

Explore chess positions with guided visual demonstrations.

**Stage 3 – Interactive Practice**

Solve exercises directly on an interactive chessboard.

**Stage 4 – Assessment**

Test your understanding through an interactive lesson assessment.

### Lesson Assessments

- Five-mark lesson tests where configured.
- Multiple-choice questions.
- Board-based challenges.
- Automatic answer evaluation.
- Explanations and feedback.
- 80% passing requirement.
- Progressive lesson unlocking.

Some advanced assessment content can use a different maximum mark value.

### Learning Progress

The Academy tracks learning progress through lesson completion, assessment scores, learning streaks, unlocked lessons, and topics requiring revision.

---

## 9. Authentication & Cloud Match History

Knightfall integrates Firebase Authentication and Cloud Firestore.

### Authentication

- Google sign-in.
- User profile information.
- Guest gameplay.
- Account-linked match history.

### Match History

Matches are organized into separate archives:

- AI Opponent Matches.
- Online Multiplayer Matches.

Guest matches can be maintained locally, while authenticated users can use cloud synchronization.

### Game Records

Saved match information can include:

- Opponent details.
- Game result.
- Player color.
- Time control.
- Move count.
- PGN notation.
- Final FEN position.
- Match timestamp.

### FEN & PGN

**FEN – Forsyth–Edwards Notation**

Stores a particular chessboard position.

**PGN – Portable Game Notation**

Stores a complete chess game move sequence.

These formats allow players to preserve, export, and share chess records.

---

## 10. Customization & Visual Experience

Knightfall provides six handcrafted chessboard themes:

- Classic
- Medieval
- Sci-Fi
- Nature
- Luxury
- Fun

Additional customization includes:

- Light and dark mode.
- Responsive interface.
- Board flipping.
- Sound controls.
- Custom player avatars.
- Tactical animations.
- Three.js-powered 3D visual elements.

---

# 📸 Screenshots

The following screenshots showcase the current Knightfall Chess interface.

## Home Dashboard

The central dashboard provides access to all chess workspaces and match archives.

![Knightfall Home Dashboard](screenshots/home-dashboard.webp)

## Play Arena – AI Mode

Choose an AI opponent, configure your game, and challenge progressively stronger rivals.

![Play Arena AI](screenshots/play-arena-ai.webp)

## Online Multiplayer

Find opponents through real-time matchmaking or create private rooms to play with friends.

![Online Multiplayer](screenshots/online-multiplayer.webp)

## Analysis Studio

Explore Stockfish-powered analysis, move classifications, and player comparisons.

![Analysis Studio](screenshots/analysis-studio.webp)

## Chess Academy Dashboard

Access learning modules, recommended lessons, and your learning progress.

![Chess Academy Dashboard](screenshots/chess-academy-dashboard.webp)

## Academy Curriculum

Explore the interactive learning curriculum, lessons, and assessments.

![Academy Curriculum](screenshots/academy-curriculum.webp)

## Match History

Review completed AI and online matches and access saved game records.

![Match History](screenshots/match-history.webp)

## Board Themes

Preview the different visual themes available in Knightfall Chess.

![Knightfall Board Themes](screenshots/themes.gif)

---

# 🏗️ System Architecture

Knightfall follows a client-server architecture with integrated cloud services and browser-based chess engine execution.

```mermaid
flowchart TB
    A["Knightfall Chess"]

    A --> B["Frontend"]
    A --> C["Node.js Server"]
    A --> D["Firebase Services"]
    A --> E["Chess Engine"]

    B --> B1["Home & History"]
    B --> B2["Play Arena"]
    B --> B3["Analysis Studio"]
    B --> B4["Chess Academy"]

    B2 --> E
    B3 --> E

    C --> C1["HTTP Server"]
    C --> C2["WebSocket Server"]
    C2 --> C3["Public Matchmaking"]
    C2 --> C4["Private Rooms"]
    C2 --> C5["Game Synchronization"]

    C --> C6["Academy Assessment API"]

    D --> D1["Firebase Authentication"]
    D --> D2["Cloud Firestore"]

    E --> E1["Stockfish 18"]
    E --> E2["WebAssembly"]
```

### Frontend

HTML5, CSS3 and Vanilla JavaScript handle the interface, gameplay, chess analysis, replay, Academy and user interactions.

### Backend

Node.js provides HTTP delivery, WebSocket communication, matchmaking, private rooms and assessment validation.

### Cloud Services

Firebase Authentication manages Google sign-in, while Cloud Firestore supports synchronized match records.

### Chess Engine

Stockfish 18 executes through WebAssembly for browser-based AI gameplay and analysis.

---

# 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive interface |
| Vanilla JavaScript (ES6+) | Application logic |
| Node.js | Backend runtime |
| Native HTTP Server | Application delivery and API handling |
| WebSockets | Real-time multiplayer |
| Stockfish 18 | Chess engine and analysis |
| WebAssembly | Browser-based engine execution |
| Firebase Authentication | Google authentication |
| Cloud Firestore | Cloud match storage |
| Three.js | 3D graphics |
| AI Studio | Live application deployment |
| Git & GitHub | Version control |

---

# 📂 Project Structure

```text
knightfall-chess/
│
├── engine/
│   └── Stockfish 18 engine assets
│
├── screenshots/
│   ├── academy-curriculum.webp
│   ├── analysis-studio.webp
│   ├── chess-academy-dashboard.webp
│   ├── home-dashboard.webp
│   ├── match-history.webp
│   ├── online-multiplayer.webp
│   ├── play-arena-ai.webp
│   └── themes.gif
│
├── public/
│   └── assets/
│
├── index.html
├── styles.css
├── app.js
├── server.js
├── academy-data.js
├── package.json
├── Dockerfile
├── LICENSE
└── README.md
```

---

# 💻 Run Locally

### Prerequisites

- Node.js 20 or later.
- npm.
- Git.
- Modern web browser.

### 1. Clone the Repository

```bash
git clone https://github.com/Loledproski/knightfall-chess.git
```

### 2. Navigate to the Project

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

### 5. Open in Browser

```text
http://localhost:3000
```

### Available Commands

| Command | Description |
|---|---|
| `npm start` | Start the Node.js server |
| `npm run dev` | Run the development server |
| `npm run build` | Check application JavaScript syntax |
| `npm run lint` | Run configured syntax checks |

---

# 🔌 Application Routes

### HTTP Routes

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Home page |
| GET | `/home` | Home workspace |
| GET | `/play` | Play Arena |
| GET | `/analysis` | Analysis Studio |
| GET | `/academy` | Chess Academy |
| POST | `/api/academy/validate-assessment` | Validate Academy assessments |

### WebSocket

```text
/ws
```

The WebSocket server manages:

- Public matchmaking.
- Private room creation.
- Private room joining.
- Move synchronization.
- Room synchronization.
- Player reconnection.
- Chat messages.
- Draw offers and responses.
- Rematch requests and responses.
- Resignation.

---

# 🔐 Security

Knightfall includes security-related validation and access-control mechanisms.

- Firestore security rules.
- Authentication-based data access.
- Server-side validation for Academy assessments.
- Input validation for multiplayer communication.
- Player profile sanitization.
- Controlled WebSocket connections.
- Restricted application file serving.

Never commit private credentials, service-account keys, or sensitive deployment secrets to a public repository.

---

# 🚀 Future Roadmap

Knightfall will continue evolving with additional competitive, educational and social capabilities.

### Competitive Chess

- Elo-based ranked matchmaking.
- Global player leaderboards.
- Tournament mode.
- Spectator mode.

### Chess Education

- Dedicated tactical puzzle trainer.
- Advanced opening explorer.
- Endgame training.
- Additional interactive lessons.
- Personalized learning recommendations.

### Social Features

- Friends system.
- Expanded player profiles.
- Community competitions.

### Platform Enhancements

- Progressive Web App support.
- Additional piece customization.
- Further mobile optimization.
- Expanded cloud analytics.

---

# 📜 License

This project is licensed under the MIT License.

See [LICENSE](LICENSE) for details.

**Stockfish Notice:** Stockfish and its distributed engine assets have their own licensing requirements. Refer to the bundled engine notices and upstream Stockfish licensing information before redistribution.

---

# 🙏 Acknowledgements

- [Stockfish](https://stockfishchess.org/) – Open-source chess engine.
- [Firebase](https://firebase.google.com/) – Authentication and cloud services.
- [Three.js](https://threejs.org/) – 3D graphics.
- [Node.js](https://nodejs.org/) – Backend runtime.
- [GitHub](https://github.com/) – Source code management.

---

<p align="center">
  <b>♞ Knightfall Chess</b>
  <br>
  <i>Play the move. Know the story.</i>
  <br><br>
  Built with ❤️ by <b>Harsh Mishra</b>
  <br><br>
  <a href="https://knightfall-chess.ai.studio/">Play Knightfall</a>
  ·
  <a href="https://github.com/Loledproski/knightfall-chess">GitHub Repository</a>
  <br><br>
  ⭐ If you enjoy Knightfall Chess, consider starring the repository!
</p>
