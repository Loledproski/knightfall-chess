# ♞ Knightfall Chess

\<p align="center">
&#x20; \<img src="screenshots/knightfall-logo.png" width="110" alt="Knightfall Chess Logo">
\</p>

\<h3 align="center">Play the move. Know the story.\</h3>

\<p align="center">
&#x20; A complete browser-based chess platform combining intelligent AI opponents, real-time multiplayer, Stockfish-powered analysis, cloud-synchronized match history, and an interactive chess learning academy.
\</p>

\<p align="center">
&#x20; \<a href="[https://knightfall-chess.onrender.com](https://knightfall-chess.onrender.com)">
&#x20;   \<img src="[https://img.shields.io/badge/▶\_PLAY_KNIGHTFALL-CCFF4D?style=for-the-badge&labelColor=10241B](https://img.shields.io/badge/▶_PLAY_KNIGHTFALL-CCFF4D?style=for-the-badge\&labelColor=10241B)" alt="Play Knightfall">
&#x20; \</a>
&#x20; \<a href="[https://github.com/Loledproski/knightfall-chess](https://github.com/Loledproski/knightfall-chess)">
&#x20;   \<img src="[https://img.shields.io/badge/SOURCE_CODE-GitHub-173026?style=for-the-badge&logo=github](https://img.shields.io/badge/SOURCE_CODE-GitHub-173026?style=for-the-badge\&logo=github)" alt="GitHub">
&#x20; \</a>
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square\&logo=javascript\&logoColor=black)">
&#x20; \<img src="[https://img.shields.io/badge/Node.js-20%2B-339933?style=flat-square&logo=node.js&logoColor=white](https://img.shields.io/badge/Node.js-20%2B-339933?style=flat-square\&logo=node.js\&logoColor=white)">
&#x20; \<img src="[https://img.shields.io/badge/Stockfish-18-B45309?style=flat-square](https://img.shields.io/badge/Stockfish-18-B45309?style=flat-square)">
&#x20; \<img src="[https://img.shields.io/badge/Firebase-Authentication%20%26%20Firestore-FFCA28?style=flat-square&logo=firebase](https://img.shields.io/badge/Firebase-Authentication%20%26%20Firestore-FFCA28?style=flat-square\&logo=firebase)">
&#x20; \<img src="[https://img.shields.io/badge/Three.js-3D%20Graphics-black?style=flat-square&logo=threedotjs](https://img.shields.io/badge/Three.js-3D%20Graphics-black?style=flat-square\&logo=threedotjs)">
&#x20; \<img src="[https://img.shields.io/badge/WebSocket-Real--Time-2563EB?style=flat-square](https://img.shields.io/badge/WebSocket-Real--Time-2563EB?style=flat-square)">
&#x20; \<img src="[https://img.shields.io/badge/Hosted_on-Render-173026?style=flat-square&logo=render](https://img.shields.io/badge/Hosted_on-Render-173026?style=flat-square\&logo=render)">
&#x20; \<img src="[https://img.shields.io/badge/License-MIT-2E7D32?style=flat-square](https://img.shields.io/badge/License-MIT-2E7D32?style=flat-square)">
\</p>

---

## ♟️ Overview

**Knightfall Chess** is a modern chess platform designed to bring competitive gameplay, intelligent game analysis, and structured chess education together in one application.

Rather than offering just a traditional chessboard, Knightfall provides four dedicated workspaces:

- **Home & History:** Access your chess activity and synchronized match archives.
- **Play Arena:** Play locally, challenge AI opponents, or compete against other players online.
- **Analysis Studio:** Review games using Stockfish 18, explore move classifications, and understand your decisions.
- **Chess Academy:** Learn chess through interactive lessons, practical board exercises, and assessments.

The platform combines a lightweight Vanilla JavaScript frontend, a custom Node.js server, WebSocket-based multiplayer communication, Firebase cloud services, and a browser-integrated Stockfish engine.

**Play here:** [https://knightfall-chess.onrender.com](https://knightfall-chess.onrender.com)

**Repository:** [https://github.com/Loledproski/knightfall-chess](https://github.com/Loledproski/knightfall-chess)

---

# ✨ Key Features

| Feature                | Description                                             |
| ---------------------- | ------------------------------------------------------- |
| 🤖 AI Chess            | 10 progressive difficulty levels                        |
| 👑 Legendary Rivals    | Five unlockable historical and modern chess opponents   |
| 🌐 Online Multiplayer  | Real-time public matchmaking                            |
| 🔐 Private Rooms       | Six-digit rooms for playing with friends                |
| 🧠 Stockfish 18        | Engine-powered chess analysis                           |
| 📊 Game Review         | Move classifications and player comparison              |
| 🎬 Interactive Replay  | Move-by-move game navigation                            |
| 🎓 Chess Academy       | Six learning modules and 18 interactive lessons         |
| 📝 Assessments         | Five-mark lesson tests with progression                 |
| ☁️ Cloud History       | Firebase authentication and synchronized match archives |
| 📋 Game Export         | Copy FEN and PGN notation                               |
| 🎨 Board Customization | Six handcrafted board themes                            |
| 🌙 Appearance          | Light and dark modes                                    |
| 📱 Responsive Design   | Desktop and mobile-friendly interface                   |
| ♞ 3D Visuals           | Three.js-powered knight presentation                    |

---

# 🏠 1. Home & Match History

The home dashboard acts as the central navigation hub for Knightfall.

It provides quick access to the platform's dedicated workspaces and personal chess activity.

### Features

- Dedicated navigation for all four workspaces.
- Google account sign-in and sign-out.
- Personalized player identity.
- Quick access to AI and online gameplay.
- Match history overview.
- Direct access to previous games.
- Navigation between Play Arena, Analysis Studio, and Chess Academy.
- Light and dark appearance modes.

---

# ⚔️ 2. Play Arena

The Play Arena provides a dedicated environment for playing chess against AI opponents or other players.

Players can configure their game mode, time control, playing side, and board appearance.

## Game Modes

### Local Game

Play chess locally on the same device.

- Choose White or Black.
- Select your preferred time control.
- Play using the interactive 2D chessboard.
- Track captured pieces and moves.
- Enjoy complete chess rule validation.

### Play the AI

Challenge increasingly difficult computer opponents through the Knightfall AI ladder.

- 10 progressive difficulty levels.
- Beginner-friendly AI opponents.
- Advanced Stockfish-powered opponents.
- Five unlockable legendary rivals.
- Configurable playing side.
- Multiple time controls.
- Live move tracking and captured-piece display.

## AI Challenge Ladder

| Level | Opponent             | Approximate Elo |
| ----- | -------------------- | --------------: |
| 01    | Beginner             |             400 |
| 02    | Apprentice           |             700 |
| 03    | Intermediate         |            1000 |
| 04    | Advanced             |            1300 |
| 05    | Master               |            1600 |
| 06    | Paul Morphy          |            1900 |
| 07    | José Raúl Capablanca |            2200 |
| 08    | Bobby Fischer        |            2500 |
| 09    | Garry Kasparov       |            2900 |
| 10    | Magnus Carlsen       |           3200+ |

The first five levels provide a progressive difficulty ladder, while the remaining five introduce legendary chess challenges.

## Time Controls

| Duration   | Format    |
| ---------- | --------- |
| 1 Minute   | Bullet    |
| 5 Minutes  | Blitz     |
| 30 Minutes | Rapid     |
| 60 Minutes | Classical |

## Board Worlds

Customize the appearance of the chessboard using six handcrafted themes.

- Classic
- Medieval
- Sci-Fi
- Nature
- Luxury
- Fun

## Chess Rules & Gameplay

Knightfall supports the essential rules and mechanics of standard chess:

- Legal move validation.
- Castling.
- En passant.
- Pawn promotion.
- Check detection.
- Checkmate detection.
- Stalemate detection.
- Draw handling.
- Live chess clocks.
- Captured-piece tracking.
- Algebraic move notation.

## Tactical Animations

The playing experience includes visual feedback for important chess events.

- Piece captures and exchanges.
- Check alerts.
- Fork-related tactical feedback.
- Castling animations.
- En passant visual effects.
- Pawn promotion celebrations.

---

# 🌐 3. Online Multiplayer

Knightfall includes a real-time multiplayer system built using WebSocket communication and a custom Node.js server.

Players can compete against randomly matched opponents or invite friends through private rooms.

## Public Matchmaking

- Join the public matchmaking queue.
- Automatically pair with another waiting player.
- Synchronize moves between players.
- Maintain shared game state.
- Support multiple time controls.
- Receive live opponent updates.

## Private Friend Rooms

Create private matches using a six-digit room code.

1. Create a private room.
2. Generate a six-digit code.
3. Share the code with a friend.
4. Join the same room.
5. Start your match.

## Multiplayer Features

- Real-time move synchronization.
- Shared game state.
- Player profile information.
- Draw offers and responses.
- Rematch requests.
- In-game chat.
- Resignation handling.
- Player reconnection.
- Game-state synchronization after reconnection.

The multiplayer experience is designed to keep both players synchronized throughout the match.

---

# 🧠 4. Analysis Studio

The Analysis Studio is a dedicated workspace for understanding chess games in depth.

Powered by the Stockfish 18 chess engine, it allows players to inspect positions, evaluate moves, and compare their performance.

## Stockfish 18 Engine

- Browser-integrated Stockfish 18.
- WebAssembly-based engine execution.
- Engine evaluation of chess positions.
- Best-move recommendations.
- Move-by-move analysis.
- SAN and UCI move notation.
- Position inspection on an interactive 2D board.

## Move Classification

Knightfall categorizes moves to help players understand the quality of their decisions.

| Classification | Description                            |
| -------------- | -------------------------------------- |
| Brilliant      | Exceptional tactical or strategic move |
| Great          | Particularly strong move               |
| Best           | Engine-preferred move                  |
| Excellent      | Very strong move                       |
| Good           | Solid move                             |
| Book           | Recognized opening theory              |
| Inaccuracy     | Small loss of advantage                |
| Mistake        | Significant error                      |
| Blunder        | Major loss of advantage                |
| Miss           | Missed opportunity                     |

## Opening & Strategy Recognition

The analysis system recognizes more than 60 classic chess openings and provides opening-related insights.

Players can examine:

- Opening identification.
- Opening line progression.
- Strategic plans.
- Moves played outside the opening repertoire.
- How closely the game followed established theory.

## Game Review & Comparison

Analyze the performance of both players.

- Player-by-player comparison.
- Accuracy statistics.
- Move-quality distribution.
- Brilliant, great, best, mistake, miss, and blunder classifications.
- Opening and strategic insights.
- Move-by-move evaluation.

## Interactive Replay

Revisit completed games through an interactive replay interface.

- Navigate forward and backward through moves.
- Replay the complete game.
- Inspect individual board positions.
- Review move classifications.
- Compare played moves with engine recommendations.
- Follow the complete game history.

---

# 🎓 5. Knightfall Chess Academy

**From zero knowledge to confident chess player.**

Knightfall Chess Academy is an interactive learning environment designed to teach chess progressively.

Instead of relying only on written explanations, the Academy uses visual demonstrations, interactive chessboards, guided exercises, and assessments.

## Learning Curriculum

The Academy consists of six progressive learning modules and 18 interactive lessons.

| Module | Subject                    | Learning Focus                                 |
| ------ | -------------------------- | ---------------------------------------------- |
| 1      | Introduction to Chess      | Chessboard, files, ranks, setup and turn order |
| 2      | Learning Every Chess Piece | Piece movement, captures and restrictions      |
| 3      | Special Chess Rules        | Castling, en passant and pawn promotion        |
| 4      | Chess Tactics              | Forks, pins, skewers and tactical patterns     |
| 5      | Chess Strategy             | Positioning, planning and strategic concepts   |
| 6      | Practical Chess            | Applying knowledge through practical play      |

## Interactive Lesson Structure

Every lesson follows a guided learning process.

**Stage 1 – Concept Introduction**

Understand the chess concept through structured explanations.

**Stage 2 – Visual Demonstration**

Explore chess positions with highlighted squares and guided examples.

**Stage 3 – Interactive Board Exercises**

Practice concepts directly on an interactive chessboard using actual chess moves.

**Stage 4 – Lesson Summary**

Review important concepts before attempting the assessment.

## Five-Mark Knowledge Assessment

Every lesson includes a five-mark assessment designed to test whether the learner has understood the topic.

Assessment features:

- Multiple-choice questions.
- Board-based challenges.
- Automatic answer evaluation.
- Explanations for answers.
- Score calculation.
- Pass/fail feedback.
- 80% passing requirement.
- Progression through lesson prerequisites.

## Learning Progress Dashboard

Track your improvement through:

- Lessons completed.
- Overall assessment score.
- Learning streak.
- Current learning module.
- Unlocked lessons.
- Weak-topic and revision tracking.
- Marks earned.

The Academy encourages structured learning by requiring learners to demonstrate their understanding before progressing.

---

# ☁️ 6. Authentication & Cloud Match History

Knightfall integrates Firebase Authentication and Cloud Firestore to support personalized accounts and synchronized game records.

## Google Authentication

- Sign in using Google.
- Sign out securely.
- Personalized player identity.
- Account-linked match history.
- Guest gameplay without mandatory sign-in.

## Match Archives

Match history is organized into two separate sections.

### AI Opponent Matches

View completed games against Knightfall AI rivals.

### Online Matches

Access previously completed multiplayer games.

## Local & Cloud Persistence

- Guest match history is stored locally.
- Signed-in users can synchronize supported match records with Firestore.
- Match archives are associated with the authenticated account.
- Previously saved games can be reopened for analysis.

## FEN Export

**Forsyth–Edwards Notation**

FEN stores an individual chessboard position in a compact text format.

It includes:

- Piece placement.
- Active player.
- Castling availability.
- En passant target square.
- Halfmove clock.
- Fullmove number.

Use FEN to save or share a particular board position.

## PGN Export

**Portable Game Notation**

PGN stores the complete move sequence of a chess game.

Use PGN to:

- Export completed games.
- Share matches.
- Preserve game records.
- Import games into compatible chess software.
- Review games using external chess engines.

---

# 🎨 7. UI & Visual Experience

Knightfall combines a modern chess-focused interface with responsive layouts and custom visual elements.

### Interface Features

- Dark emerald visual theme.
- Lime accent colors.
- Light and dark appearance modes.
- Responsive navigation.
- Dedicated workspace layouts.
- Interactive chessboard.
- Smooth piece interactions.
- Tactical visual effects.
- Custom Three.js knight hero visual.
- Six board themes.
- Mobile-friendly design.

---

# 📸 Application Screenshots

The following screenshots showcase the major Knightfall workspaces.

## Home & History

The main dashboard provides access to all chess workspaces and match archives.



## Play Arena – AI Mode

Choose an AI opponent, configure the game, and challenge progressively stronger rivals.



## Online Multiplayer

Find public matches or create private six-digit rooms to play with friends.



## Analysis Studio

Explore Stockfish-powered analysis, move classifications, and player comparisons.



## Chess Academy

Access the learning dashboard, recommended lessons, progress statistics, and revision tracking.



## Interactive Learning Curriculum

Explore six learning modules and interactive lessons with board exercises and five-mark assessments.



## Cloud Match History

Review AI and online matches, copy FEN and PGN records, and reopen completed games in Analysis Studio.



---

# 🏗️ 8. System Architecture

Knightfall follows a modular client-server architecture.

```mermaid
flowchart TB
    A["Knightfall Chess Application"]

    A --> B["Frontend"]
    A --> C["Node.js Server"]
    A --> D["Cloud Services"]
    A --> E["Chess Engine"]

    B --> B1["Home & Match History"]
    B --> B2["Play Arena"]
    B --> B3["Analysis Studio"]
    B --> B4["Chess Academy"]

    B2 --> E
    B3 --> E

    C --> C1["HTTP Server"]
    C --> C2["WebSocket Server"]
    C --> C3["Public Matchmaking"]
    C --> C4["Private Rooms"]
    C --> C5["Assessment API"]

    D --> D1["Firebase Authentication"]
    D --> D2["Cloud Firestore"]

    E --> E1["Stockfish 18"]
    E --> E2["WebAssembly"]
```

## Frontend Layer

Built with HTML5, CSS3, and Vanilla JavaScript.

Responsibilities:

- Rendering the chessboard.
- Managing gameplay interactions.
- Handling AI communication.
- Displaying engine analysis.
- Managing interactive replay.
- Rendering Academy lessons.
- Tracking local progress.
- Managing user interface preferences.

## Backend Layer

Built using Node.js and a custom HTTP/WebSocket implementation.

Responsibilities:

- Serving application files.
- Handling application routes.
- Managing WebSocket connections.
- Public matchmaking.
- Private room creation and joining.
- Multiplayer state synchronization.
- Reconnection handling.
- Academy assessment validation.

## Cloud Layer

Firebase provides the cloud infrastructure.

- Firebase Authentication for Google sign-in.
- Cloud Firestore for synchronized match records.
- Account-linked game history.

## Chess Engine Layer

Stockfish 18 is integrated through WebAssembly and browser workers to support chess gameplay and analysis.

---

# 🛠️ 9. Technology Stack

| Technology                | Application                            |
| ------------------------- | -------------------------------------- |
| HTML5                     | Frontend structure                     |
| CSS3                      | Styling and responsive design          |
| Vanilla JavaScript (ES6+) | Application logic                      |
| Node.js                   | Backend runtime                        |
| Native HTTP Server        | HTTP requests and application delivery |
| WebSockets                | Real-time multiplayer                  |
| Stockfish 18              | Chess engine and analysis              |
| WebAssembly               | Browser-based engine execution         |
| Firebase Authentication   | Google authentication                  |
| Cloud Firestore           | Cloud match storage                    |
| Three.js                  | 3D graphics and visual effects         |
| Render                    | Application hosting                    |
| Git & GitHub              | Version control                        |

---

# 📂 10. Project Structure

```text
knightfall-chess/
│
├── engine/
│   └── Stockfish 18 engine assets
│
├── screenshots/
│   ├── home-dashboard.webp
│   ├── play-arena-ai.webp
│   ├── online-multiplayer.webp
│   ├── analysis-studio.webp
│   ├── chess-academy-dashboard.webp
│   ├── academy-curriculum.webp
│   └── match-history.webp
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

Additional static assets and engine resources are maintained in their respective project directories.

---

# 💻 11. Installation & Local Setup

Follow these steps to run Knightfall locally.

## Prerequisites

- Node.js 20 or later.
- npm.
- Git.
- A modern web browser.

## Step 1 – Clone the Repository

```bash
git clone https://github.com/Loledproski/knightfall-chess.git
```

## Step 2 – Navigate to the Project

```bash
cd knightfall-chess
```

## Step 3 – Install Dependencies

```bash
npm install
```

## Step 4 – Start the Application

```bash
npm start
```

## Step 5 – Open in Your Browser

Visit:

```text
http://localhost:3000
```

## Available Commands

| Command         | Description                             |
| --------------- | --------------------------------------- |
| `npm start`     | Start the application server            |
| `npm run dev`   | Run the development server              |
| `npm run build` | Run JavaScript syntax checks            |
| `npm run lint`  | Run configured JavaScript syntax checks |

### Firebase Configuration

Features requiring Google authentication and cloud match synchronization depend on the appropriate Firebase project configuration and Firestore security rules.

Configure your Firebase project before testing these features in a separate local environment.

---

# 🔐 12. Security Considerations

Knightfall uses multiple components that require appropriate security configuration.

- Firebase Authentication for account identity.
- Firestore security rules for cloud data access.
- Server-side validation for Academy assessments.
- Input validation for multiplayer communication.
- Sanitization of player profile information.
- Controlled WebSocket connections.
- Restricted application file serving.

Never commit private credentials, service-account keys, or sensitive deployment secrets to a public repository.

---

# 🚀 13. Future Roadmap

Knightfall will continue evolving with additional competitive, educational, and social features.

### Competitive Chess

- Elo-based rating system.
- Ranked matchmaking.
- Global player leaderboards.
- Tournament mode.
- Spectator mode.

### Chess Education

- Daily chess puzzles.
- Advanced tactical exercises.
- Opening explorer.
- Endgame training.
- Personalized learning recommendations.

### Social Experience

- Friends system.
- Player profiles.
- Expanded social interaction.
- Community competitions.

### Platform Enhancements

- Progressive Web App support.
- Additional piece customization.
- More board themes.
- Further mobile optimizations.
- Expanded cloud analytics.

---

# 📜 14. License

Knightfall Chess is licensed under the MIT License.

See the [LICENSE](LICENSE) file for more information.

---

# 🙏 15. Acknowledgements

Special thanks to the open-source technologies and projects that make Knightfall possible.

- [Stockfish](https://stockfishchess.org/) – Powerful open-source chess engine.
- [Firebase](https://firebase.google.com/) – Authentication and cloud services.
- [Three.js](https://threejs.org/) – 3D graphics library.
- [Node.js](https://nodejs.org/) – JavaScript runtime.
- [Render](https://render.com/) – Application hosting.
- [GitHub](https://github.com/) – Version control and collaboration.

---

\<p align="center">   \<b>♞ Made with passion by Harsh Mishra\</b>   \<br>\<br>   \<a href="[https://knightfall-chess.onrender.com](https://knightfall-chess.onrender.com)">Play Knightfall Chess\</a>   \&nbsp; · \&nbsp;   \<a href="[https://github.com/Loledproski/knightfall-chess](https://github.com/Loledproski/knightfall-chess)">Explore on GitHub\</a>   \<br>\<br>   ⭐ If you enjoyed Knightfall Chess, consider giving the repository a star! \</p>
