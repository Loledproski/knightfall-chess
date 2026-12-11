export const ACADEMY_MODULES = [
  /* ==========================================================================
     MODULE 1: INTRODUCTION TO CHESS
     ========================================================================== */
  {
    id: 'm1',
    number: 1,
    title: 'Module 1: Introduction to Chess',
    kicker: 'Foundations · Zero Prior Knowledge Needed',
    description:
      'Learn the objective of chess, how the 64-square board is organized with files and ranks, how White and Black set up their armies, and how turns work.',
    lessons: [
      {
        id: 'm1-l1',
        moduleNumber: 1,
        lessonNumber: 1,
        title: 'The Chessboard: Files, Ranks & Squares',
        subtitle: 'What is chess, the objective of the game, and navigating the 64 squares.',
        initialFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        highlightSquares: ['e4', 'd4', 'e5', 'd5', 'h1'],
        intro: {
          headline: 'Welcome to Chess — The Royal Strategy Game',
          paragraphs: [
            'Chess is a two-player strategy battle between White and Black on a 64-square board. Your goal is to trap the enemy King in Checkmate so it has no legal escape.',
            'Every square has a two-part coordinate like e4: vertical columns are called Files (a to h) and horizontal rows are called Ranks (1 to 8).'
          ],
          keyConcepts: [
            { label: 'Objective', text: 'Trap the opponent’s King in Checkmate.' },
            { label: 'Files (a–h)', text: '8 vertical columns running from left (a) to right (h).' },
            { label: 'Ranks (1–8)', text: '8 horizontal rows running from bottom (1) to top (8).' },
            { label: 'Light on Right', text: 'The bottom-right corner square (h1) is always a light square.' }
          ]
        },
        demos: [
          {
            title: '1. Vertical Files (e-file) & Horizontal Ranks (Rank 4)',
            fen: '8/4p3/8/8/3PPP2/8/8/4K2k w - - 0 1',
            highlights: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8', 'a4', 'b4', 'c4', 'd4', 'f4', 'g4', 'h4'],
            explanation: 'Square e4 sits right where the vertical e-file meets the horizontal 4th rank.'
          },
          {
            title: '2. The 4 Central Squares (d4, e4, d5, e5)',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            highlights: ['d4', 'e4', 'd5', 'e5'],
            explanation: 'The 4 central squares (d4, e4, d5, e5) are the most important territory on the board.'
          }
        ],
        practice: [
          {
            type: 'click-square',
            prompt: 'Practice 1 of 2: Click square e4 (where file "e" meets rank "4").',
            fen: '8/8/8/8/8/8/8/8 w - - 0 1',
            targetSquares: ['e4'],
            hint: 'Find column "e" along the bottom and follow it up to row "4".',
            successFeedback: 'Spot on! You found e4—one of the four key center squares.',
            errorFeedback: 'Look for column "e" on the bottom edge and move up to row "4".'
          },
          {
            type: 'click-square',
            prompt: 'Practice 2 of 2: Click White’s bottom-right light corner square (h1).',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            targetSquares: ['h1'],
            hint: 'Look at the bottom-right corner where file "h" meets rank "1".',
            successFeedback: 'Correct! h1 is the bottom-right light corner ("Light on Right").',
            errorFeedback: 'Click the bottom-right corner square at file "h" and rank "1".'
          }
        ],
        summary: [
          'The goal of chess is Checkmate—trapping the enemy King with no legal escape.',
          'The board has 64 squares named by File (a–h) + Rank (1–8), such as e4.',
          'The bottom-right square (h1 for White) is always a light square.'
        ],
        assessment: [
          {
            id: 'm1-l1-q1',
            type: 'mcq',
            prompt: 'Q1. What is the ultimate objective of a game of chess?',
            options: [
              'To trap the opponent’s King in Checkmate so it has no legal escape',
              'To capture every single enemy pawn on the board',
              'To reach the opponent’s back rank with your King',
              'To have more pieces left after 20 moves'
            ],
            correctIndex: 0,
            explanation: 'Checkmate immediately wins the game by trapping the opponent’s King.'
          },
          {
            id: 'm1-l1-q2',
            type: 'mcq',
            prompt: 'Q2. How many total squares are on a standard chessboard?',
            options: ['32 squares', '64 squares (8 files × 8 ranks)', '81 squares', '100 squares'],
            correctIndex: 1,
            explanation: 'A chessboard is an 8 × 8 grid totaling 64 alternating light and dark squares.'
          },
          {
            id: 'm1-l1-q3',
            type: 'mcq',
            prompt: 'Q3. In chess coordinates, what do we call the vertical columns labeled "a" through "h"?',
            options: ['Ranks', 'Files', 'Diagonals', 'Lanes'],
            correctIndex: 1,
            explanation: 'Vertical columns are Files (a–h), while horizontal rows are Ranks (1–8).'
          },
          {
            id: 'm1-l1-q4',
            type: 'board-square',
            prompt: 'Q4. [Board Challenge] Click the central square d5 on the chessboard!',
            fen: '8/8/8/8/8/8/8/8 w - - 0 1',
            targetSquares: ['d5'],
            explanation: 'Square d5 is at column "d" and row "5" in the center of the board.'
          },
          {
            id: 'm1-l1-q5',
            type: 'mcq',
            prompt: 'Q5. Which color square must always be in each player’s bottom-right corner?',
            options: ['A dark square', 'A light square ("Light on Right")', 'Either color works', 'A green square'],
            correctIndex: 1,
            explanation: 'Every chessboard is oriented so the bottom-right corner (h1 / a8) is a light square.'
          }
        ]
      },
      {
        id: 'm1-l2',
        moduleNumber: 1,
        lessonNumber: 2,
        title: 'White vs Black, Initial Setup & Turn Order',
        subtitle: 'Initial arrangement of all 32 pieces, who moves first, and how turns work.',
        initialFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        highlightSquares: ['d1', 'e1', 'd8', 'e8'],
        intro: {
          headline: 'Setting Up the Armies & Making the First Move',
          paragraphs: [
            'White always sets up on Ranks 1 and 2, while Black sets up on Ranks 7 and 8. A line of 8 Pawns stands in front to guard the major pieces on the back row.',
            'Always place the Queen on her own color (White Queen on light d1, Black Queen on dark d8). White always makes the very first move of the game!'
          ],
          keyConcepts: [
            { label: 'White Moves First', text: 'White always plays Move 1; then players alternate one move per turn.' },
            { label: 'Back-Rank Order', text: 'Corners to center: Rooks, Knights, Bishops, then Queen & King.' },
            { label: 'Queen on Her Color', text: 'White Queen starts on light d1; Black Queen starts on dark d8.' },
            { label: 'King on e-file', text: 'White King starts on e1 and Black King starts on e8.' }
          ]
        },
        demos: [
          {
            title: '1. Queen on Her Own Color (d1 & d8)',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            highlights: ['d1', 'e1', 'd8', 'e8'],
            explanation: 'The d-file holds both Queens (d1 and d8), and the e-file holds both Kings (e1 and e8).'
          },
          {
            title: '2. White Plays Move 1, Then Black Replies',
            fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
            highlights: ['e2', 'e4', 'e7', 'e5'],
            explanation: 'White moved first with e2–e4, and Black answered on turn 1 with e7–e5.'
          }
        ],
        practice: [
          {
            type: 'click-square',
            prompt: 'Practice 1 of 2: Click the starting square of the White Queen ("Queen on her own color").',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            targetSquares: ['d1'],
            hint: 'Look at Rank 1 in the middle: the White Queen sits on the light square d1.',
            successFeedback: 'Exactly! The White Queen starts on the light square d1.',
            errorFeedback: 'Click d1 on the bottom row where the White Queen (♛) sits.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: White always moves first! Move the White pawn on e2 forward to e4.',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            acceptedMoves: ['e2e4'],
            hint: 'Click the White pawn on e2, then click square e4.',
            successFeedback: 'Great job! You played 1. e4—the most popular first move in chess.',
            errorFeedback: 'Select the White pawn on e2 and move it two squares up to e4.'
          }
        ],
        summary: [
          'White always makes the first move, and players alternate one move per turn.',
          'Back rank from corners inward: Rooks (a/h), Knights (b/g), Bishops (c/f), Queen (d), King (e).',
          'Queen on her own color: White Queen on light d1, Black Queen on dark d8.'
        ],
        assessment: [
          {
            id: 'm1-l2-q1',
            type: 'mcq',
            prompt: 'Q1. Which side always makes the very first move in a game of chess?',
            options: ['Black always moves first', 'White always moves first', 'Players flip a coin', 'The higher-rated player'],
            correctIndex: 1,
            explanation: 'By official rule, White always makes the first move of every chess game.'
          },
          {
            id: 'm1-l2-q2',
            type: 'mcq',
            prompt: 'Q2. What is the golden rule for placing the Queen on her starting square?',
            options: [
              'Queen on the corner square',
              'Queen on her own color (White Queen on light d1, Black Queen on dark d8)',
              'Queen always goes on the e-file',
              'Queen starts on Rank 2'
            ],
            correctIndex: 1,
            explanation: 'White’s Queen starts on light d1 and Black’s Queen starts on dark d8.'
          },
          {
            id: 'm1-l2-q3',
            type: 'board-square',
            prompt: 'Q3. [Board Challenge] Click the starting square of the Black King!',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            targetSquares: ['e8'],
            explanation: 'The Black King starts on e8, directly across from the White King on e1.'
          },
          {
            id: 'm1-l2-q4',
            type: 'mcq',
            prompt: 'Q4. Can a player skip their turn and pass without moving a piece?',
            options: [
              'Yes, up to 3 times per game',
              'No — you must make a legal move on every turn',
              'Yes, when your King is in check',
              'Only in the endgame'
            ],
            correctIndex: 1,
            explanation: 'Passing is never allowed in chess; each player must make a legal move on their turn.'
          },
          {
            id: 'm1-l2-q5',
            type: ' mcq',
            prompt: 'Q5. Which pieces start in the four corners of the chessboard (a1, h1, a8, h8)?',
            options: ['The Knights', 'The Bishops', 'The Rooks', 'The Pawns'],
            correctIndex: 2,
            explanation: 'The Rooks occupy the four corner squares a1, h1, a8, and h8.'
          }
        ].map((q) => ({ ...q, type: q.type.trim() }))
      }
    ]
  },

  /* ==========================================================================
     MODULE 2: LEARNING EVERY CHESS PIECE
     ========================================================================== */
  {
    id: 'm2',
    number: 2,
    title: 'Module 2: Learning Every Chess Piece',
    kicker: 'Master All 6 Pieces · Movement, Capturing & Restrictions',
    description:
      'Master each chess piece individually—Pawn, Rook, Knight, Bishop, Queen, and King—with live legal-square highlights and hands-on capturing practice.',
    lessons: [
      {
        id: 'm2-l1',
        moduleNumber: 2,
        lessonNumber: 1,
        title: 'The Pawn: Forward March & Diagonal Capture',
        subtitle: 'Single step, double first step, diagonal capturing, and blocked pawns.',
        initialFen: '4k3/8/8/3p4/4P3/8/1P6/4K3 w - - 0 1',
        highlightSquares: ['e4', 'd5', 'b2', 'b3', 'b4'],
        intro: {
          headline: 'Meet the Pawn (♟) — Small Foot Soldiers with Big Potential',
          paragraphs: [
            'Each player starts with 8 Pawns (worth 1 point each). Pawns march straight forward 1 square at a time—or 2 squares on their very first move—and can never move backward.',
            'Unlike other pieces, a Pawn cannot capture straight ahead; instead, it captures 1 square diagonally forward.'
          ],
          keyConcepts: [
            { label: 'Regular Move', text: '1 square straight forward into an empty square.' },
            { label: 'First-Move Double Step', text: 'From its starting row, an unmoved pawn can advance 1 or 2 squares.' },
            { label: 'Diagonal Capture', text: 'Captures enemy pieces sitting 1 square diagonally forward.' },
            { label: 'Blocked Ahead', text: 'Any piece directly in front blocks the pawn from moving straight.' }
          ]
        },
        demos: [
          {
            title: '1. First-Move Option: 1 or 2 Squares Forward',
            fen: '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1',
            highlights: ['e2', 'e3', 'e4'],
            explanation: 'Because the White pawn on e2 has not moved yet, it can advance to e3 (1 square) or e4 (2 squares).'
          },
          {
            title: '2. Diagonal Capturing vs Blocked Straight Ahead',
            fen: '4k3/8/8/3pp3/4P3/8/8/4K3 w - - 0 1',
            highlights: ['e4', 'd5'],
            explanation: 'The e4 pawn is blocked straight ahead by e5, but it can capture the Black pawn on d5 diagonally!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Use the double first-step rule to advance the White pawn from d2 to d4.',
            fen: '4k3/8/8/8/8/8/3P4/4K3 w - - 0 1',
            acceptedMoves: ['d2d4'],
            hint: 'Click the White pawn on d2, then click d4 two squares ahead.',
            successFeedback: 'Well done! An unmoved pawn on Rank 2 can sprint two squares forward to Rank 4.',
            errorFeedback: 'Move the White pawn on d2 two squares forward to d4.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Capture the Black Knight on d5 diagonally with your White pawn on e4!',
            fen: '4k3/8/8/3np3/4P3/8/8/4K3 w - - 0 1',
            acceptedMoves: ['e4d5'],
            hint: 'Pawns capture 1 square diagonally forward: move the e4 pawn to d5.',
            successFeedback: 'Great capture! exd5 wins the Black Knight using the pawn’s diagonal capture.',
            errorFeedback: 'Click the White pawn on e4 and capture diagonally on d5.'
          }
        ],
        summary: [
          'Pawns (worth 1 point) move straight forward 1 square, or 2 squares from their starting rank.',
          'Pawns capture 1 square diagonally forward and never move backward.',
          'A piece directly in front of a pawn blocks its forward march.'
        ],
        assessment: [
          {
            id: 'm2-l1-q1',
            type: 'mcq',
            prompt: 'Q1. How does a Pawn capture an opponent’s piece?',
            options: [
              '1 square straight forward',
              '1 square diagonally forward to the left or right',
              '2 squares straight forward',
              '1 square backward'
            ],
            correctIndex: 1,
            explanation: 'Pawns march straight forward to empty squares, but capture 1 square diagonally forward.'
          },
          {
            id: 'm2-l1-q2',
            type: 'mcq',
            prompt: 'Q2. When is a Pawn allowed to move 2 squares forward in a single turn?',
            options: [
              'On any turn during the game',
              'Only on that specific pawn’s very first move from its starting square (if both squares are empty)',
              'Whenever it is capturing an enemy piece',
              'Only after castling'
            ],
            correctIndex: 1,
            explanation: 'Each pawn may use the two-square advance only on its first move from its starting square.'
          },
          {
            id: 'm2-l1-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Capture the Black Bishop on f5 using your White pawn on e4!',
            fen: '4k3/8/8/4pb2/4P3/8/8/4K3 w - - 0 1',
            acceptedMoves: ['e4f5'],
            explanation: 'The White pawn on e4 captures 1 square diagonally forward onto f5 (exf5).'
          },
          {
            id: 'm2-l1-q4',
            type: 'mcq',
            prompt: 'Q4. Can a Pawn ever move backward toward its own back rank?',
            options: ['Yes, to defend the King', 'No — pawns can never move backward', 'Only on the edge files', 'Yes, after 10 moves'],
            correctIndex: 1,
            explanation: 'Pawns only advance forward—they can never retreat backward.'
          },
          {
            id: 'm2-l1-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Advance the unmoved White pawn on c2 two squares forward to c4.',
            fen: '4k3/8/8/8/8/8/2P5/4K3 w - - 0 1',
            acceptedMoves: ['c2c4'],
            explanation: 'From its starting square c2, the pawn advances two squares to c4.'
          }
        ]
      },
      {
        id: 'm2-l2',
        moduleNumber: 2,
        lessonNumber: 2,
        title: 'The Rook: Mastering Open Files & Ranks',
        subtitle: 'Straight-line horizontal and vertical power across the board.',
        initialFen: '4k3/8/3p4/8/1p1R2n1/8/8/4K3 w - - 0 1',
        highlightSquares: ['d4', 'd5', 'd6', 'c4', 'b4', 'e4', 'f4', 'g4', 'd3', 'd2', 'd1'],
        intro: {
          headline: 'Meet the Rook (♜) — The Heavy Castle Tower (5 Points)',
          paragraphs: [
            'The Rook is a powerful major piece worth 5 points. It moves any number of open squares straight horizontally (along a rank) or vertically (along a file).',
            'Rooks cannot jump over pieces, and they capture by landing directly on the square of the first enemy piece in their line.'
          ],
          keyConcepts: [
            { label: 'Straight Lines', text: 'Moves up, down, left, or right any number of open squares.' },
            { label: 'No Jumping', text: 'Stopped by friendly pieces and cannot leap over blockers.' },
            { label: 'Line Capture', text: 'Captures the first enemy piece in its path and stops on that square.' },
            { label: '5-Point Major Piece', text: 'Second strongest piece after the Queen; thrives on open files.' }
          ]
        },
        demos: [
          {
            title: '1. The Rook’s Cross of Power (14 Squares)',
            fen: '6k1/8/8/8/3R4/8/8/6K1 w - - 0 1',
            highlights: ['d1', 'd2', 'd3', 'd5', 'd6', 'd7', 'd8', 'a4', 'b4', 'c4', 'e4', 'f4', 'g4', 'h4'],
            explanation: 'On an open board from d4, the Rook controls every square along the d-file and 4th rank!'
          },
          {
            title: '2. Capturing Along a File or Rank',
            fen: '6k1/8/8/8/3R2n1/8/3P4/6K1 w - - 0 1',
            highlights: ['d4', 'e4', 'f4', 'g4'],
            explanation: 'Friendly pawn d2 blocks the downward path, while the enemy Knight on g4 can be captured (Rxg4).'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Capture the Black Knight on g4 horizontally with your White Rook on d4!',
            fen: '6k1/8/8/8/3R2n1/8/8/6K1 w - - 0 1',
            acceptedMoves: ['d4g4'],
            hint: 'Click the White Rook on d4, then click the Black Knight on g4 along Rank 4.',
            successFeedback: 'Boom! Rxg4 captures the Knight cleanly along the 4th rank.',
            errorFeedback: 'Select the White Rook on d4 and move straight right to capture on g4.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Slide your White Rook from a1 all the way up the open a-file to a8 to give Check!',
            fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
            acceptedMoves: ['a1a8'],
            hint: 'Click the White Rook on a1 and move straight up the a-file to a8.',
            successFeedback: 'Rooks dominate open files! Ra8# delivers a Back-Rank Checkmate.',
            errorFeedback: 'Move the White Rook from a1 straight up the a-file to a8.'
          }
        ],
        summary: [
          'The Rook (worth 5 points) moves any number of open squares horizontally or vertically.',
          'Rooks cannot move diagonally and cannot jump over pieces.',
          'Place Rooks on open files (columns with no pawns) to maximize their range.'
        ],
        assessment: [
          {
            id: 'm2-l2-q1',
            type: 'mcq',
            prompt: 'Q1. In which directions can a Rook move?',
            options: [
              'Diagonally only',
              'Horizontally along ranks and vertically along files',
              'In an L-shape',
              'Only 1 square at a time'
            ],
            correctIndex: 1,
            explanation: 'Rooks move straight along horizontal ranks and vertical files.'
          },
          {
            id: 'm2-l2-q2',
            type: 'mcq',
            prompt: 'Q2. How many points is a Rook worth in standard material value?',
            options: ['1 point', '3 points', '5 points', '9 points'],
            correctIndex: 2,
            explanation: 'A Rook is a major piece worth 5 points.'
          },
          {
            id: 'm2-l2-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Capture the Black Bishop on c7 using your White Rook on c2!',
            fen: '6k1/2b5/8/8/8/8/2R5/6K1 w - - 0 1',
            acceptedMoves: ['c2c7'],
            explanation: 'The White Rook slides straight up the open c-file from c2 to capture on c7 (Rxc7).'
          },
          {
            id: 'm2-l2-q4',
            type: 'mcq',
            prompt: 'Q4. Can a Rook jump over a friendly pawn standing in its file?',
            options: [
              'Yes, Rooks can jump over pawns',
              'No — only the Knight can jump over pieces',
              'Yes, on the first move',
              'Only when capturing'
            ],
            correctIndex: 1,
            explanation: 'Rooks cannot jump over any piece; their path must be clear.'
          },
          {
            id: 'm2-l2-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Move the White Rook from e1 to e5 to control the center of the board.',
            fen: '6k1/8/8/8/8/8/8/4R1K1 w - - 0 1',
            acceptedMoves: ['e1e5'],
            explanation: 'Moving Re1–e5 places the Rook actively in the center controlling Rank 5 and the e-file.'
          }
        ]
      },
      {
        id: 'm2-l3',
        moduleNumber: 2,
        lessonNumber: 3,
        title: 'The Knight: L-Shape Jumps & Leaping Over Pieces',
        subtitle: 'The only piece that jumps over blockers and changes square color every move.',
        initialFen: '6k1/8/8/2p1p3/1p3p2/3N4/1p1P1p2/6K1 w - - 0 1',
        highlightSquares: ['c5', 'e5', 'b4', 'f4', 'b2', 'f2'],
        intro: {
          headline: 'Meet the Knight (♞) — The Agile Jumper (3 Points)',
          paragraphs: [
            'The Knight (worth 3 points) moves in an "L-shape": 2 squares in one straight direction, then 1 square perpendicular (like a capital L).',
            'It is the ONLY chess piece that can jump over other pieces! It only captures the enemy piece sitting on its final landing square.'
          ],
          keyConcepts: [
            { label: 'L-Shape Pattern', text: '2 squares straight + 1 square sideways in any direction.' },
            { label: 'Jumps Over Pieces', text: 'Leaps right over friendly and enemy pieces in between.' },
            { label: 'Landing Capture', text: 'Captures only the enemy piece on its final destination square.' },
            { label: 'Color Switcher', text: 'Always lands on the opposite square color from where it started.' }
          ]
        },
        demos: [
          {
            title: '1. The Knight’s 8-Square Wheel in the Center',
            fen: '6k1/8/8/8/3N4/8/8/6K1 w - - 0 1',
            highlights: ['c6', 'e6', 'b5', 'f5', 'b3', 'f3', 'c2', 'e2'],
            explanation: 'From d4 (dark square), the Knight can jump to 8 different light squares in a circle!'
          },
          {
            title: '2. Jumping Over a Wall of Pawns on Move 1',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            highlights: ['g1', 'f3', 'h3'],
            explanation: 'Even before any pawn moves, the g1 Knight can leap right over the g2/f2 pawns to f3 or h3.'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Jump your White Knight from g1 over your pawns to the active square f3!',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            acceptedMoves: ['g1f3'],
            hint: 'Click the White Knight on g1 and click f3 (2 squares up, 1 square left).',
            successFeedback: 'Excellent! Nf3 leaps over your pawns to control the center squares d4 and e5.',
            errorFeedback: 'Select the White Knight on g1 and jump to f3.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Even though your Knight on d4 is surrounded by pawns, jump to e6 to capture the Black Bishop!',
            fen: '6k1/8/4b3/2PPP3/2PNP3/2PPP3/8/6K1 w - - 0 1',
            acceptedMoves: ['d4e6'],
            hint: 'Knights jump over surrounding pieces! Click d4, then click the Black Bishop on e6.',
            successFeedback: 'Brilliant! Your Knight leaped right over the wall of pawns to capture on e6 (Nxe6).',
            errorFeedback: 'Click the White Knight on d4 and capture the Black Bishop on e6.'
          }
        ],
        summary: [
          'The Knight (worth 3 points) moves in an L-shape: 2 squares straight + 1 square sideways.',
          'The Knight is the only piece that can jump over other pieces.',
          'Knights control up to 8 squares in the center, but only 2 squares in a corner ("A Knight on the rim is dim").'
        ],
        assessment: [
          {
            id: 'm2-l3-q1',
            type: 'mcq',
            prompt: 'Q1. Which chess piece is the ONLY piece allowed to jump over other pieces?',
            options: ['The Queen', 'The Rook', 'The Knight', 'The Bishop'],
            correctIndex: 2,
            explanation: 'Only the Knight can leap over friendly and enemy pieces.'
          },
          {
            id: 'm2-l3-q2',
            type: 'mcq',
            prompt: 'Q2. When a Knight jumps over an enemy piece on its way to a destination square, what happens to the piece it jumped over?',
            options: [
              'It gets captured like in Checkers',
              'Nothing — a Knight only captures a piece sitting on its final landing square',
              'It is frozen for 1 turn',
              'Both pieces are removed'
            ],
            correctIndex: 1,
            explanation: 'Knights only capture an enemy piece located on the exact square where the Knight lands.'
          },
          {
            id: 'm2-l3-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Use your White Knight on c3 to capture the Black Rook on d5!',
            fen: '6k1/8/8/3r4/8/2N5/8/6K1 w - - 0 1',
            acceptedMoves: ['c3d5'],
            explanation: 'From c3, moving 2 squares up (c4, c5) and 1 square right lands on d5 to capture the Rook (Nxd5).'
          },
          {
            id: 'm2-l3-q4',
            type: 'mcq',
            prompt: 'Q4. If a Knight starts its move on a LIGHT square, what color square will it always land on?',
            options: ['Always a DARK square', 'Always a LIGHT square', 'Depends on the file', 'Only corner squares'],
            correctIndex: 0,
            explanation: 'Because of the 2+1 L-shape geometry, a Knight alternates square color on every single move.'
          },
          {
            id: 'm2-l3-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Jump the White Knight from b1 over the pawns to c3.',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            acceptedMoves: ['b1c3'],
            explanation: 'Nb1–c3 develops the Knight toward the center in a single L-shape jump.'
          }
        ]
      },
      {
        id: 'm2-l4',
        moduleNumber: 2,
        lessonNumber: 4,
        title: 'The Bishop: Diagonal Sniper & Color-Bound Rule',
        subtitle: 'Long-range diagonal movement and working as a light/dark Bishop pair.',
        initialFen: '6k1/6p1/8/8/3B4/8/1p6/6K1 w - - 0 1',
        highlightSquares: ['c5', 'b6', 'a7', 'e5', 'f6', 'g7', 'c3', 'b2', 'e3', 'f2', 'g1'],
        intro: {
          headline: 'Meet the Bishop (♝) — The Diagonal Sniper (3 Points)',
          paragraphs: [
            'The Bishop (worth 3 points) glides any number of open squares diagonally. It cannot jump over other pieces.',
            'Because diagonals only connect squares of the same color, a Bishop stays on its starting square color for the entire game!'
          ],
          keyConcepts: [
            { label: 'Diagonal Glider', text: 'Moves any number of open squares along diagonal lines.' },
            { label: 'Color-Bound', text: 'A light-squared Bishop never touches a dark square (and vice versa).' },
            { label: 'The Bishop Pair', text: 'You start with 1 light-squared and 1 dark-squared Bishop covering all 64 squares.' },
            { label: '3-Point Minor Piece', text: 'Equal in base value to a Knight, and strongest on open diagonals.' }
          ]
        },
        demos: [
          {
            title: '1. Light-Squared Bishop Diagonal Reach',
            fen: '6k1/8/8/8/3B4/8/8/6K1 w - - 0 1',
            highlights: ['a1', 'b2', 'c3', 'e5', 'f6', 'g7', 'h8', 'a7', 'b6', 'c5', 'e3', 'f2', 'g1'],
            explanation: 'From d4 (a dark square), this dark-squared Bishop slices across two long diagonals!'
          },
          {
            title: '2. Why a Bishop Can Never Attack the Opposite Color',
            fen: '6k1/8/8/4r3/3B4/8/8/6K1 w - - 0 1',
            highlights: ['d4', 'c5', 'e3'],
            explanation: 'Even though the Black Rook on e5 sits right next to the d4 Bishop, e5 is a light square so the dark-squared Bishop can never touch it!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Capture the Black Rook on g7 along the long diagonal with your White Bishop on b2!',
            fen: '6k1/6r1/8/8/8/8/1B6/6K1 w - - 0 1',
            acceptedMoves: ['b2g7'],
            hint: 'Click your White Bishop on b2 and glide diagonally to capture on g7.',
            successFeedback: 'Long-range snipe! Bxg7 captures the Rook from all the way across the board.',
            errorFeedback: 'Select the White Bishop on b2 and capture diagonally on g7.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Develop your White Bishop from f1 to the active diagonal square c4.',
            fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
            acceptedMoves: ['f1c4'],
            hint: 'Click the White Bishop on f1 and move diagonally to c4.',
            successFeedback: 'Great development! Bc4 places your Bishop on the powerful a2–g8 diagonal aiming at f7.',
            errorFeedback: 'Click the White Bishop on f1 and move it diagonally to c4.'
          }
        ],
        summary: [
          'The Bishop (worth 3 points) moves any number of open squares diagonally.',
          'Each Bishop stays on its starting square color (light or dark) for the entire game.',
          'Working together, your two Bishops cover both light and dark squares.'
        ],
        assessment: [
          {
            id: 'm2-l4-q1',
            type: 'mcq',
            prompt: 'Q1. Can a Bishop that starts on a light square ever move onto a dark square?',
            options: [
              'Yes, after capturing an enemy piece',
              'No — a Bishop remains on its starting square color for the entire game',
              'Yes, when it reaches the 8th rank',
              'Yes, by jumping 1 square sideways'
            ],
            correctIndex: 1,
            explanation: 'Diagonals connect squares of the same color, so a Bishop never changes square color.'
          },
          {
            id: 'm2-l4-q2',
            type: 'board-move',
            prompt: 'Q2. [Board Challenge] Capture the Black Knight on h6 with your White Bishop on c1!',
            fen: '6k1/8/7n/8/8/3P4/8/2B3K1 w - - 0 1',
            acceptedMoves: ['c1h6'],
            explanation: 'Because the d3 pawn opened the c1–h6 diagonal, the Bishop slides from c1 to capture on h6 (Bxh6).'
          },
          {
            id: 'm2-l4-q3',
            type: 'mcq',
            prompt: 'Q3. How many points is a Bishop worth, and how many Bishops does each player start with?',
            options: [
              '3 points each · 2 Bishops per player (1 light-squared, 1 dark-squared)',
              '5 points each · 1 Bishop per player',
              '1 point each · 4 Bishops per player',
              '9 points each · 2 Bishops per player'
            ],
            correctIndex: 0,
            explanation: 'Each player starts with 2 Bishops (c1/f1 for White, c8/f8 for Black), worth 3 points each.'
          },
          {
            id: 'm2-l4-q4',
            type: 'board-move',
            prompt: 'Q4. [Board Challenge] Move the White Bishop from e3 to d4 to attack the Black Rook on h8!',
            fen: '6kr/8/8/8/8/4B3/8/6K1 w - - 0 1',
            acceptedMoves: ['e3d4'],
            explanation: 'From d4, the White Bishop aims straight down the a1–h8 long diagonal at Black’s h8 Rook.'
          },
          {
            id: 'm2-l4-q5',
            type: 'mcq',
            prompt: 'Q5. Which type of position makes Bishops strongest?',
            options: [
              'Open positions with clear, unobstructed diagonals',
              'Completely blocked positions where pawns fill every diagonal',
              'Only when locked behind your own pawns on Rank 1',
              'Bishops cannot cross the center'
            ],
            correctIndex: 0,
            explanation: 'Bishops thrive in open positions where their long diagonal rays are not blocked by pawns.'
          }
        ]
      },
      {
        id: 'm2-l5',
        moduleNumber: 2,
        lessonNumber: 5,
        title: 'The Queen: Combining Rook & Bishop Power',
        subtitle: 'The 9-point powerhouse moving along files, ranks, and diagonals.',
        initialFen: '6k1/8/8/8/3Q4/8/8/6K1 w - - 0 1',
        highlightSquares: ['d8', 'd1', 'a4', 'h4', 'a1', 'h8', 'a7', 'g1'],
        intro: {
          headline: 'Meet the Queen (♛) — The 9-Point Powerhouse',
          paragraphs: [
            'The Queen is the most powerful piece on the chessboard (worth 9 points). She combines the movement of a Rook AND a Bishop in one piece!',
            'On her turn, the Queen can move any number of open squares horizontally, vertically, or diagonally—8 directions in total—though she cannot jump like a Knight.'
          ],
          keyConcepts: [
            { label: 'Rook + Bishop Combined', text: 'Moves straight along ranks/files OR diagonally any number of open squares.' },
            { label: '27-Square Reach', text: 'From the center, an unblocked Queen attacks up to 27 squares at once.' },
            { label: 'No L-Shape Jumps', text: 'Cannot move like a Knight and cannot jump over blockers.' },
            { label: '9-Point Value', text: 'Protect her carefully—never trade your Queen for a minor piece!' }
          ]
        },
        demos: [
          {
            title: '1. The Queen’s 8-Direction Starburst (27 Squares)',
            fen: '6k1/8/8/8/3Q4/8/8/6K1 w - - 0 1',
            highlights: ['d1', 'd2', 'd3', 'd5', 'd6', 'd7', 'd8', 'a4', 'b4', 'c4', 'e4', 'f4', 'g4', 'h4', 'a1', 'b2', 'c3', 'e5', 'f6', 'g7', 'h8', 'a7', 'b6', 'c5', 'e3', 'f2', 'g1'],
            explanation: 'From d4, the Queen radiates power in all 8 directions—vertical, horizontal, and both diagonals!'
          },
          {
            title: '2. Double Attack: Threatening Two Targets at Once',
            fen: '6k1/1r6/8/8/8/8/8/3Q2K1 w - - 0 1',
            highlights: ['d1', 'd5', 'g8', 'b7'],
            explanation: 'Moving the Queen from d1 to d5 simultaneously gives Check diagonally to the g8 King AND attacks the undefended b7 Rook!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Capture the undefended Black Rook on a8 diagonally with your White Queen on d5!',
            fen: 'r5k1/8/8/3Q4/8/8/8/6K1 w - - 0 1',
            acceptedMoves: ['d5a8'],
            hint: 'Click the White Queen on d5 and glide diagonally to capture the Rook on a8.',
            successFeedback: 'Qxa8+! You captured the Rook AND gave check along the 8th rank at the same time.',
            errorFeedback: 'Select the White Queen on d5 and capture the Black Rook on a8.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Play the Queen double-attack move Qd1–d5+ (checking g8 and attacking the b7 Rook)!',
            fen: '6k1/1r6/8/8/8/8/8/3Q2K1 w - - 0 1',
            acceptedMoves: ['d1d5'],
            hint: 'Move the White Queen straight up the d-file from d1 to d5.',
            successFeedback: 'Brilliant Fork! Qd5+ checks the Black King on g8 and attacks the Black Rook on b7.',
            errorFeedback: 'Move the White Queen from d1 to d5 to attack both g8 and b7.'
          }
        ],
        summary: [
          'The Queen (worth 9 points) moves any number of open squares along files, ranks, or diagonals.',
          'The Queen cannot move in a Knight’s L-shape and cannot jump over pieces.',
          'Because she is worth 9 points, never expose your Queen to attacks by lower-value enemy pieces.'
        ],
        assessment: [
          {
            id: 'm2-l5-q1',
            type: 'mcq',
            prompt: 'Q1. The Queen combines the movement powers of which two chess pieces?',
            options: ['Knight and Pawn', 'Rook and Bishop', 'King and Knight', 'Rook and Knight'],
            correctIndex: 1,
            explanation: 'The Queen moves along files and ranks like a Rook, and along diagonals like a Bishop.'
          },
          {
            id: 'm2-l5-q2',
            type: 'mcq',
            prompt: 'Q2. How many points is the Queen worth in standard chess piece values?',
            options: ['3 points', '5 points', '9 points', '15 points'],
            correctIndex: 2,
            explanation: 'The Queen is worth 9 points—nearly equal to two Rooks.'
          },
          {
            id: 'm2-l5-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Capture the undefended Black Bishop on h5 horizontally with your White Queen on c5!',
            fen: '6k1/8/8/2Q4b/8/8/8/6K1 w - - 0 1',
            acceptedMoves: ['c5h5'],
            explanation: 'The White Queen slides horizontally across Rank 5 from c5 to capture on h5 (Qxh5).'
          },
          {
            id: 'm2-l5-q4',
            type: 'mcq',
            prompt: 'Q4. Which move can a Queen NEVER make?',
            options: [
              'Moving 7 squares along an open file',
              'Moving 7 squares along an open diagonal',
              'Jumping in an L-shape like a Knight',
              'Moving 1 square sideways'
            ],
            correctIndex: 2,
            explanation: 'Even the mighty Queen cannot move in a Knight’s L-shape or jump over blockers.'
          },
          {
            id: 'm2-l5-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Move the White Queen from a4 to e8 to deliver Checkmate along the back rank!',
            fen: '6k1/5ppp/8/8/Q7/8/5PPP/6K1 w - - 0 1',
            acceptedMoves: ['a4e8'],
            explanation: 'Moving Qa4–e8# diagonally lands on the 8th rank and checkmates the Black King!'
          }
        ]
      },
      {
        id: 'm2-l6',
        moduleNumber: 2,
        lessonNumber: 6,
        title: 'The King: Royal Step, Capturing & Safe Squares',
        subtitle: 'One square in any direction, why the King can never move into check, and King opposition.',
        initialFen: '6k1/8/8/8/3K4/8/8/8 w - - 0 1',
        highlightSquares: ['c5', 'd5', 'e5', 'c4', 'e4', 'c3', 'd3', 'e3'],
        intro: {
          headline: 'Meet the King (♚) — The Priceless Royal Leader',
          paragraphs: [
            'The King is the most important piece in chess—if your King is trapped in Checkmate, the game is over! The King steps 1 square in any direction (horizontally, vertically, or diagonally).',
            'Crucial rule: The King is NEVER allowed to step onto a square attacked by an enemy piece, and two Kings can never stand directly next to each other.'
          ],
          keyConcepts: [
            { label: 'One-Square Step', text: 'Moves 1 square in any of the 8 directions around it.' },
            { label: 'Safe Squares Only', text: 'Illegal for a King to move onto or capture on a square guarded by the enemy.' },
            { label: 'King Buffer Rule', text: 'White and Black Kings must always stay at least 1 square apart.' },
            { label: 'Endgame Fighter', text: 'Keep your King safe early, then activate him in the endgame.' }
          ]
        },
        demos: [
          {
            title: '1. The King’s 8-Square Royal Aura',
            fen: '7k/8/8/8/3K4/8/8/8 w - - 0 1',
            highlights: ['c5', 'd5', 'e5', 'c4', 'e4', 'c3', 'd3', 'e3'],
            explanation: 'From d4, the King can step 1 square in any of the 8 surrounding directions.'
          },
          {
            title: '2. Forbidden Squares (Controlled by Enemy Rook)',
            fen: '3r3k/8/8/8/4K3/8/8/8 w - - 0 1',
            highlights: ['e5', 'f5', 'f4', 'f3', 'e3'],
            explanation: 'Because Black’s Rook on d8 attacks the entire d-file (d5, d4, d3), the White King on e4 cannot step onto d5, d4, or d3!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Capture the undefended Black Knight on e5 with your White King on d4!',
            fen: '7k/8/8/4n3/3K4/8/8/8 w - - 0 1',
            acceptedMoves: ['d4e5'],
            hint: 'Because the e5 Knight is not protected by any Black piece, your King can safely capture it!',
            successFeedback: 'Kxe5! When an adjacent enemy piece is undefended, the King can capture it himself.',
            errorFeedback: 'Click your White King on d4 and capture the undefended Knight on e5.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Black’s Rook on e8 is checking your White King on e1! Step your King to the safe square f1.',
            fen: '4r1k1/8/8/8/8/8/8/4K3 w - - 0 1',
            acceptedMoves: ['e1f1', 'e1d1', 'e1f2', 'e1d2'],
            hint: 'Step your White King off the attacked e-file to f1, d1, f2, or d2.',
            successFeedback: 'Safe escape! Stepping off the e-file gets your King out of check immediately.',
            errorFeedback: 'Click the White King on e1 and step off the e-file to a safe adjacent square.'
          }
        ],
        summary: [
          'The King moves 1 square in any direction (horizontally, vertically, or diagonally).',
          'The King can capture adjacent enemy pieces ONLY if that square is not defended by another enemy piece.',
          'The two Kings can never stand on adjacent squares.'
        ],
        assessment: [
          {
            id: 'm2-l6-q1',
            type: 'mcq',
            prompt: 'Q1. How far can a King move on a standard non-castling turn?',
            options: [
              'Any number of squares in any direction',
              'Exactly 1 square in any direction (to a safe square)',
              '2 squares diagonally',
              'In an L-shape'
            ],
            correctIndex: 1,
            explanation: 'The King moves 1 square in any direction (horizontal, vertical, or diagonal).'
          },
          {
            id: 'm2-l6-q2',
            type: 'mcq',
            prompt: 'Q2. Can the White King ever move to a square directly adjacent to the Black King?',
            options: [
              'Yes, to capture the Black King',
              'No — that would place the King into check from the other King, which is illegal',
              'Yes, in the endgame',
              'Only on dark squares'
            ],
            correctIndex: 1,
            explanation: 'Both Kings attack the 8 squares around them, so two Kings must always keep at least 1 square between them.'
          },
          {
            id: 'm2-l6-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Capture the undefended Black Rook on f4 using your White King on e3!',
            fen: '7k/8/8/8/5r2/4K3/8/8 w - - 0 1',
            acceptedMoves: ['e3f4'],
            explanation: 'Because the Black Rook on f4 is completely undefended, the White King captures it with Kxf4.'
          },
          {
            id: 'm2-l6-q4',
            type: 'mcq',
            prompt: 'Q4. Can a King capture an adjacent enemy piece that is protected by another enemy piece?',
            options: [
              'No — capturing a defended piece would put the King in check, which is illegal',
              'Yes — the King can capture anything',
              'Yes, if the piece is a pawn',
              'Only on the back rank'
            ],
            correctIndex: 0,
            explanation: 'A King can never move onto a square defended by an opponent’s piece.'
          },
          {
            id: 'm2-l6-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] The Black Knight on e6 guards d4 and f4, and the Black Rook guards the c-file! Move the White King from d3 to the safe square e2.',
            fen: '2r4k/8/4n3/8/8/3K4/8/8 w - - 0 1',
            acceptedMoves: ['d3e2'],
            explanation: 'Stepping from d3 to e2 keeps the White King safe from both the c8 Rook and e6 Knight.'
          }
        ]
      }
    ]
  },

  /* ==========================================================================
     MODULE 3: SPECIAL CHESS RULES
     ========================================================================== */
  {
    id: 'm3',
    number: 3,
    title: 'Module 3: Special Chess Rules',
    kicker: 'Promotion · En Passant · Castling · Check, Checkmate & Stalemate',
    description:
      'Master every essential chess rule: Pawn Promotion, En Passant captures, Kingside & Queenside Castling, escaping Check, delivering Checkmate, and recognizing Stalemate and Draws.',
    lessons: [
      {
        id: 'm3-l1',
        moduleNumber: 3,
        lessonNumber: 1,
        title: 'Pawn Promotion & En Passant',
        subtitle: 'Transforming pawns on the final rank and the "in passing" pawn capture.',
        initialFen: '6k1/1P6/8/3pP3/8/8/8/4K3 w - d6 0 1',
        highlightSquares: ['b8', 'd6'],
        intro: {
          headline: 'Two Special Pawn Powers Every Player Must Know',
          paragraphs: [
            'Pawn Promotion: When a pawn reaches the opposite end of the board (Rank 8 for White, Rank 1 for Black), it immediately transforms into a Queen, Rook, Bishop, or Knight!',
            'En Passant ("In Passing"): If an enemy pawn uses its 2-square first move to dash right beside your 5th-rank pawn, you can capture it diagonally on the very next turn as if it moved only 1 square.'
          ],
          keyConcepts: [
            { label: 'Pawn Promotion', text: 'Reaching the last rank promotes a pawn to a Queen (9 pts), Rook, Bishop, or Knight.' },
            { label: 'Multiple Queens', text: 'Promoting a pawn gives you a brand-new Queen even if you still have your original Queen!' },
            { label: 'En Passant Trigger', text: 'Happens when an enemy pawn jumps 2 squares to land directly beside your 5th-rank pawn.' },
            { label: 'Immediate Only', text: 'You must capture En Passant on the very next turn or the right expires.' }
          ]
        },
        demos: [
          {
            title: '1. Pawn Promotion on Rank 8 (b7 → b8=Q)',
            fen: '6k1/1P6/8/8/8/8/8/4K3 w - - 0 1',
            highlights: ['b7', 'b8'],
            explanation: 'Advancing the White pawn from b7 to b8 immediately promotes it into a powerful 9-point Queen!'
          },
          {
            title: '2. En Passant Capture (e5 captures d5 via d6)',
            fen: '6k1/8/8/3pP3/8/8/8/4K3 w - d6 0 1',
            highlights: ['e5', 'd5', 'd6'],
            explanation: 'Black just moved d7–d5 beside White’s e5 pawn. White plays exd6 e.p. and removes the d5 pawn!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Advance your White pawn from b7 to b8 to promote it to a new Queen!',
            fen: '6k1/1P6/8/8/8/8/8/4K3 w - - 0 1',
            acceptedMoves: ['b7b8q', 'b7b8'],
            hint: 'Click the White pawn on b7 and move it to b8 on the 8th rank.',
            successFeedback: '👑 Promoted to Queen! Your 1-point pawn just became a 9-point Queen.',
            errorFeedback: 'Move the White pawn on b7 straight forward to b8.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Black just jumped the pawn two squares from d7 to d5! Capture it En Passant by moving your e5 pawn to d6.',
            fen: '6k1/8/8/3pP3/8/8/8/4K3 w - d6 0 1',
            acceptedMoves: ['e5d6'],
            hint: 'Click your White pawn on e5, then click the En Passant target square d6.',
            successFeedback: '👻 En Passant! Moving e5–d6 captures the Black pawn on d5 in passing.',
            errorFeedback: 'Select the White pawn on e5 and move diagonally to d6.'
          }
        ],
        summary: [
          'A pawn reaching the final rank (Rank 8 for White, Rank 1 for Black) must promote to a Queen, Rook, Bishop, or Knight.',
          'En Passant lets a 5th-rank pawn capture an adjacent enemy pawn that just advanced 2 squares.',
          'En Passant is only legal on the very next turn immediately after the 2-square pawn advance.'
        ],
        assessment: [
          {
            id: 'm3-l1-q1',
            type: 'mcq',
            prompt: 'Q1. Which pieces can a Pawn promote into when it reaches the final rank?',
            options: [
              'Queen, Rook, Bishop, or Knight of the same color',
              'A second King',
              'Only a piece that was already captured',
              'It stays a pawn'
            ],
            correctIndex: 0,
            explanation: 'A promoting pawn transforms into a Queen, Rook, Bishop, or Knight (never a King or pawn).'
          },
          {
            id: 'm3-l1-q2',
            type: 'board-move',
            prompt: 'Q2. [Board Challenge] Promote your White pawn on g7 by advancing it to g8!',
            fen: '2k5/6P1/8/8/8/8/8/4K3 w - - 0 1',
            acceptedMoves: ['g7g8q', 'g7g8'],
            explanation: 'Advancing g7–g8=Q promotes the pawn on the 8th rank.'
          },
          {
            id: 'm3-l1-q3',
            type: 'mcq',
            prompt: 'Q3. When is an En Passant pawn capture allowed?',
            options: [
              'Only on the very next turn immediately after an enemy pawn advances 2 squares to land beside your 5th-rank pawn',
              'Any time two pawns stand next to each other',
              'When capturing a Knight',
              'Up to 3 moves later'
            ],
            correctIndex: 0,
            explanation: 'En Passant must be played immediately on the turn right after the enemy pawn’s 2-square advance.'
          },
          {
            id: 'm3-l1-q4',
            type: 'board-move',
            prompt: 'Q4. [Board Challenge] Black just played f7–f5 beside your e5 pawn! Execute the En Passant capture onto f6.',
            fen: '4k3/8/8/4Pp2/8/8/8/4K3 w - f6 0 1',
            acceptedMoves: ['e5f6'],
            explanation: 'Moving the White pawn from e5 to f6 captures Black’s f5 pawn En Passant.'
          },
          {
            id: 'm3-l1-q5',
            type: 'mcq',
            prompt: 'Q5. Can you promote a pawn to a Queen if your original starting Queen is still on the board?',
            options: [
              'Yes — you can have two (or more) Queens on the board at the same time',
              'No — only one Queen is allowed per player',
              'Only if your opponent also has two Queens',
              'Only in blitz games'
            ],
            correctIndex: 0,
            explanation: 'Pawn promotion is not limited by captured pieces—you can have multiple Queens at once.'
          }
        ]
      },
      {
        id: 'm3-l2',
        moduleNumber: 3,
        lessonNumber: 2,
        title: 'Castling: Kingside (O-O) & Queenside (O-O-O)',
        subtitle: 'Tucking your King to safety and activating your Rook in one move.',
        initialFen: 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1',
        highlightSquares: ['e1', 'g1', 'f1', 'c1', 'd1'],
        intro: {
          headline: 'Castling (🛡) — The Only Move That Repositions Two Pieces at Once',
          paragraphs: [
            'Castling lets you tuck your King into safety AND bring your corner Rook toward the center in a single turn! Your King always slides 2 squares toward the Rook, and the Rook hops over to the other side of the King.',
            'Rules: Neither the King nor that Rook may have moved yet, the squares between them must be empty, and the King cannot castle while in check or through an attacked square.'
          ],
          keyConcepts: [
            { label: 'Kingside Castling (O-O)', text: 'White King moves e1 → g1, and h1 Rook hops to f1.' },
            { label: 'Queenside Castling (O-O-O)', text: 'White King moves e1 → c1, and a1 Rook hops to d1.' },
            { label: 'Unmoved & Clear Path', text: 'King and Rook must be unmoved with no pieces between them.' },
            { label: 'No Check on Path', text: 'Cannot castle out of check, through check, or into check.' }
          ]
        },
        demos: [
          {
            title: '1. Kingside Castling (O-O): King e1 → g1, Rook h1 → f1',
            fen: 'r3k2r/ppp2ppp/8/8/8/8/PPP2PPP/R3K2R w KQkq - 0 1',
            highlights: ['e1', 'f1', 'g1', 'h1'],
            explanation: 'Slide the King 2 squares right from e1 to g1, and the h1 Rook jumps over to f1!'
          },
          {
            title: '2. Queenside Castling (O-O-O): King e1 → c1, Rook a1 → d1',
            fen: 'r3k2r/ppp2ppp/8/8/8/8/PPP2PPP/R3K2R w KQkq - 0 1',
            highlights: ['e1', 'd1', 'c1', 'a1'],
            explanation: 'Slide the King 2 squares left from e1 to c1, and the a1 Rook jumps over to d1!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Castle Kingside (O-O) by moving your White King from e1 two squares right to g1!',
            fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
            acceptedMoves: ['e1g1'],
            hint: 'Click your White King on e1, then click square g1 two squares to the right.',
            successFeedback: '🛡 Castled Kingside (O-O)! Your King is safe behind the pawns on g1 and your Rook is active on f1.',
            errorFeedback: 'Click the White King on e1 and move it two squares right to g1.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Castle Queenside (O-O-O) by moving your White King from e1 two squares left to c1!',
            fen: 'r3kbnr/ppp1pppp/2nq4/3p1b2/3P1B2/2NQ4/PPP1PPPP/R3KBNR w KQkq - 4 5',
            acceptedMoves: ['e1c1'],
            hint: 'Click your White King on e1, then click square c1 two squares to the left.',
            successFeedback: '🛡 Castled Queenside (O-O-O)! Your King is safe on c1 and your Rook immediately commands the central d-file on d1.',
            errorFeedback: 'Click the White King on e1 and move it two squares left to c1.'
          }
        ],
        summary: [
          'To castle, move your King 2 squares toward the Rook (g1/c1 for White, g8/c8 for Black); the Rook hops to the other side.',
          'Both the King and the chosen Rook must have never moved previously in the game.',
          'You cannot castle while in check, or if the square the King passes through is attacked.'
        ],
        assessment: [
          {
            id: 'm3-l2-q1',
            type: 'mcq',
            prompt: 'Q1. How many squares does the King move when castling (either Kingside or Queenside)?',
            options: ['1 square', 'Always 2 squares toward the Rook', '3 squares on Queenside', 'All the way to the corner'],
            correctIndex: 1,
            explanation: 'In both Kingside (O-O) and Queenside (O-O-O) castling, the King always moves exactly 2 squares.'
          },
          {
            id: 'm3-l2-q2',
            type: 'board-move',
            prompt: 'Q2. [Board Challenge] Execute Kingside Castling (O-O) for White!',
            fen: 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1',
            acceptedMoves: ['e1g1'],
            explanation: 'Moving the White King from e1 to g1 castles Kingside and places the h1 Rook on f1.'
          },
          {
            id: 'm3-l2-q3',
            type: 'mcq',
            prompt: 'Q3. Are you allowed to castle to escape when your King is currently in Check?',
            options: [
              'Yes, castling is the fastest way out of check',
              'No — you cannot castle while your King is in check',
              'Only on the Queenside',
              'Yes, if the Rook has not moved'
            ],
            correctIndex: 1,
            explanation: 'Castling is illegal while your King is in check. You must stop the check first.'
          },
          {
            id: 'm3-l2-q4',
            type: 'mcq',
            prompt: 'Q4. If your King moves from e1 to e2 and then moves back to e1 later, can you still castle?',
            options: [
              'Yes, because the King returned to e1',
              'No — once the King has moved even once, castling rights are permanently lost',
              'Yes, after 5 turns',
              'Only with the a1 Rook'
            ],
            correctIndex: 1,
            explanation: 'Moving the King even once permanently removes the right to castle.'
          },
          {
            id: 'm3-l2-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Execute Queenside Castling (O-O-O) for White!',
            fen: 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1',
            acceptedMoves: ['e1c1'],
            explanation: 'Moving the White King from e1 to c1 castles Queenside and places the a1 Rook on d1.'
          }
        ]
      },
      {
        id: 'm3-l3',
        moduleNumber: 3,
        lessonNumber: 3,
        title: 'Check, Checkmate, Stalemate & Draws',
        subtitle: 'The C-P-R defense against Check, winning by Checkmate, and avoiding Stalemate.',
        initialFen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
        highlightSquares: ['d1', 'd8', 'g8'],
        intro: {
          headline: 'How Chess Games End — Checkmate (👑) vs Stalemate (⚖)',
          paragraphs: [
            'Check (⚡) means the King is under direct attack. You must get out of check immediately using C-P-R: Capture the attacker, Protect/Block the attack line, or Run the King to a safe square.',
            'If a player is in Check with zero legal ways out, it is Checkmate (#) and they lose! However, if a player is NOT in check and has zero legal moves, it is Stalemate—an automatic Draw (tie).'
          ],
          keyConcepts: [
            { label: 'C-P-R Check Defense', text: '(C)apture attacker, (P)rotect/Block the line, or (R)un to a safe square.' },
            { label: 'Checkmate (#)', text: 'King is in Check + 0 legal moves = Victory!' },
            { label: 'Stalemate (Draw)', text: 'King is NOT in Check + 0 legal moves = Draw (tie game).' },
            { label: 'Other Draws', text: 'Threefold Repetition, 50-Move Rule, or Insufficient Material (e.g., K vs K).' }
          ]
        },
        demos: [
          {
            title: '1. Back-Rank Checkmate (Rd8#)',
            fen: '3R2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 1 1',
            highlights: ['d8', 'g8', 'f7', 'g7', 'h7'],
            explanation: 'The White Rook on d8 checks the Black King on g8, and Black’s own pawns on f7, g7, h7 block every escape—Checkmate!'
          },
          {
            title: '2. Stalemate Trap (King NOT in Check, 0 Legal Moves = Draw)',
            fen: '7k/5Q2/6K1/8/8/8/8/8 b - - 0 1',
            highlights: ['h8', 'f7', 'g6'],
            explanation: 'Black’s King on h8 is NOT in check, yet every surrounding square (g8, g7, h7) is guarded by White’s Queen and King—Stalemate (Draw)!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Deliver a 1-move Back-Rank Checkmate with your White Rook on d1!',
            fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
            acceptedMoves: ['d1d8'],
            hint: 'Slide the White Rook from d1 straight up to d8.',
            successFeedback: '👑 CHECKMATE! Rd8# traps the Black King behind its own pawns on the 8th rank.',
            errorFeedback: 'Move the White Rook from d1 straight up to d8.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Black’s Queen on e7 is checking your White King on e1! Use the "P" in C-P-R (Protect/Block) by moving your White Bishop from c4 to e2.',
            fen: '6k1/4q3/8/8/2B5/8/3P1PPP/3QK2R w K - 0 1',
            acceptedMoves: ['c4e2'],
            hint: 'Click your White Bishop on c4 and interpose it on e2 between the Black Queen and your King.',
            successFeedback: 'Great defense! Blocking on e2 shields your King from check.',
            errorFeedback: 'Move your White Bishop from c4 to e2 to block the check.'
          }
        ],
        summary: [
          'Answer Check immediately using C-P-R: Capture the attacker, Protect/Block the ray, or Run to a safe square.',
          'Checkmate (#) = King IS in Check + 0 legal moves (Wins the game).',
          'Stalemate = Player is NOT in Check + 0 legal moves (Automatic Draw).'
        ],
        assessment: [
          {
            id: 'm3-l3-q1',
            type: 'mcq',
            prompt: 'Q1. What are the ONLY three legal ways to get out of Check (the C-P-R rule)?',
            options: [
              'Capture the attacking piece, Protect/Block the attack ray, or Run the King to a safe square',
              'Castle your King, Pass your turn, or Promote a pawn',
              'Capture the opponent’s King immediately',
              'Move any random pawn on the other side of the board'
            ],
            correctIndex: 0,
            explanation: 'C-P-R stands for Capture the attacker, Protect/Block the line of attack, or Run the King to a safe square.'
          },
          {
            id: 'm3-l3-q2',
            type: 'mcq',
            prompt: 'Q2. What is the critical difference between Checkmate and Stalemate?',
            options: [
              'In Checkmate the King IS in check with 0 legal moves (Win); in Stalemate the King is NOT in check with 0 legal moves (Draw)',
              'Stalemate awards 2 points and Checkmate awards 1 point',
              'In Stalemate the King is captured',
              'There is no difference'
            ],
            correctIndex: 0,
            explanation: 'Checkmate requires the King to be in check; if the player is NOT in check and has no legal moves, it is a Stalemate draw.'
          },
          {
            id: 'm3-l3-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Deliver Checkmate in 1 move using your White Queen on f3 (supported by your King on g6)!',
            fen: '6k1/8/6K1/8/8/5Q2/8/8 w - - 0 1',
            acceptedMoves: ['f3f8', 'f3a8'],
            explanation: 'Moving Qf3–f8# (or Qa8#) checks the Black King on the 8th rank while the White King on g6 guards f7, g7, and h7!'
          },
          {
            id: 'm3-l3-q4',
            type: 'mcq',
            prompt: 'Q4. Can you block a check delivered by an enemy Knight?',
            options: [
              'No — because Knights jump over pieces, you must either capture the checking Knight or move your King',
              'Yes, by putting a pawn in front of the Knight',
              'Yes, with a Bishop',
              'Yes, by castling'
            ],
            correctIndex: 0,
            explanation: 'Because Knights jump over blockers, a Knight check can never be blocked—you must capture the Knight or move your King.'
          },
          {
            id: 'm3-l3-q5',
            type: 'mcq',
            prompt: 'Q5. If only the White King and Black King remain on the board with no other pieces, what is the result?',
            options: [
              'An automatic Draw by Insufficient Material',
              'White wins because White moved first',
              'Sudden death blitz',
              'The Kings battle until one captures the other'
            ],
            correctIndex: 0,
            explanation: 'King vs King is an immediate Draw by Insufficient Material because neither side can ever deliver checkmate.'
          }
        ]
      }
    ]
  },

  /* ==========================================================================
     MODULE 4: UNDERSTANDING CHESS TACTICS
     ========================================================================== */
  {
    id: 'm4',
    number: 4,
    title: 'Module 4: Understanding Chess Tactics',
    kicker: 'Hanging Pieces · Forks · Pins · Skewers · Discovered Attacks',
    description:
      'Learn how to spot undefended pieces, win material with Knight and Pawn Forks, freeze enemy pieces with Pins, pierce high-value pieces with Skewers, and unleash Discovered Attacks.',
    lessons: [
      {
        id: 'm4-l1',
        moduleNumber: 4,
        lessonNumber: 1,
        title: 'Hanging Pieces & The Fork (Double Attack)',
        subtitle: 'Spotting undefended targets and attacking two enemy pieces at once.',
        initialFen: '2r3k1/8/8/8/3N4/8/8/6K1 w - - 0 1',
        highlightSquares: ['d4', 'e6', 'c8', 'g8'],
        intro: {
          headline: 'Free Material & The Deadly Fork (🔱)',
          paragraphs: [
            'A Hanging Piece is an undefended enemy piece sitting where you can capture it for free! Always scan the board for hanging pieces before making your move.',
            'A Fork (🔱) is a single move that attacks TWO or more enemy pieces at the same time—especially when one of those targets is the enemy King!'
          ],
          keyConcepts: [
            { label: 'Hanging Piece', text: 'An unprotected piece that can be captured for free.' },
            { label: 'The Fork (🔱)', text: 'One piece simultaneously threatens 2+ valuable enemy targets.' },
            { label: 'Royal Knight Fork', text: 'A Knight checks the King AND attacks the Queen or Rook at once.' },
            { label: 'Pawn Fork', text: 'A 1-point pawn advances to attack two enemy pieces diagonally.' }
          ]
        },
        demos: [
          {
            title: '1. Knight Fork: Checking g8 and Attacking c8 Rook (Ne6+)',
            fen: '2r3k1/8/4N3/8/8/8/8/6K1 b - - 1 1',
            highlights: ['e6', 'g8', 'c8'],
            explanation: 'From e6, the White Knight checks the Black King on g8 AND attacks the Black Rook on c8!'
          },
          {
            title: '2. Pawn Fork: 1-Point Pawn Forking Bishop & Knight (d4)',
            fen: '6k1/8/8/2b1n3/3P4/8/8/6K1 b - - 0 1',
            highlights: ['d4', 'c5', 'e5'],
            explanation: 'Advancing the White pawn to d4 simultaneously attacks Black’s c5 Bishop and e5 Knight!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Black left a Bishop completely undefended ("hanging") on b5! Capture it with your White Bishop on f1.',
            fen: '6k1/5ppp/8/1b6/8/4P3/5PPP/5BK1 w - - 0 1',
            acceptedMoves: ['f1b5'],
            hint: 'Click your White Bishop on f1 and capture the undefended Black Bishop on b5.',
            successFeedback: '⚔ Free piece won! Bxb5 captures the hanging Bishop for 3 free points.',
            errorFeedback: 'Use your White Bishop on f1 to capture the hanging Black Bishop on b5.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Play the Knight Fork! Jump your White Knight from d4 to e6 to check the Black King on g8 and attack the Rook on c8.',
            fen: '2r3k1/8/8/8/3N4/8/8/6K1 w - - 0 1',
            acceptedMoves: ['d4e6'],
            hint: 'Click your White Knight on d4 and jump to e6.',
            successFeedback: '🔱 FORK! Ne6+ checks the Black King on g8 and wins the c8 Rook on the next turn.',
            errorFeedback: 'Jump your White Knight from d4 to e6 to fork g8 and c8.'
          }
        ],
        summary: [
          'Always check if any enemy piece is undefended ("hanging") before choosing your move.',
          'A Fork attacks two or more enemy targets simultaneously with a single piece.',
          'Knights, Queens, and Pawns are the deadliest forking pieces.'
        ],
        assessment: [
          {
            id: 'm4-l1-q1',
            type: 'mcq',
            prompt: 'Q1. What does it mean in chess when a piece is described as "hanging"?',
            options: [
              'It is undefended and exposed to being captured for free',
              'It is sitting on the back rank',
              'It is protected by three pawns',
              'It has just been promoted'
            ],
            correctIndex: 0,
            explanation: 'A hanging piece is unprotected and can be captured at no cost.'
          },
          {
            id: 'm4-l1-q2',
            type: 'board-move',
            prompt: 'Q2. [Board Challenge] Execute the Royal Knight Fork that simultaneously checks Black’s King on e8 and attacks Black’s Queen on a8!',
            fen: 'q3k3/8/8/1N6/8/8/8/4K3 w - - 0 1',
            acceptedMoves: ['b5c7'],
            explanation: 'Jumping Nb5–c7+ checks the King on e8 and forks the Queen on a8!'
          },
          {
            id: 'm4-l1-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Play the Pawn Fork that attacks both Black’s Bishop on c5 and Knight on e5!',
            fen: '6k1/8/8/2b1n3/8/3P4/8/6K1 w - - 0 1',
            acceptedMoves: ['d3d4'],
            explanation: 'Advancing d3–d4 forks both the c5 Bishop and e5 Knight with a 1-point pawn.'
          },
          {
            id: 'm4-l1-q4',
            type: 'mcq',
            prompt: 'Q4. Why are Knights especially dangerous at delivering Forks against a Queen or Rook?',
            options: [
              'Because Queens and Rooks cannot move in an L-shape, so they cannot attack the Knight back!',
              'Because Knights are worth 10 points',
              'Because Knights move twice per turn',
              'Because Rooks cannot capture Knights'
            ],
            correctIndex: 0,
            explanation: 'Since Queens, Rooks, and Bishops cannot move in an L-shape, a Knight can attack them without being attacked back.'
          },
          {
            id: 'm4-l1-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Capture the hanging Black Rook on e6 with your White Queen on b3!',
            fen: '6k1/8/4r3/8/8/1Q6/8/6K1 w - - 0 1',
            acceptedMoves: ['b3e6'],
            explanation: 'Qxe6+ captures the undefended Black Rook with check along the a2–g8 diagonal.'
          }
        ]
      },
      {
        id: 'm4-l2',
        moduleNumber: 4,
        lessonNumber: 2,
        title: 'Pins & Skewers: Line-of-Sight Weapons',
        subtitle: 'Freezing enemy pieces with Absolute/Relative Pins and piercing with X-Ray Skewers.',
        initialFen: '4k3/8/8/3r4/8/1B6/8/4K3 w - - 0 1',
        highlightSquares: ['b3', 'd5', 'e8'],
        intro: {
          headline: 'Pins & Skewers — Long-Range Line Tactics',
          paragraphs: [
            'A Pin happens when a Bishop, Rook, or Queen attacks an enemy piece that cannot move because moving would expose a MORE valuable piece (like the King or Queen) directly behind it!',
            'A Skewer is the reverse of a Pin: you attack the MORE valuable piece in front (like the King or Queen), forcing it to move out of the way so you can capture the piece hiding behind it!'
          ],
          keyConcepts: [
            { label: 'Absolute Pin', text: 'Piece pinned to the King—legally forbidden to move off the line.' },
            { label: 'Relative Pin', text: 'Piece pinned to the Queen or Rook—moving it loses material.' },
            { label: 'The Skewer', text: 'Attack the high-value piece in front; capture the piece behind when it flees.' },
            { label: 'Line Pieces Only', text: 'Only long-range pieces (Bishops, Rooks, Queens) can Pin or Skewer.' }
          ]
        },
        demos: [
          {
            title: '1. Absolute Pin Along a Diagonal (Bb3 Pins d5 Rook to e8 King)',
            fen: '4k3/8/8/3r4/8/1B6/8/4K3 b - - 0 1',
            highlights: ['b3', 'd5', 'e8'],
            explanation: 'The Black Rook on d5 is completely frozen—it cannot move because that would expose the Black King on e8 to the b3 Bishop!'
          },
          {
            title: '2. Rook Skewer Along an Open File (Re1+ Skewers e5 King & e8 Queen)',
            fen: '4q3/8/8/4k3/8/8/8/4R1K1 b - - 1 1',
            highlights: ['e1', 'e5', 'e8'],
            explanation: 'White’s Rook on e1 checks the Black King on e5; when the King steps off the e-file, the Rook captures the Black Queen on e8!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Pin Black’s Knight on e6 against the Black King on e8 by moving your White Rook from a1 to e1!',
            fen: '4k3/8/4n3/8/8/8/8/R5K1 w - - 0 1',
            acceptedMoves: ['a1e1'],
            hint: 'Slide your White Rook from a1 to e1 along the back rank to line up with e6 and e8.',
            successFeedback: 'Absolute Pin! Re1 freezes the Black Knight on e6 because the Black King sits directly behind it on e8.',
            errorFeedback: 'Move the White Rook from a1 to e1 to pin the e6 Knight against the e8 King.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Skewer Black’s King on f6 and Rook on h8! Move your White Bishop from d4 to c3.',
            fen: '7r/8/5k2/8/3B4/8/8/6K1 w - - 0 1',
            acceptedMoves: ['d4c3'],
            hint: 'Move the White Bishop from d4 to c3 along the a1–h8 diagonal.',
            successFeedback: 'Deadly Skewer! Bc3+ forces the Black King on f6 to move, winning the Black Rook on h8 behind it!',
            errorFeedback: 'Move your White Bishop from d4 to c3 to check f6 and skewer h8.'
          }
        ],
        summary: [
          'Pin: Lower-value piece in front, higher-value piece (King/Queen) behind—the front piece is frozen.',
          'Skewer: Higher-value piece (King/Queen) in front, another piece behind—when the front piece moves, capture behind.',
          'Only Bishops, Rooks, and Queens can create Pins and Skewers.'
        ],
        assessment: [
          {
            id: 'm4-l2-q1',
            type: 'mcq',
            prompt: 'Q1. What is an "Absolute Pin" in chess?',
            options: [
              'When a piece is pinned against its own King and is legally forbidden from moving off the line of attack',
              'When two pawns block each other',
              'When a Knight forks two Rooks',
              'When a King castles Queenside'
            ],
            correctIndex: 0,
            explanation: 'Because moving an absolutely pinned piece would expose the King to check, it is illegal to move it off the pin line.'
          },
          {
            id: 'm4-l2-q2',
            type: 'mcq',
            prompt: 'Q2. How does a Skewer differ from a Pin?',
            options: [
              'In a Skewer, the MORE valuable piece (like the King or Queen) is in front and is forced to move, exposing the piece behind it',
              'A Skewer can only be done by a Pawn',
              'A Skewer happens on the first move of the game',
              'There is no difference'
            ],
            correctIndex: 0,
            explanation: 'A Pin targets a less valuable piece in front of a more valuable one; a Skewer targets the more valuable piece in front.'
          },
          {
            id: 'm4-l2-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Pin Black’s Queen on d5 against Black’s King on g8 using your White Bishop on e2!',
            fen: '6k1/8/8/3q4/8/8/4B3/6K1 w - - 0 1',
            acceptedMoves: ['e2c4'],
            explanation: 'Moving Be2–c4 pins the Black Queen on d5 against the Black King on g8 along the a2–g8 diagonal!'
          },
          {
            id: 'm4-l2-q4',
            type: 'board-move',
            prompt: 'Q4. [Board Challenge] Skewer the Black King on e5 and Black Queen on e8 with your White Rook on a1!',
            fen: '4q3/8/8/4k3/8/8/8/R5K1 w - - 0 1',
            acceptedMoves: ['a1e1'],
            explanation: 'Ra1–e1+ checks the e5 King along the e-file and wins the e8 Queen behind it!'
          },
          {
            id: 'm4-l2-q5',
            type: 'mcq',
            prompt: 'Q5. Which of these pieces can NEVER create a Pin or a Skewer?',
            options: ['The Bishop', 'The Rook', 'The Knight', 'The Queen'],
            correctIndex: 2,
            explanation: 'Only straight-line ray pieces (Bishop, Rook, Queen) can create Pins and Skewers; Knights jump instead of sliding along lines.'
          }
        ]
      },
      {
        id: 'm4-l3',
        moduleNumber: 4,
        lessonNumber: 3,
        title: 'Discovered Attacks & Defensive Techniques',
        subtitle: 'Unleashing hidden ambushes and defending threatened pieces.',
        initialFen: '4k3/4q3/8/8/4N3/8/8/4R1K1 w - - 0 1',
        highlightSquares: ['e1', 'e4', 'f6', 'e7', 'e8'],
        intro: {
          headline: 'Discovered Attacks — The Hidden Chess Ambush',
          paragraphs: [
            'A Discovered Attack happens when you move one of your pieces out of the way to uncover a hidden line of attack from a Rook, Bishop, or Queen standing behind it!',
            'When your opponent threatens one of your pieces, use the 4 Defensive Shields: (1) Move the piece away, (2) Protect it with another piece, (3) Block the attack line, or (4) Capture the attacker.'
          ],
          keyConcepts: [
            { label: 'Discovered Attack', text: 'Moving a front blocker uncovers a hidden attack from a piece behind it.' },
            { label: 'Discovered Check', text: 'The uncovered piece behind gives Check while the front piece captures elsewhere!' },
            { label: '4 Defensive Shields', text: 'Move away, Defend/Support, Interpose/Block, or Capture the attacker.' },
            { label: 'Counter-Attack', text: 'Answer a threat by creating an even bigger threat (like Check).' }
          ]
        },
        demos: [
          {
            title: '1. Discovered Attack Winning the Queen (Nf6+!)',
            fen: '4k3/4q3/8/8/4N3/8/8/4R1K1 w - - 0 1',
            highlights: ['e1', 'e4', 'f6', 'e7'],
            explanation: 'White’s Rook on e1 sits behind White’s Knight on e4. When the Knight jumps to f6 with Check (Nf6+), it uncovers the e1 Rook’s attack on Black’s e7 Queen!'
          },
          {
            title: '2. Defending an Attacked Piece',
            fen: '6k1/8/8/3r4/3N4/8/5PPP/4R1K1 w - - 0 1',
            highlights: ['d5', 'd4', 'e1', 'd1'],
            explanation: 'Black’s d5 Rook attacks White’s d4 Knight. White can either jump the Knight away OR play Re1–d1 to defend it!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Unleash a Discovered Attack! Jump your White Knight from e4 to f6 with Check to uncover your e1 Rook’s attack on the Black Queen on e7.',
            fen: '4k3/4q3/8/8/4N3/8/8/4R1K1 w - - 0 1',
            acceptedMoves: ['e4f6'],
            hint: 'Click your White Knight on e4 and jump to f6 to check the e8 King.',
            successFeedback: 'Boom! Nf6+ checks the Black King AND uncovers your e1 Rook’s attack on the Black Queen on e7!',
            errorFeedback: 'Jump the White Knight from e4 to f6 with check.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Black’s Rook on c8 is attacking your undefended White Knight on c3! Defend your Knight by moving your White Rook from a1 to c1.',
            fen: '2r3k1/8/8/8/8/2N5/5PPP/R5K1 w - - 0 1',
            acceptedMoves: ['a1c1'],
            hint: 'Slide your White Rook from a1 to c1 to protect the c3 Knight.',
            successFeedback: 'Solid defense! Rc1 protects your Knight on c3 so Black can no longer capture it for free.',
            errorFeedback: 'Move your White Rook from a1 to c1 to defend your c3 Knight.'
          }
        ],
        summary: [
          'A Discovered Attack moves a front piece out of the way to unleash a Rook, Bishop, or Queen behind it.',
          'A Discovered Check is almost unstoppable because the opponent must answer the check first.',
          'Defend threatened pieces by Moving away, Protecting, Blocking, or Capturing the attacker.'
        ],
        assessment: [
          {
            id: 'm4-l3-q1',
            type: 'mcq',
            prompt: 'Q1. What is a "Discovered Attack" in chess?',
            options: [
              'Moving one piece out of the way to uncover a line of attack from a Rook, Bishop, or Queen standing behind it',
              'Finding a pawn on the edge of the board',
              'Promoting a pawn to a Knight',
              'Moving the same piece three times in a row'
            ],
            correctIndex: 0,
            explanation: 'A discovered attack uncovers a hidden attack from a long-range piece behind the moving piece.'
          },
          {
            id: 'm4-l3-q2',
            type: 'board-move',
            prompt: 'Q2. [Board Challenge] Unleash a Discovered Check AND capture Black’s Rook on d6 by moving your White Bishop from e5 to d6!',
            fen: '4k3/8/3r4/4B3/8/8/8/4R1K1 w - - 0 1',
            acceptedMoves: ['e5d6'],
            explanation: 'Bxd6+ captures the Black Rook on d6 while uncovering a Discovered Check from the e1 Rook against the e8 King!'
          },
          {
            id: 'm4-l3-q3',
            type: 'mcq',
            prompt: 'Q3. Which four defensive options should you check whenever an opponent threatens one of your pieces?',
            options: [
              '1. Move the piece away, 2. Defend/Protect it, 3. Block the attack line, 4. Capture the attacker',
              '1. Resign, 2. Pass, 3. Castle into check, 4. Trade Queens',
              'Only move pawns on the h-file',
              'Always move the King forward'
            ],
            correctIndex: 0,
            explanation: 'Moving away, Protecting, Blocking, or Capturing the attacker are the four core defensive techniques.'
          },
          {
            id: 'm4-l3-q4',
            type: 'board-move',
            prompt: 'Q4. [Board Challenge] Black’s Bishop on g4 is attacking your White Rook on d1! Block (interpose) the attack by moving your White Bishop from f1 to e2.',
            fen: '6k1/8/8/8/6b1/8/5PPP/3R1BK1 w - - 0 1',
            acceptedMoves: ['f1e2'],
            explanation: 'Playing Bf1–e2 steps between the g4 Bishop and d1 Rook, shielding the Rook from attack.'
          },
          {
            id: 'm4-l3-q5',
            type: 'mcq',
            prompt: 'Q5. Why is a "Discovered Check" so powerful?',
            options: [
              'Because the opponent is forced to spend their turn getting out of check while your moving piece can capture a target for free!',
              'Because it automatically ends the game',
              'Because it lets you move two Rooks at once',
              'Because it prevents promotions'
            ],
            correctIndex: 0,
            explanation: 'Since answering check is mandatory, the piece that moved to uncover the check gets a "free tempo" to attack or capture.'
          }
        ]
      }
    ]
  },

  /* ==========================================================================
     MODULE 5: BEGINNER CHESS STRATEGY
     ========================================================================== */
  {
    id: 'm5',
    number: 5,
    title: 'Module 5: Beginner Chess Strategy',
    kicker: 'Opening Principles · Piece Values & Exchanges · Basic Checkmates',
    description:
      'Master the 3 Golden Opening Principles, understand piece point values and smart trades, and execute the fundamental King + Queen and King + Rook checkmates.',
    lessons: [
      {
        id: 'm5-l1',
        moduleNumber: 5,
        lessonNumber: 1,
        title: 'The 3 Golden Opening Principles',
        subtitle: 'Control the center, develop Knights and Bishops early, and castle your King.',
        initialFen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
        highlightSquares: ['e4', 'd4', 'f3', 'c4', 'g1'],
        intro: {
          headline: 'How to Start Every Chess Game Like a Pro',
          paragraphs: [
            'You never need to memorize hundreds of moves when you follow the 3 Golden Opening Principles: (1) Control the Center with a pawn (e4 or d4), (2) Develop your Knights and Bishops toward the center, and (3) Castle early!',
            'Avoid bringing your Queen out too early in the opening—she will get chased around by enemy Knights and Bishops while your opponent develops for free.'
          ],
          keyConcepts: [
            { label: '1. Control the Center', text: 'Stake a claim on e4/d4/e5/d5 with central pawns.' },
            { label: '2. Develop Minor Pieces', text: 'Bring Knights and Bishops out on active squares before Rooks and Queen.' },
            { label: '3. Castle Early', text: 'Castle within the first 6–8 moves to keep your King safe.' },
            { label: 'No Early Queen Raids', text: 'Don’t bring your 9-point Queen out early where minor pieces can chase her.' }
          ]
        },
        demos: [
          {
            title: '1. Ideal Opening Setup: Center Pawn + Knight + Bishop + Ready to Castle',
            fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
            highlights: ['e4', 'f3', 'c4', 'e1', 'g1'],
            explanation: 'In just 3 moves (1. e4, 2. Nf3, 3. Bc4), White controlled the center, developed two pieces, and is ready to castle on Move 4!'
          },
          {
            title: '2. Why Early Queen Moves Lose Time (Nc3 Chases Qa5)',
            fen: 'rnb1kbnr/pppp1ppp/8/q3p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq - 1 3',
            highlights: ['c3', 'a5'],
            explanation: 'Black brought the Queen out early to a5, and White simply developed the Knight to c3—developing a piece AND attacking the Queen!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Follow Opening Principle #1! Stake your claim in the center by moving your White pawn from e2 to e4.',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            acceptedMoves: ['e2e4', 'd2d4'],
            hint: 'Advance your central pawn from e2 to e4 (or d2 to d4).',
            successFeedback: 'Classic opening! Controlling the center AND opening diagonals for your Bishop and Queen.',
            errorFeedback: 'Play a central pawn move: e2 to e4 (or d2 to d4).'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Black brought the Queen out way too early to h4! Develop your White Knight from g1 to f3 to attack the Queen and develop a piece at the same time.',
            fen: 'rnb1kbnr/pppp1ppp/8/4p3/4P2q/2N5/PPPP1PPP/R1BQKBNR w KQkq - 2 3',
            acceptedMoves: ['g1f3'],
            hint: 'Jump your White Knight from g1 to f3 to attack the Black Queen on h4.',
            successFeedback: 'Smart punishment! Nf3 develops your Knight toward the center and forces Black’s Queen to waste a turn retreating.',
            errorFeedback: 'Move the White Knight from g1 to f3 to attack the Black Queen on h4.'
          }
        ],
        summary: [
          'Golden Rule 1: Control the center (d4, e4, d5, e5) with pawns.',
          'Golden Rule 2: Develop Knights and Bishops once each before moving the same piece twice.',
          'Golden Rule 3: Castle early and avoid bringing your Queen out prematurely.'
        ],
        assessment: [
          {
            id: 'm5-l1-q1',
            type: 'mcq',
            prompt: 'Q1. What are the 3 Golden Opening Principles in chess?',
            options: [
              '1. Control the center, 2. Develop Knights and Bishops early, 3. Castle your King to safety',
              '1. Move corner pawns a4/h4, 2. Bring the Queen out on move 2, 3. Leave the King in the center',
              '1. Only move Rooks, 2. Never move central pawns, 3. Trade your Queen early',
              '1. Move the same Knight 5 times, 2. Advance the King to rank 4, 3. Pass turns'
            ],
            correctIndex: 0,
            explanation: 'Center control, minor-piece development, and early castling form the foundation of strong opening play.'
          },
          {
            id: 'm5-l1-q2',
            type: 'mcq',
            prompt: 'Q2. Why is it usually bad strategy to bring your Queen out into the middle of the board in the first 2 or 3 moves?',
            options: [
              'Enemy Knights and Bishops can develop while attacking your 9-point Queen, forcing you to waste turns retreating',
              'It is illegal to move the Queen before move 10',
              'The Queen loses half her movement power',
              'It prevents pawns from promoting'
            ],
            correctIndex: 0,
            explanation: 'Because the Queen is worth 9 points, she must retreat whenever attacked by a 1-point pawn or 3-point minor piece.'
          },
          {
            id: 'm5-l1-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Complete your opening setup by Castling Kingside (O-O)!',
            fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
            acceptedMoves: ['e1g1'],
            explanation: 'Castling Kingside (O-O) tucks the King to g1 and brings the h1 Rook into the game on f1.'
          },
          {
            id: 'm5-l1-q4',
            type: 'mcq',
            prompt: 'Q4. Which pieces should you normally develop first after playing a central pawn move?',
            options: [
              'Knights and Bishops (minor pieces)',
              'Rooks on a1 and h1',
              'The King',
              'All 8 pawns before any piece'
            ],
            correctIndex: 0,
            explanation: 'Knights and Bishops can jump into active central posts immediately in 1 move.'
          },
          {
            id: 'm5-l1-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Develop your White Knight from g1 to f3 to attack Black’s undefended e5 pawn!',
            fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
            acceptedMoves: ['g1f3'],
            explanation: 'Playing 2. Nf3 develops a Knight toward the center, attacks e5, and prepares Kingside castling.'
          }
        ]
      },
      {
        id: 'm5-l2',
        moduleNumber: 5,
        lessonNumber: 2,
        title: 'Piece Point Values & Smart Exchanges',
        subtitle: 'Evaluating trades (1, 3, 3, 5, 9) and winning the material battle.',
        initialFen: '6k1/8/8/3r4/8/2N5/8/6K1 w - - 0 1',
        highlightSquares: ['c3', 'd5'],
        intro: {
          headline: 'Chess Math Made Simple — Piece Values & Smart Trades',
          paragraphs: [
            'Every chess piece has a point value to help you decide when a trade (exchange) is good for you: Pawn = 1, Knight = 3, Bishop = 3, Rook = 5, Queen = 9, and King = Priceless.',
            'Simple trading rule: Trading equal pieces (like 3 for 3) is an Even Trade; capturing a higher-value piece for a lower one (like winning a 5-point Rook for a 3-point Bishop) wins "The Exchange" (+2 points)!'
          ],
          keyConcepts: [
            { label: 'Pawn = 1 Point', text: 'Basic unit of chess material.' },
            { label: 'Knight & Bishop = 3 Points', text: 'Minor pieces—trading a Knight for a Bishop is an even 3-for-3 exchange.' },
            { label: 'Rook = 5 · Queen = 9', text: 'Major pieces—winning a 5-pt Rook for a 3-pt Knight/Bishop gains +2 points!' },
            { label: 'Trade When Ahead', text: 'When you are ahead in material, equal piece trades simplify to an easy endgame win.' }
          ]
        },
        demos: [
          {
            title: '1. Winning the Exchange: 3-Point Knight Captures 5-Point Rook (+2 Gain)',
            fen: '6k1/8/3p4/3r4/8/2N5/8/6K1 w - - 0 1',
            highlights: ['c3', 'd5', 'd6'],
            explanation: 'Even though Black’s d5 Rook is defended by the d6 pawn, capturing it with your 3-point Knight (Nxd5, cxd5) trades 3 points for 5 points—a +2 point victory!'
          },
          {
            title: '2. Bad Trade to Avoid: Never Trade a 5-Point Rook for a 3-Point Knight + Pawn Defense',
            fen: '6k1/8/2p5/3n4/8/8/8/3R2K1 w - - 0 1',
            highlights: ['d1', 'd5', 'c6'],
            explanation: 'Here Black’s 3-point Knight on d5 is defended by the c6 pawn. If White played Rxd5? cxd5, White would lose a 5-point Rook for a 3-point Knight (-2 points)!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Win the Exchange (+2 points)! Capture Black’s 5-point Rook on d5 using your 3-point White Knight on c3.',
            fen: '6k1/8/2p5/3r4/8/2N5/8/6K1 w - - 0 1',
            acceptedMoves: ['c3d5'],
            hint: 'Click your 3-point White Knight on c3 and capture the 5-point Black Rook on d5.',
            successFeedback: '⇄ Smart Exchange! You traded a 3-point Knight to eliminate Black’s 5-point Rook (+2 material advantage).',
            errorFeedback: 'Use your White Knight on c3 to capture the Black Rook on d5.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Capture Black’s 9-point Queen on e5 using your 5-point White Rook on e1!',
            fen: '6k1/8/3p4/4q3/8/8/5PPP/4R1K1 w - - 0 1',
            acceptedMoves: ['e1e5'],
            hint: 'Slide your 5-point White Rook from e1 to capture the 9-point Black Queen on e5.',
            successFeedback: '⚔ Huge material gain! Trading a 5-point Rook for a 9-point Queen wins +4 points of material.',
            errorFeedback: 'Move the White Rook from e1 to capture the Black Queen on e5.'
          }
        ],
        summary: [
          'Piece values: Pawn = 1, Knight = 3, Bishop = 3, Rook = 5, Queen = 9, King = Priceless.',
          'Winning a 5-point Rook for a 3-point Knight or Bishop is called "Winning the Exchange" (+2 points).',
          'Before capturing a defended piece, compare its point value against the piece you will lose.'
        ],
        assessment: [
          {
            id: 'm5-l2-q1',
            type: 'mcq',
            prompt: 'Q1. What is the correct standard point value list from lowest to highest?',
            options: [
              'Pawn (1) · Knight (3) · Bishop (3) · Rook (5) · Queen (9)',
              'Pawn (2) · Bishop (4) · Rook (4) · Knight (7) · Queen (10)',
              'All pieces are worth 1 point',
              'Pawn (1) · Rook (3) · Knight (5) · Queen (6)'
            ],
            correctIndex: 0,
            explanation: 'Standard values: Pawn = 1, Knight = 3, Bishop = 3, Rook = 5, Queen = 9.'
          },
          {
            id: 'm5-l2-q2',
            type: 'mcq',
            prompt: 'Q2. If you trade your 3-point Bishop to capture your opponent’s 5-point Rook (and they recapture your Bishop), how many net points did you gain?',
            options: [
              'You gained +2 points ("Winning the Exchange")',
              'You lost -2 points',
              '0 points (even trade)',
              'You gained +5 points'
            ],
            correctIndex: 0,
            explanation: '5 points gained minus 3 points lost = +2 net material advantage.'
          },
          {
            id: 'm5-l2-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Black’s 9-point Queen on f6 is attacked by your 3-point Bishop on b2! Capture the Queen for a massive material win!',
            fen: '6k1/6p1/5q2/8/8/8/1B6/6K1 w - - 0 1',
            acceptedMoves: ['b2f6'],
            explanation: 'Bxf6 trades a 3-point Bishop for a 9-point Queen—a winning +6 point gain!'
          },
          {
            id: 'm5-l2-q4',
            type: 'mcq',
            prompt: 'Q4. When is trading pieces of EQUAL value (like trading Queens or trading Rooks) a strong strategic choice?',
            options: [
              'When you are already ahead in material and want to simplify into an easy winning endgame',
              'When you are down a full Rook and have no pieces left',
              'Never trade equal pieces',
              'Only on move 1'
            ],
            correctIndex: 0,
            explanation: 'Trading equal pieces when you are ahead in material removes your opponent’s counter-attacking chances.'
          },
          {
            id: 'm5-l2-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Use your 1-point White pawn on e4 to capture Black’s 3-point Knight on d5!',
            fen: '6k1/8/2p5/3n4/4P3/8/8/6K1 w - - 0 1',
            acceptedMoves: ['e4d5'],
            explanation: 'Capturing exd5 trades a 1-point pawn for a 3-point Knight (+2 net points).'
          }
        ]
      },
      {
        id: 'm5-l3',
        moduleNumber: 5,
        lessonNumber: 3,
        title: 'Basic Endgames: King + Queen & King + Rook Mates',
        subtitle: 'Using your King and major piece together to force Checkmate on the edge.',
        initialFen: '6k1/8/6K1/8/8/8/8/1Q6 w - - 0 1',
        highlightSquares: ['b1', 'b8', 'g6', 'g8'],
        intro: {
          headline: 'Finishing the Game — King + Queen & King + Rook Checkmates',
          paragraphs: [
            'A lone Queen or lone Rook cannot checkmate a bare enemy King in the middle of the board by itself—you must drive the enemy King to the edge of the board (Rank 8, Rank 1, File a, or File h) AND bring your own King to help!',
            'Once your King stands opposite the enemy King ("King Opposition" on g6 vs g8), your Queen or Rook delivers the final checkmate blow along the edge.'
          ],
          keyConcepts: [
            { label: 'Drive to the Edge', text: 'Use your Queen or Rook to shrink the enemy King’s box toward a border.' },
            { label: 'Bring Your King', text: 'Walk your King to the 6th rank to take away the enemy King’s escape squares.' },
            { label: 'Queen Kiss-of-Death Mate', text: 'Queen steps right in front of the enemy King (e.g., Qg7#), protected by your King!' },
            { label: 'Rook Edge Mate', text: 'While your King guards the 7th rank, your Rook checks along the 8th rank (Rb8#).' }
          ]
        },
        demos: [
          {
            title: '1. King + Queen "Kiss of Death" Checkmate (Qg7#)',
            fen: '6k1/6Q1/6K1/8/8/8/8/8 b - - 1 1',
            highlights: ['g7', 'g6', 'g8'],
            explanation: 'White’s Queen on g7 checks the Black King on g8 from right in front, and White’s King on g6 protects the Queen so the Black King cannot capture her—Checkmate!'
          },
          {
            title: '2. King + Rook Edge Checkmate (Rb8#)',
            fen: '1R4k1/8/6K1/8/8/8/8/8 b - - 1 1',
            highlights: ['b8', 'g6', 'g8', 'f7', 'g7', 'h7'],
            explanation: 'White’s King on g6 guards the three escape squares f7, g7, and h7, while the White Rook on b8 checks along Rank 8—Checkmate!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Deliver the King + Queen Checkmate in 1 move! (Either play Qb8# along the back rank or Qg7# right in front of the Black King.)',
            fen: '6k1/8/6K1/8/8/8/6Q1/8 w - - 0 1',
            acceptedMoves: ['g2g7', 'g2a8', 'g2b7'],
            hint: 'Move your White Queen on g2 straight up to g7 (protected by your King on g6)!',
            successFeedback: '👑 CHECKMATE! Qg7# is the classic Queen + King checkmate—your g6 King protects the Queen on g7.',
            errorFeedback: 'Move your White Queen from g2 to g7 to deliver checkmate.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Your White King on g6 guards f7, g7, and h7! Deliver the King + Rook Checkmate with your White Rook on b1.',
            fen: '6k1/8/6K1/8/8/8/8/1R6 w - - 0 1',
            acceptedMoves: ['b1b8'],
            hint: 'Slide your White Rook from b1 straight up to b8 on the 8th rank.',
            successFeedback: '👑 CHECKMATE! Rb8# finishes the King + Rook endgame cleanly.',
            errorFeedback: 'Move the White Rook from b1 to b8 to deliver checkmate.'
          }
        ],
        summary: [
          'To checkmate a lone enemy King with a Queen or Rook, drive the enemy King to the edge of the board.',
          'Always bring your own King up to help guard the enemy King’s escape squares.',
          'Watch out for Stalemate when trapping a lone King with a Queen—make sure the final blow gives Check!'
        ],
        assessment: [
          {
            id: 'm5-l3-q1',
            type: 'mcq',
            prompt: 'Q1. Why do you need to bring your own King to help in a King + Rook vs lone King endgame?',
            options: [
              'Because a lone Rook cannot control both the enemy King’s rank and escape squares by itself—your King must guard the escape squares!',
              'Because Rooks cannot move in the endgame',
              'Because your King can jump over the Rook',
              'Because only Kings can give check'
            ],
            correctIndex: 0,
            explanation: 'Your King stands opposite the enemy King to block the escape rank while your Rook checks along the edge.'
          },
          {
            id: 'm5-l3-q2',
            type: 'board-move',
            prompt: 'Q2. [Board Challenge] Deliver Checkmate in 1 move in this King + Rook endgame!',
            fen: '3k4/8/3K4/8/8/8/8/7R w - - 0 1',
            acceptedMoves: ['h1h8'],
            explanation: 'With the White King on d6 guarding c7, d7, and e7, moving Rh1–h8# delivers Checkmate along Rank 8!'
          },
          {
            id: 'm5-l3-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Deliver the "Kiss of Death" Queen Checkmate on e7 (protected by your White King on e6)!',
            fen: '4k3/8/4K3/8/8/1Q6/8/8 w - - 0 1',
            acceptedMoves: ['b3e6', 'b3e7', 'b3b8'],
            explanation: 'Moving Qb3–e7# (or Qb8#) checkmates the Black King on e8 with the support of the e6 King!'
          },
          {
            id: 'm5-l3-q4',
            type: 'mcq',
            prompt: 'Q4. Where on the chessboard must you drive a lone enemy King to checkmate it with King + Rook?',
            options: [
              'To one of the 4 edges of the board (Rank 1, Rank 8, File a, or File h)',
              'To the exact center square e4',
              'To your own starting square e1',
              'Into the middle of the 5th rank'
            ],
            correctIndex: 0,
            explanation: 'Checkmate with King + Rook requires trapping the enemy King along one of the board’s 4 outer edges.'
          },
          {
            id: 'm5-l3-q5',
            type: 'mcq',
            prompt: 'Q5. What common mistake must you avoid when closing in on a lone enemy King with a Queen?',
            options: [
              'Accidentally cutting off every move without giving check, causing a Stalemate draw!',
              'Promoting the Queen into a Pawn',
              'Moving the Queen diagonally',
              'Checking the enemy King'
            ],
            correctIndex: 0,
            explanation: 'Always leave the lone enemy King at least one breathing square until you are ready to deliver the final Checkmate.'
          }
        ]
      }
    ]
  },

  /* ==========================================================================
     MODULE 6: BEGINNER PRACTICE & GUIDED MINI-GAME
     ========================================================================== */
  {
    id: 'm6',
    number: 6,
    title: 'Module 6: Beginner Practice & Guided Mini-Game',
    kicker: 'C-C-T Checklist · Tactical Puzzles · Guided Mini-Game vs Coach AI',
    description:
      'Put everything together: use the Grandmaster C-C-T Checklist (Checks, Captures, Threats) to solve tactical puzzles and play a live multi-move Guided Mini-Game against the Coach AI.',
    lessons: [
      {
        id: 'm6-l1',
        moduleNumber: 6,
        lessonNumber: 1,
        title: 'Tactical Puzzle Arena: Checks, Captures & Mates',
        subtitle: 'Applying the C-C-T Checklist to spot winning moves in real game positions.',
        initialFen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 2 3',
        highlightSquares: ['c4', 'h5', 'f7'],
        intro: {
          headline: 'The Grandmaster C-C-T Checklist on Every Turn',
          paragraphs: [
            'Before every move you play, scan the board in this exact order—C-C-T: (1) Checks & Checkmates, (2) Captures & Hanging Pieces, and (3) Tactical Threats (Forks, Pins, Skewers).',
            'When two of your pieces aim at the same square next to the enemy King (like a Queen + Bishop battery aiming at f7), look for an immediate supported Checkmate!'
          ],
          keyConcepts: [
            { label: '1. Checks First', text: 'Look at every check—does one of them deliver Checkmate or win a piece?' },
            { label: '2. Captures Next', text: 'Are any enemy pieces undefended (hanging) or worth more than your attacker?' },
            { label: '3. Threats', text: 'Can you play a Fork, Pin, Skewer, or Discovered Attack?' },
            { label: 'Queen + Bishop Battery', text: 'When your Queen gets support on an adjacent square to the King, it’s Checkmate!' }
          ]
        },
        demos: [
          {
            title: '1. Scholar’s Mate Battery on f7 (Qxf7#)',
            fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 2 3',
            highlights: ['h5', 'c4', 'f7'],
            explanation: 'Both White’s c4 Bishop and h5 Queen target f7. When the Queen captures on f7 (Qxf7#), the Bishop protects her so the Black King cannot capture back—Checkmate!'
          },
          {
            title: '2. Back-Rank Checkmate with Rook Capture (Rxe8#)',
            fen: '4r1k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1',
            highlights: ['e1', 'e8', 'g8'],
            explanation: 'Capturing Black’s undefended Rook on e8 with Rxe8# simultaneously wins a Rook and checkmates the Black King!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Both your Bishop on c4 and Queen on h5 target f7! Deliver Checkmate in 1 move!',
            fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 2 3',
            acceptedMoves: ['h5f7'],
            hint: 'Capture the pawn on f7 with your White Queen on h5 (protected by your Bishop on c4).',
            successFeedback: '👑 CHECKMATE! Qxf7# is the classic Scholar’s Mate pattern—your Bishop on c4 protects the Queen!',
            errorFeedback: 'Use your White Queen on h5 to capture on f7 for Checkmate.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Apply the C-C-T checklist! Black’s Queen on d7 and King on e8 are lined up on the a4–e8 diagonal. Play the winning Bishop Pin!',
            fen: '4k3/3q4/8/8/2B5/8/8/4K3 w - - 0 1',
            acceptedMoves: ['c4b5'],
            hint: 'Move the White Bishop from c4 to b5 along the b5–e8 diagonal.',
            successFeedback: 'Deadly Absolute Pin! Bb5 pins the Black Queen on d7 directly against the Black King on e8.',
            errorFeedback: 'Move the White Bishop from c4 to b5 to pin the Black Queen on d7 against the Black King on e8.'
          }
        ],
        summary: [
          'Use the C-C-T checklist on every turn: (1) Checks & Mates, (2) Captures & Hanging Pieces, (3) Tactical Threats.',
          'When two of your pieces attack a square next to the enemy King, look for a supported Checkmate.',
          'Always verify whether an attacked square is defended before capturing.'
        ],
        assessment: [
          {
            id: 'm6-l1-q1',
            type: 'board-move',
            prompt: 'Q1. [Board Puzzle] Find the Checkmate in 1 move for White!',
            fen: '6k1/5ppp/8/8/8/8/5PPP/1Q4K1 w - - 0 1',
            acceptedMoves: ['b1b8'],
            explanation: 'Moving the White Queen from b1 to b8 delivers a Back-Rank Checkmate against the Black King on g8.'
          },
          {
            id: 'm6-l1-q2',
            type: 'board-move',
            prompt: 'Q2. [Board Puzzle] Identify and capture the undefended hanging Black Knight!',
            fen: '4k3/5p2/8/3n4/2B5/8/8/4K3 w - - 0 1',
            acceptedMoves: ['c4d5'],
            explanation: 'Bxd5 captures the completely undefended Black Knight in the center for free!'
          },
          {
            id: 'm6-l1-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Puzzle] Find the Knight Fork that attacks Black’s King and Rook at the same time!',
            fen: '2r3k1/8/8/3N4/8/8/8/6K1 w - - 0 1',
            acceptedMoves: ['d5e7'],
            explanation: 'Jumping the Knight from d5 to e7 gives Check to the Black King on g8 and simultaneously forks the Black Rook on c8!'
          },
          {
            id: 'm6-l1-q4',
            type: 'board-move',
            prompt: 'Q4. [Board Puzzle] Deliver the "Arabian Mate" in 1 move! Notice how your White Knight on f6 protects h7 AND guards g8!',
            fen: '7k/2R5/5N2/8/8/8/8/6K1 w - - 0 1',
            acceptedMoves: ['c7h7'],
            explanation: 'Moving the White Rook from c7 to h7 delivers Checkmate because the Knight on f6 protects h7 and guards g8!'
          },
          {
            id: 'm6-l1-q5',
            type: 'mcq',
            prompt: 'Q5. In what order should you scan tactical possibilities on your turn using the C-C-T checklist?',
            options: [
              '1. Checks, 2. Captures, 3. Threats',
              '1. Castling, 2. Corners, 3. Time',
              '1. Retreats, 2. Pawns, 3. Endgames',
              '1. Random moves, 2. Queen moves, 3. King moves'
            ],
            correctIndex: 0,
            explanation: 'Always check the most forcing moves first: Checks (and Mates), then Captures, then Threats.'
          }
        ]
      },
      {
        id: 'm6-l2',
        moduleNumber: 6,
        lessonNumber: 2,
        title: 'Guided Mini-Game vs Coach AI & Endgame Mastery',
        subtitle: 'Play a multi-move guided mini-game against the Coach AI with live tutor coaching.',
        initialFen: 'r2qk2r/ppp2ppp/2np4/4p3/2B1P1b1/5N2/PPPP1PPP/RNBQ1RK1 w kq - 2 6',
        highlightSquares: ['c4', 'f7', 'd1'],
        intro: {
          headline: 'Graduation Challenge: Guided Mini-Game vs Coach AI!',
          paragraphs: [
            'In this final Guided Mini-Game, you will play a 3-move winning combination against the Academy Coach AI—and the Coach AI will automatically make its reply move on the board after each of your moves!',
            'You controlled the center, developed your Knight and Bishop, and castled early, while Black left the King uncastled on e8. Use Checks and Discovered Attacks to win material!'
          ],
          keyConcepts: [
            { label: 'Forcing Combination', text: 'Chain together Checks and Captures where the opponent’s reply is forced.' },
            { label: 'Live Coach AI Replies', text: 'After you play the right move, the Coach AI automatically responds on the board!' },
            { label: 'Target f7 Weakness', text: 'Uncastled Kings are vulnerable to tactical strikes on f7.' },
            { label: 'Academy Graduation', text: 'Passing this final 10-mark test (10 Qs) completes all 18 Knightfall Academy lessons!' }
          ]
        },
        demos: [
          {
            title: '1. Turn 1: The Tactical Strike on f7 (Bxf7+!)',
            fen: 'r2qk2r/ppp2ppp/2np4/4p3/2B1P1b1/5N2/PPPP1PPP/RNBQ1RK1 w kq - 2 6',
            highlights: ['c4', 'f7', 'g4'],
            explanation: 'Black’s Bishop on g4 is undefended! Playing Bxf7+ forces the Black King to capture on f7, walking right into a Knight Discovered Check!'
          },
          {
            title: '2. Turn 2: Discovered Check + Uncovering Queen Attack on g4 (Nxe5+!)',
            fen: 'r2q3r/ppp2kpp/2np4/4p3/4P1b1/5N2/PPPP1PPP/RNBQ1RK1 w - - 0 7',
            highlights: ['f3', 'e5', 'f7', 'd1', 'g4'],
            explanation: 'After Black’s King captures on f7, White leaps the f3 Knight to e5 with Check—uncovering the d1 Queen’s diagonal attack on the g4 Bishop!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Mini-Game Move 1 of 3: Strike Black’s weak f7 square with Check using your White Bishop on c4! (Coach AI will reply automatically.)',
            fen: 'r2qk2r/ppp2ppp/2np4/4p3/2B1P1b1/5N2/PPPP1PPP/RNBQ1RK1 w kq - 2 6',
            acceptedMoves: ['c4f7'],
            aiReply: { from: 'e8', to: 'f7', note: 'Coach AI played Kxf7 to answer your check—now look at your f3 Knight and e5 pawn!' },
            hint: 'Capture the pawn on f7 with your White Bishop on c4 to give Check to the Black King.',
            successFeedback: '⚡ Great strike! Bxf7+ forced the Coach AI’s King onto f7 (Kxf7). Now click "Next Practice Challenge" for Move 2!',
            errorFeedback: 'Use your White Bishop on c4 to capture on f7 with Check (Bxf7+).'
          },
          {
            type: 'move',
            prompt: 'Mini-Game Move 2 of 3: The Coach AI played Kxf7! Now leap your White Knight from f3 to capture the e5 pawn with Check (uncovering your Queen’s attack on g4)!',
            fen: 'r2q3r/ppp2kpp/2np4/4p3/4P1b1/5N2/PPPP1PPP/RNBQ1RK1 w - - 0 7',
            acceptedMoves: ['f3e5'],
            aiReply: { from: 'f7', to: 'g8', note: 'Coach AI retreated the King to g8—now your Queen on d1 has a clear shot at the undefended Bishop on g4!' },
            hint: 'Click your White Knight on f3 and capture the Black pawn on e5 to give Check.',
            successFeedback: '🔱 Brilliant double attack! Nxe5+ checked the Black King AND uncovered your Queen’s attack on g4. Click "Next Practice Challenge" for Move 3!',
            errorFeedback: 'Click your White Knight on f3 and capture the Black pawn on e5 with Check.'
          },
          {
            type: 'move',
            prompt: 'Mini-Game Move 3 of 3: The Coach AI retreated to g8! Finish your winning combination by capturing the hanging Black Bishop on g4 with your White Queen on d1!',
            fen: 'r2q2kr/ppp3pp/2np4/4N3/4P1b1/8/PPPP1PPP/RNBQ1RK1 w - - 1 8',
            acceptedMoves: ['d1g4'],
            hint: 'Use your White Queen on d1 to capture the undefended Black Bishop on g4.',
            successFeedback: '🏆 Mini-Game Victory! You won two full pawns, kept your extra piece, and shattered Black’s King shield. You are ready for the Final 10-Mark Test!',
            errorFeedback: 'Click your White Queen on d1 and capture the Black Bishop on g4.'
          }
        ],
        summary: [
          'Combine opening development with forcing tactical strikes (Checks, Forks, and Discovered Attacks).',
          'Always calculate your opponent’s forced reply after a Check before starting a combination.',
          'Complete the final 10-mark graduation test (10 Qs) below to master all 6 Knightfall Academy modules!'
        ],
        assessment: [
          {
            id: 'm6-l2-q1',
            type: 'board-move',
            prompt: 'Q1. [Final Graduation Challenge] Deliver Checkmate in 1 move using your Queen on h5 and Bishop on d3 battery!',
            fen: 'r1bq1rk1/ppp2ppp/2n5/3np2Q/8/3B4/PPP2PPP/RNB2RK1 w - - 0 8',
            acceptedMoves: ['h5h7'],
            explanation: 'Capturing on h7 with the White Queen (Qxh7#) is Checkmate because the White Bishop on d3 protects the Queen on h7!'
          },
          {
            id: 'm6-l2-q2',
            type: 'board-move',
            prompt: 'Q2. [Final Graduation Challenge] Capture Black’s Queen on e7 with Check using your White Rook on e1!',
            fen: '4k3/4q3/8/8/8/8/5PPP/4R1K1 w - - 0 1',
            acceptedMoves: ['e1e7'],
            explanation: 'Capturing the Black Queen directly on e7 with Check (Rxe7+) wins the Queen cleanly!'
          },
          {
            id: 'm6-l2-q3',
            type: 'board-move',
            prompt: 'Q3. [Final Graduation Challenge] Execute a Royal Knight Fork checking Black’s King on e8 and attacking Black’s Queen on c6!',
            fen: '4k3/8/2q5/5N2/8/8/8/4K3 w - - 0 1',
            acceptedMoves: ['f5e7', 'f5d4'],
            explanation: 'Jumping the Knight from f5 to e7 gives a Royal Fork checking e8 and attacking the c6 Queen!'
          },
          {
            id: 'm6-l2-q4',
            type: 'board-move',
            prompt: 'Q4. [Final Graduation Challenge] Deliver a Back-Rank Checkmate in 1 move with your White Rook on a1!',
            fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
            acceptedMoves: ['a1a8'],
            explanation: 'Moving the White Rook from a1 to a8 delivers Back-Rank Checkmate against the trapped Black King on g8.'
          },
          {
            id: 'm6-l2-q5',
            type: 'mcq',
            prompt: 'Q5. What is the best way to keep improving after every real game you play?',
            options: [
              'Play against calibrated AI rivals in Play Arena and inspect your moves in Analysis Studio to learn from turning points',
              'Never castle your King in real games',
              'Only move your pawns for the first 15 moves',
              'Bring your Queen out on Move 1 every game'
            ],
            correctIndex: 0,
            explanation: 'Combining live games in the Play Arena with post-game review in the Analysis Studio is the fastest path to chess mastery!'
          },
          {
            id: 'm6-l2-q6',
            type: 'board-square',
            prompt: 'Q6. [Board Challenge] Click the undefended (hanging) Black Bishop on the chessboard that White’s Queen on d1 can capture for free!',
            fen: 'r2q2kr/ppp3pp/2np4/4N3/4P1b1/8/PPPP1PPP/RNBQ1RK1 w - - 1 8',
            targetSquares: ['g4'],
            explanation: 'The Black Bishop on g4 is completely undefended and directly in the line of sight of White’s Queen on d1!'
          },
          {
            id: 'm6-l2-q7',
            type: 'board-move',
            prompt: 'Q7. [Board Challenge] Pin Black’s Rook on d7 against the Black King on e8 by moving your White Bishop on c4!',
            fen: '4k3/3r4/8/8/2B5/8/8/4K3 w - - 0 1',
            acceptedMoves: ['c4b5'],
            explanation: 'Moving the White Bishop from c4 to b5 creates an Absolute Pin on the d7 Rook against the e8 King!'
          },
          {
            id: 'm6-l2-q8',
            type: 'board-move',
            prompt: 'Q8. [Board Challenge] Advance your passed White pawn on d7 to d8 to promote it into a brand-new Queen with Check!',
            fen: '6k1/3P4/8/8/8/8/8/6K1 w - - 0 1',
            acceptedMoves: ['d7d8q', 'd7d8'],
            explanation: 'Pushing d7–d8=Q+ promotes your 1-point pawn into a 9-point Queen with Check!'
          },
          {
            id: 'm6-l2-q9',
            type: 'board-move',
            prompt: 'Q9. [Board Challenge] White’s King on e6 stands directly opposite Black’s King on e8 (Opposition). Deliver the King + Rook Box Checkmate in 1 move!',
            fen: '4k3/8/4K3/8/8/8/8/R7 w - - 0 1',
            acceptedMoves: ['a1a8'],
            explanation: 'Ra8# is Checkmate because the White King on e6 guards d7, e7, and f7 while the Rook sweeps the 8th rank!'
          },
          {
            id: 'm6-l2-q10',
            type: 'mcq',
            prompt: 'Q10. Which three Golden Opening Principles should guide your first 8–10 moves in every game?',
            options: [
              '1. Control the center (e4/d4/e5/d5), 2. Develop Knights & Bishops early, 3. Castle your King to safety',
              '1. Push corner pawns, 2. Move the same piece 5 times, 3. Leave the King in the center',
              '1. Trade your Queen for a Bishop, 2. Never move Knights, 3. Only move rooks',
              '1. Bring the King to the 4th rank, 2. Block your Bishops, 3. Ignore enemy checks'
            ],
            correctIndex: 0,
            explanation: 'Controlling the center, developing minor pieces quickly, and castling early give you a safe, powerful position in every game!'
          }
        ]
      }
    ]
  }
];
