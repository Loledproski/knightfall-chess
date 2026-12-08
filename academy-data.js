// Knightfall Chess Academy — Complete 6-Module, 18-Lesson Interactive Curriculum & 5-Mark Assessments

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
      'Discover what chess is, the ultimate objective of the game, how the 64-square board is organized with files and ranks, how White and Black set up their armies, and how turns work.',
    lessons: [
      {
        id: 'm1-l1',
        moduleNumber: 1,
        lessonNumber: 1,
        title: 'The Chessboard: Files, Ranks & Squares',
        subtitle: 'What is chess, the objective of the game, and navigating the 64 squares.',
        initialFen: '4k3/8/8/3Q4/4P3/8/8/4K3 w - - 0 1',
        highlightSquares: ['d4', 'e4', 'd5', 'e5', 'h1'],
        intro: {
          headline: 'Welcome to Chess — A Battle of Strategy on 64 Squares',
          paragraphs: [
            'Chess is a two-player strategy board game played between White and Black. There is zero luck or dice in chess—every move is pure skill and planning. The ultimate objective of chess is to trap the opponent’s King so it cannot escape (called Checkmate).',
            'The chessboard is a grid of 64 alternating light and dark squares (8 columns by 8 rows). Before setting up any pieces, always make sure the bottom-right corner square (h1 for White) is a light square—"White on the right!"',
            'Every square has a two-character address made of a letter and a number: vertical columns are called Files (lettered a through h from left to right), and horizontal rows are called Ranks (numbered 1 through 8 from bottom to top).'
          ],
          keyConcepts: [
            { label: 'Objective of Chess', text: 'Trap the opponent’s King in Checkmate—you never actually remove the King from the board.' },
            { label: 'Files (Columns a–h)', text: 'Vertical columns running up and down the board, labeled a, b, c, d, e, f, g, and h.' },
            { label: 'Ranks (Rows 1–8)', text: 'Horizontal rows running left to right, numbered 1 (White’s home row) up to 8 (Black’s home row).' },
            { label: 'Square Coordinates', text: 'Combine the file letter first and rank number second—for example, e4 is file e, rank 4.' }
          ]
        },
        demos: [
          {
            title: '1. The E-File (Vertical Column)',
            fen: '4k3/8/8/8/8/8/8/4K3 w - - 0 1',
            highlights: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8'],
            explanation: 'Notice all 8 highlighted squares running straight up from e1 to e8. Together they form the "e-file". White’s King starts on e1 and Black’s King starts on e8.'
          },
          {
            title: '2. The 4th Rank (Horizontal Row)',
            fen: '4k3/8/8/8/8/8/8/4K3 w - - 0 1',
            highlights: ['a4', 'b4', 'c4', 'd4', 'e4', 'f4', 'g4', 'h4'],
            explanation: 'These 8 horizontal squares running across the middle of the board form the "4th rank": a4, b4, c4, d4, e4, f4, g4, and h4.'
          },
          {
            title: '3. The 4 Central Squares & "White on the Right"',
            fen: '4k3/8/8/8/8/8/8/4K3 w - - 0 1',
            highlights: ['d4', 'e4', 'd5', 'e5', 'h1'],
            explanation: 'The squares d4, e4, d5, and e5 form the center of the chessboard—the most important territory in the game. Also notice h1 in the bottom-right corner is a light square!'
          }
        ],
        practice: [
          {
            type: 'click-square',
            prompt: 'Practice 1 of 2: Click on the central square "e4" (file e, rank 4) on the chessboard.',
            fen: '8/8/8/8/8/8/8/8 w - - 0 1',
            targetSquares: ['e4'],
            hint: 'Look along the bottom edge for column letter "e", then count 4 rows up to row "4".',
            successFeedback: 'Spot on! Square e4 is at the intersection of the e-file and the 4th rank—one of the four central squares.',
            errorFeedback: 'Not quite that square. Find the letter "e" along the bottom file labels and follow it up to row number "4" on the left.'
          },
          {
            type: 'click-square',
            prompt: 'Practice 2 of 2: Click on the bottom-right corner square "h1" ("White on the right").',
            fen: '8/8/8/8/8/8/8/8 w - - 0 1',
            targetSquares: ['h1'],
            hint: 'File "h" is the rightmost column, and Rank "1" is the very bottom row.',
            successFeedback: 'Excellent! Square h1 is the bottom-right corner for White, and it must always be a light square.',
            errorFeedback: 'Look at the bottom-right corner of the board where file "h" meets rank "1".'
          }
        ],
        summary: [
          'Chess is a zero-luck battle between White and Black where the goal is to checkmate the opponent’s King.',
          'The board has 64 alternating light and dark squares with a light square in each player’s bottom-right corner (h1 and a8).',
          'Vertical columns are Files (a–h) and horizontal rows are Ranks (1–8). Every square is named File + Rank (like e4).'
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
              'To have more pieces left when 20 moves are finished'
            ],
            correctIndex: 0,
            explanation: 'Chess is won by delivering Checkmate—putting the opponent’s King under attack with no legal way to escape.'
          },
          {
            id: 'm1-l1-q2',
            type: 'mcq',
            prompt: 'Q2. On a chessboard, what are "Files" and "Ranks"?',
            options: [
              'Files are vertical columns (a–h) and Ranks are horizontal rows (1–8)',
              'Files are horizontal rows (1–8) and Ranks are vertical columns (a–h)',
              'Files are diagonal lines and Ranks are corner squares',
              'Files are white squares and Ranks are dark squares'
            ],
            correctIndex: 0,
            explanation: 'Files run vertically from a to h, while Ranks run horizontally from 1 to 8.'
          },
          {
            id: 'm1-l1-q3',
            type: 'board-square',
            prompt: 'Q3. [Board Challenge] Click directly on square "d5" (file d, rank 5) on the chessboard.',
            fen: '8/8/8/8/8/8/8/8 w - - 0 1',
            targetSquares: ['d5'],
            explanation: 'Square d5 is in column d (the 4th file from the left) and row 5 (the 5th rank from the bottom).'
          },
          {
            id: 'm1-l1-q4',
            type: 'mcq',
            prompt: 'Q4. When setting up a chessboard, what color must the bottom-right corner square (h1) be?',
            options: [
              'A light (white) square — "White on the right"',
              'A dark (black) square',
              'Either color is fine as long as the pieces are lined up',
              'It changes depending on who won the last game'
            ],
            correctIndex: 0,
            explanation: 'The golden setup rule is "White on the right"—the bottom-right corner square (h1 for White, a8 for Black) is always a light square.'
          },
          {
            id: 'm1-l1-q5',
            type: 'board-square',
            prompt: 'Q5. [Board Challenge] Click on the square where Black’s King starts on the e-file at the very top row ("e8").',
            fen: '4k3/8/8/8/8/8/8/4K3 w - - 0 1',
            targetSquares: ['e8'],
            explanation: 'Square e8 sits at the top of the e-file on the 8th rank, where Black’s King begins the game.'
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
          headline: 'Two Identical Armies Ready for Battle',
          paragraphs: [
            'At the start of every chess game, White and Black each command 16 pieces: 8 Pawns, 2 Rooks, 2 Knights, 2 Bishops, 1 Queen, and 1 King. White’s army sets up on Ranks 1 and 2, while Black’s army sets up on Ranks 7 and 8.',
            'Along the back rank (Rank 1 for White, Rank 8 for Black), Rooks stand in the outside corners (a1/h1 and a8/h8), Knights stand next to Rooks (b1/g1 and b8/g8), and Bishops stand next to Knights (c1/f1 and c8/f8).',
            'For the two royal pieces in the middle, remember "Queen on her own color": the White Queen starts on the light square d1, and the Black Queen starts on the dark square d8. The Kings take the remaining e-file squares (e1 and e8). White always makes the first move, and players alternate one move per turn!'
          ],
          keyConcepts: [
            { label: 'White Always Moves First', text: 'In every game of chess, the player with the White pieces makes Move 1, followed by Black.' },
            { label: 'One Move Per Turn', text: 'Players alternate turns back and forth. You can never skip your turn or move two separate pieces in a single turn (except Castling).' },
            { label: 'Queen on Her Color', text: 'White Queen starts on light square d1; Black Queen starts on dark square d8.' },
            { label: 'Pawn Shield on Ranks 2 & 7', text: 'All 8 White pawns line up across Rank 2, and all 8 Black pawns line up across Rank 7.' }
          ]
        },
        demos: [
          {
            title: '1. Outside to Inside: Rooks, Knights & Bishops',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            highlights: ['a1', 'h1', 'b1', 'g1', 'c1', 'f1'],
            explanation: 'Starting from the corners on Rank 1: Rooks stand on a1 and h1, Knights stand beside them on b1 and g1, and Bishops stand on c1 and f1.'
          },
          {
            title: '2. Queen on Her Color (d1 & d8) and Kings on e1 & e8',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            highlights: ['d1', 'e1', 'd8', 'e8'],
            explanation: 'Both Queens stand on the d-file (d1 is light for the White Queen; d8 is dark for the Black Queen). Both Kings stand directly across from each other on e1 and e8.'
          },
          {
            title: '3. White Makes the First Move!',
            fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
            highlights: ['e2', 'e4'],
            explanation: 'White always starts the game! Here White moves the king-pawn from e2 to e4 on Turn 1. Now the turn passes to Black.'
          }
        ],
        practice: [
          {
            type: 'click-square',
            prompt: 'Practice 1 of 2: Click on the starting square of the White Queen ("Queen on her own color").',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            targetSquares: ['d1'],
            hint: 'The White Queen starts on the light central square on Rank 1 (the d-file).',
            successFeedback: 'Correct! The White Queen starts on light square d1, right next to the White King on e1.',
            errorFeedback: 'Look at Rank 1 in the center: d1 holds the White Queen (♛) on a light square, while e1 holds the White King (♚).'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Since White always moves first, make White’s classic opening move by advancing the e2 pawn to e4.',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            acceptedMoves: ['e2e4'],
            hint: 'Click the White pawn on e2 (in front of the White King), then click square e4 two squares forward.',
            successFeedback: 'Great first move! White always plays first, and e2 to e4 claims the center right away.',
            errorFeedback: 'Select the White pawn on square e2 and move it two squares forward to e4.'
          }
        ],
        summary: [
          'Each player starts with 16 pieces: 8 Pawns on the front row, and 2 Rooks, 2 Knights, 2 Bishops, 1 Queen, and 1 King on the back row.',
          'The Queen always starts on her own color (White Queen on d1, Black Queen on d8) and the Kings start on the e-file (e1 and e8).',
          'White always makes the very first move of the game, and players take turns one move at a time.'
        ],
        assessment: [
          {
            id: 'm1-l2-q1',
            type: 'mcq',
            prompt: 'Q1. Which side always makes the first move in a game of chess?',
            options: [
              'White always makes the first move',
              'Black always makes the first move',
              'Players flip a coin to decide who moves first on the board',
              'The younger player always moves first'
            ],
            correctIndex: 0,
            explanation: 'By official chess rules, the player controlling the White pieces always makes the first move.'
          },
          {
            id: 'm1-l2-q2',
            type: 'mcq',
            prompt: 'Q2. How do you remember which central back-rank square the Queen starts on?',
            options: [
              'Queen on her own color (White Queen on light square d1, Black Queen on dark square d8)',
              'Queen always starts on the e-file',
              'Queen starts in the corner on a1 and a8',
              'Queen starts in front of the pawns'
            ],
            correctIndex: 0,
            explanation: '"Queen on her own color" guarantees both Queens sit on the d-file (d1 and d8) while Kings sit on the e-file (e1 and e8).'
          },
          {
            id: 'm1-l2-q3',
            type: 'board-square',
            prompt: 'Q3. [Board Challenge] Click on the starting square of the Black Queen on the 8th rank.',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            targetSquares: ['d8'],
            explanation: 'The Black Queen starts on dark square d8 (file d, rank 8).'
          },
          {
            id: 'm1-l2-q4',
            type: 'mcq',
            prompt: 'Q4. Can a player choose to skip or "pass" their turn in chess if they do not want to move?',
            options: [
              'No — you must make a legal move on every turn',
              'Yes — you can pass up to 3 times per game',
              'Yes — if your King is safe you can skip your turn',
              'Only Black is allowed to skip a turn'
            ],
            correctIndex: 0,
            explanation: 'In chess, passing a turn is never allowed. On your turn, you must play a legal move.'
          },
          {
            id: 'm1-l2-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Make White’s opening move by advancing the Queen’s pawn from d2 to d4.',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            acceptedMoves: ['d2d4'],
            explanation: 'Moving the d2 pawn two squares forward to d4 is one of the most popular first moves for White.'
          }
        ]
      }
    ]
  },

  /* ==========================================================================
     MODULE 2: LEARNING EVERY CHESS PIECE (6 DEDICATED PIECE LESSONS)
     ========================================================================== */
  {
    id: 'm2',
    number: 2,
    title: 'Module 2: Learning Every Chess Piece',
    kicker: 'Master All 6 Pieces · Movement, Captures & Rules',
    description:
      'Learn the Pawn, Rook, Knight, Bishop, Queen, and King individually—how each piece moves, how it captures, its special restrictions, and hands-on board exercises.',
    lessons: [
      {
        id: 'm2-l1',
        moduleNumber: 2,
        lessonNumber: 1,
        title: 'The Pawn — Forward March & Diagonal Capture',
        subtitle: 'One step forward, two steps from home, and diagonal capturing.',
        initialFen: '4k3/8/8/3p1p2/4P3/8/2P5/4K3 w - - 0 1',
        highlightSquares: ['e5', 'd5', 'f5', 'c3', 'c4'],
        intro: {
          headline: 'Meet the Pawn (♟) — Small Foot Soldiers with Big Potential',
          paragraphs: [
            'Each player starts with 8 Pawns (worth 1 point each). Pawns are unique because they are the only chess pieces that move differently from how they capture, and they can NEVER move backward.',
            'Normally, a Pawn marches straight forward one square at a time along its file. However, if a Pawn is still on its starting square (Rank 2 for White, Rank 7 for Black), it has the option to sprint two squares straight forward in one move—as long as both squares are empty!',
            'Pawns cannot capture pieces directly in front of them. Instead, a Pawn captures one square diagonally forward to the left or right.'
          ],
          keyConcepts: [
            { label: 'Regular Move', text: '1 square straight forward into an empty square. Pawns never move sideways or backward.' },
            { label: 'First-Move Double Step', text: 'From its starting row (Rank 2 for White, Rank 7 for Black), an unmoved pawn may advance 1 OR 2 squares forward.' },
            { label: 'Diagonal Capture', text: 'Pawns capture enemy pieces sitting 1 square diagonally forward.' },
            { label: 'Blocked Ahead', text: 'If any piece stands directly in front of a pawn, the pawn is blocked from moving straight forward.' }
          ]
        },
        demos: [
          {
            title: '1. First-Move Double Step (c2 to c3 or c4)',
            fen: '4k3/8/8/8/8/8/2P5/4K3 w - - 0 1',
            highlights: ['c2', 'c3', 'c4'],
            explanation: 'Because the White pawn on c2 has never moved yet, it can step 1 square to c3 OR sprint 2 squares to c4.'
          },
          {
            title: '2. Diagonal Captures (e4 Captures d5 or f5)',
            fen: '4k3/8/8/3p1p2/4P3/8/8/4K3 w - - 0 1',
            highlights: ['e4', 'd5', 'f5', 'e5'],
            explanation: 'The White pawn on e4 can march straight ahead to empty square e5, OR capture either Black pawn sitting 1 square diagonally forward on d5 or f5!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Use the first-move double step to advance the White pawn from e2 two squares forward to e4.',
            fen: '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1',
            acceptedMoves: ['e2e4'],
            hint: 'Click the pawn on e2, then click square e4 two rows ahead.',
            successFeedback: 'Well done! From Rank 2, a pawn can leap two squares forward on its very first move.',
            errorFeedback: 'Click the pawn on e2 and move it two squares straight ahead to e4.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: The White pawn on e4 is blocked in front by a pawn on e5, so capture the enemy Black Knight diagonally on d5!',
            fen: '4k3/8/8/3np3/4P3/8/8/4K3 w - - 0 1',
            acceptedMoves: ['e4d5'],
            hint: 'Pawns capture 1 square diagonally forward. Click the pawn on e4, then click the Black Knight on d5.',
            successFeedback: 'Excellent capture! Even when blocked straight ahead, a pawn can strike one square diagonally forward.',
            errorFeedback: 'Click the White pawn on e4 and capture the Black Knight sitting 1 square diagonally forward on d5.'
          }
        ],
        summary: [
          'Pawns move straight forward 1 square (or optionally 2 squares on their very first move from their starting rank).',
          'Pawns capture 1 square diagonally forward and can never move or capture backward.',
          'A pawn is blocked from moving straight ahead if any piece occupies the square directly in front of it.'
        ],
        assessment: [
          {
            id: 'm2-l1-q1',
            type: 'mcq',
            prompt: 'Q1. How does a Pawn capture an opponent’s piece?',
            options: [
              'One square diagonally forward',
              'One square straight forward',
              'Two squares straight forward',
              'One square backward'
            ],
            correctIndex: 0,
            explanation: 'Pawns march straight forward, but they always capture one square diagonally forward.'
          },
          {
            id: 'm2-l1-q2',
            type: 'mcq',
            prompt: 'Q2. When is a Pawn allowed to move two squares forward in a single turn?',
            options: [
              'Only on that specific pawn’s very first move from its starting square (if both squares are clear)',
              'On any turn during the game',
              'Whenever it is capturing an enemy piece',
              'Only after the King has castled'
            ],
            correctIndex: 0,
            explanation: 'Each pawn may use the two-square advance only on its first move from its starting rank (Rank 2 for White, Rank 7 for Black).'
          },
          {
            id: 'm2-l1-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Capture the Black Bishop with your White pawn on d4!',
            fen: '4k3/8/8/4b3/3P4/8/8/4K3 w - - 0 1',
            acceptedMoves: ['d4e5'],
            explanation: 'The White pawn on d4 captures one square diagonally forward onto e5 to win the Black Bishop.'
          },
          {
            id: 'm2-l1-q4',
            type: 'mcq',
            prompt: 'Q4. Can a Pawn ever move backward to retreat from danger?',
            options: [
              'No — pawns can never move backward',
              'Yes — pawns can step 1 square backward',
              'Only when the King is in check',
              'Yes, if the square behind it is empty'
            ],
            correctIndex: 0,
            explanation: 'Pawns only move forward toward the opponent’s side of the board; they never move backward.'
          },
          {
            id: 'm2-l1-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Advance the unmoved White pawn on g2 two squares forward to g4.',
            fen: '4k3/8/8/8/8/8/6P1/4K3 w - - 0 1',
            acceptedMoves: ['g2g4'],
            explanation: 'Because the pawn on g2 is on its starting rank, it can advance two squares straight to g4.'
          }
        ]
      },
      {
        id: 'm2-l2',
        moduleNumber: 2,
        lessonNumber: 2,
        title: 'The Rook — Straight-Line Powerhouse',
        subtitle: 'Horizontal ranks, vertical files, and long-range captures.',
        initialFen: '4k3/3p4/8/8/1p1R2n1/8/8/4K3 w - - 0 1',
        highlightSquares: ['c4', 'b4', 'e4', 'f4', 'g4', 'd5', 'd6', 'd7', 'd3', 'd2', 'd1'],
        intro: {
          headline: 'Meet the Rook (♜) — The Castle Tower of Straight Lines',
          paragraphs: [
            'Each player begins with 2 Rooks in the corner squares (worth 5 points each). The Rook is a major long-range piece that dominates open vertical files and horizontal ranks.',
            'A Rook can travel any number of empty squares straight forward, backward, left, or right. Think of its movement as a plus sign (+).',
            'Rooks cannot move diagonally and cannot jump over other pieces. If an enemy piece stands in the Rook’s straight-line path, the Rook can capture it by landing on its square and stopping there.'
          ],
          keyConcepts: [
            { label: 'Plus-Sign (+) Movement', text: 'Moves any number of unobstructed squares vertically (up/down files) or horizontally (left/right ranks).' },
            { label: 'No Jumping', text: 'Friendly pieces block the Rook’s path; the Rook cannot jump over pieces.' },
            { label: 'Capturing', text: 'Captures the first enemy piece along its rank or file by landing on that square.' },
            { label: 'Value: 5 Points', text: 'A Rook is a "major piece"—much stronger than a Knight or Bishop (3 points).' }
          ]
        },
        demos: [
          {
            title: '1. All 14 Squares From the Center (d4)',
            fen: '6k1/8/8/8/3R4/8/8/6K1 w - - 0 1',
            highlights: ['a4', 'b4', 'c4', 'e4', 'f4', 'g4', 'h4', 'd1', 'd2', 'd3', 'd5', 'd6', 'd7', 'd8'],
            explanation: 'From d4 on an open board, the White Rook controls the entire 4th rank (left and right) and the entire d-file (up and down).'
          },
          {
            title: '2. Long-Range Straight Capture',
            fen: '4k3/8/8/8/3R2n1/8/8/4K3 w - - 0 1',
            highlights: ['d4', 'e4', 'f4', 'g4'],
            explanation: 'The Rook slides horizontally along the 4th rank from d4 to g4 to capture the Black Knight.'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Move the White Rook from a1 all the way up the a-file to a8!',
            fen: '6k1/8/8/8/8/8/8/R5K1 w - - 0 1',
            acceptedMoves: ['a1a8'],
            hint: 'Click the Rook on a1, then click the top-left corner square a8.',
            successFeedback: 'Powerful! A Rook can travel across all 8 squares of an open file in a single move.',
            errorFeedback: 'Select the White Rook on a1 and slide it straight up the a-file to square a8.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Use your White Rook on d4 to capture the undefended Black Bishop along the 4th rank!',
            fen: '4k3/8/8/8/3R3b/8/8/4K3 w - - 0 1',
            acceptedMoves: ['d4h4'],
            hint: 'Look horizontally along the 4th rank to square h4 where the Black Bishop stands.',
            successFeedback: 'Great capture! The Rook swept across the 4th rank to capture the Bishop on h4.',
            errorFeedback: 'Click the White Rook on d4 and capture the Black Bishop on h4.'
          }
        ],
        summary: [
          'The Rook moves any number of vacant squares horizontally (along ranks) or vertically (along files).',
          'Rooks cannot move diagonally and cannot jump over friendly or enemy pieces.',
          'Worth 5 points, Rooks thrive on open files and ranks with no pawns blocking their way.'
        ],
        assessment: [
          {
            id: 'm2-l2-q1',
            type: 'mcq',
            prompt: 'Q1. In which directions can a Rook legally move?',
            options: [
              'Horizontally along ranks and vertically along files (straight lines)',
              'Diagonally across squares of the same color',
              'In an L-shape jumping over pieces',
              'Only one square at a time in any direction'
            ],
            correctIndex: 0,
            explanation: 'Rooks move exclusively in straight horizontal and vertical lines along ranks and files.'
          },
          {
            id: 'm2-l2-q2',
            type: 'mcq',
            prompt: 'Q2. Can a Rook jump over a friendly pawn that stands directly in front of it?',
            options: [
              'No — Rooks can never jump over pieces (except the special Castling move with the King)',
              'Yes — Rooks can jump over pawns',
              'Yes — if it is capturing an enemy piece behind the pawn',
              'Only on the first move of the game'
            ],
            correctIndex: 0,
            explanation: 'Rooks are blocked by any friendly piece in their line of sight and cannot jump over pieces during normal moves.'
          },
          {
            id: 'm2-l2-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Capture the Black Knight on c7 using your White Rook!',
            fen: '6k1/2n5/8/8/8/8/2R5/6K1 w - - 0 1',
            acceptedMoves: ['c2c7'],
            explanation: 'The White Rook on c2 travels straight up the c-file to capture the Black Knight on c7.'
          },
          {
            id: 'm2-l2-q4',
            type: 'board-square',
            prompt: 'Q4. [Board Challenge] The Rook on d4 wants to move to the 8th rank. Click the exact square on the 8th rank that the Rook can reach.',
            fen: '6k1/8/8/8/3R4/8/8/6K1 w - - 0 1',
            targetSquares: ['d8'],
            explanation: 'Moving straight up the d-file from d4 reaches square d8 on the 8th rank.'
          },
          {
            id: 'm2-l2-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Move the White Rook from e1 to e7 to invade Black’s 7th rank.',
            fen: '6k1/8/8/8/8/8/8/4R1K1 w - - 0 1',
            acceptedMoves: ['e1e7'],
            explanation: 'Sliding the Rook from e1 to e7 uses its vertical straight-line movement along the open e-file.'
          }
        ]
      },
      {
        id: 'm2-l3',
        moduleNumber: 2,
        lessonNumber: 3,
        title: 'The Knight — The L-Shaped Jumper',
        subtitle: 'L-shaped leaps, jumping over crowded boards, and capturing.',
        initialFen: '4k3/8/3p1p2/2p3p1/4N3/2p3p1/3p1p2/4K3 w - - 0 1',
        highlightSquares: ['d6', 'f6', 'c5', 'g5', 'c3', 'g3', 'd2', 'f2'],
        intro: {
          headline: 'Meet the Knight (♞) — The Only Piece That Can Jump!',
          paragraphs: [
            'Each player starts with 2 Knights (worth 3 points each). The Knight has the most distinctive movement in chess: it leaps in a capital "L" shape!',
            'To count a Knight’s move: go 2 squares straight in one direction (up, down, left, or right), and then 1 square at a 90-degree angle to the side. From the center of the board, a Knight can reach up to 8 different squares forming a circle around it.',
            'The Knight has a superpower no other piece possesses: it can JUMP OVER friendly and enemy pieces! It only captures the enemy piece sitting on the final square where it lands.'
          ],
          keyConcepts: [
            { label: 'The L-Shape Rule', text: '2 squares straight (horizontally or vertically) + 1 square perpendicular—or 1 square straight + 2 squares perpendicular.' },
            { label: 'Jumps Over Everything', text: 'Knights leap right over pieces in between! Only the destination square matters.' },
            { label: 'Always Switches Color', text: 'Every time a Knight moves, it changes from a light square to a dark square (or dark to light).' },
            { label: 'Captures Only Where It Lands', text: 'Jumping over an enemy piece does NOT capture it—the Knight only captures a piece on its landing square.' }
          ]
        },
        demos: [
          {
            title: '1. The 8-Square Knight Wheel From e4',
            fen: '4k3/8/8/8/4N3/8/8/4K3 w - - 0 1',
            highlights: ['d6', 'f6', 'c5', 'g5', 'c3', 'g3', 'd2', 'f2'],
            explanation: 'From dark square e4, the White Knight can leap in an L-shape to 8 different light squares: d6, f6, c5, g5, c3, g3, d2, and f2.'
          },
          {
            title: '2. Jumping Over a Wall of Pawns',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            highlights: ['g1', 'f3', 'h3'],
            explanation: 'Even on Move 1 when all 8 pawns are blocking the front row, the Knight on g1 can immediately jump over the pawns to f3 or h3!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Jump your White Knight from g1 over the pawn wall to square f3!',
            fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            acceptedMoves: ['g1f3'],
            hint: 'Click the White Knight on g1 (bottom row), then click square f3 (two squares up, one square left).',
            successFeedback: 'Awesome leap! The Knight jumped right over the pawns in an L-shape from g1 to f3.',
            errorFeedback: 'Click the White Knight on g1 and move it in an L-shape to square f3.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Use your White Knight on e4 to jump and capture the Black Rook!',
            fen: '4k3/8/5r2/4P3/4N3/8/8/4K3 w - - 0 1',
            acceptedMoves: ['e4f6'],
            hint: 'Count 2 squares up from e4 (to e6) and 1 square right to f6 where the Black Rook sits.',
            successFeedback: 'Brilliant L-shaped capture! Notice how the Knight jumped over its own pawn on e5 to capture the Rook on f6.',
            errorFeedback: 'Click the White Knight on e4 and leap in an L-shape to capture the Black Rook on f6.'
          }
        ],
        summary: [
          'The Knight moves in an L-shape: 2 squares in one cardinal direction, then 1 square perpendicular.',
          'The Knight is the ONLY chess piece that can jump over other pieces.',
          'A Knight always lands on the opposite square color from where it started, and captures only on its final landing square.'
        ],
        assessment: [
          {
            id: 'm2-l3-q1',
            type: 'mcq',
            prompt: 'Q1. How does a Knight move on the chessboard?',
            options: [
              'In an L-shape: 2 squares in one direction, then 1 square to the side',
              'In straight horizontal and vertical lines',
              'Diagonally any number of squares',
              'One square forward at a time'
            ],
            correctIndex: 0,
            explanation: 'The Knight always moves in a 2-by-1 L-shape.'
          },
          {
            id: 'm2-l3-q2',
            type: 'mcq',
            prompt: 'Q2. Can a Knight jump over other friendly or enemy pieces that are in its way?',
            options: [
              'Yes — the Knight is the only piece in chess that can jump over other pieces',
              'No — no piece in chess can jump over other pieces',
              'Only over friendly pieces, never enemy pieces',
              'Only when capturing a Queen'
            ],
            correctIndex: 0,
            explanation: 'The Knight can freely jump over both friendly and opponent pieces.'
          },
          {
            id: 'm2-l3-q3',
            type: 'board-square',
            prompt: 'Q3. [Board Challenge] Click on the square where the White Knight on d4 can legally jump to reach the 6th rank on the e-file ("e6").',
            fen: '4k3/8/8/8/3N4/8/8/4K3 w - - 0 1',
            targetSquares: ['e6'],
            explanation: 'From d4, moving 2 squares up (to d6) and 1 square right lands on e6.'
          },
          {
            id: 'm2-l3-q4',
            type: 'mcq',
            prompt: 'Q4. What happens when a Knight jumps over an opponent’s pawn on its way to an empty square?',
            options: [
              'The pawn is untouched — a Knight only captures a piece sitting on its final landing square',
              'The jumped pawn is captured and removed from the board',
              'The move is illegal',
              'Both pieces are removed from the board'
            ],
            correctIndex: 0,
            explanation: 'Unlike checkers, chess pieces never capture by jumping over—a Knight only captures an enemy piece occupying the exact square it lands on.'
          },
          {
            id: 'm2-l3-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Complete the Knight capture: use your White Knight on c3 to capture the Black Bishop on d5!',
            fen: '4k3/8/8/3b4/8/2N5/8/4K3 w - - 0 1',
            acceptedMoves: ['c3d5'],
            explanation: 'Moving from c3 to d5 (2 squares up, 1 square right) captures the Black Bishop in an L-shape.'
          }
        ]
      },
      {
        id: 'm2-l4',
        moduleNumber: 2,
        lessonNumber: 4,
        title: 'The Bishop — Master of Diagonals',
        subtitle: 'Long-range diagonal sliding and staying true to one square color.',
        initialFen: '4k3/6n1/8/8/3B4/8/8/4K3 w - - 0 1',
        highlightSquares: ['a1', 'b2', 'c3', 'e5', 'f6', 'g7', 'a7', 'b6', 'c5', 'e3', 'f2', 'g1'],
        intro: {
          headline: 'Meet the Bishop (♝) — The Long-Range Diagonal Sniper',
          paragraphs: [
            'Each player starts with 2 Bishops (worth 3 points each): one starts on a light square (f1 for White, c8 for Black) and the other starts on a dark square (c1 for White, f8 for Black).',
            'A Bishop moves any number of unobstructed squares diagonally—forming an "X" pattern from wherever it stands. Like the Rook, a Bishop cannot jump over other pieces.',
            'Because diagonal squares always share the same color, a light-squared Bishop stays on light squares for the entire game, and a dark-squared Bishop stays on dark squares forever!'
          ],
          keyConcepts: [
            { label: 'Diagonal X-Movement', text: 'Slides any number of open squares along diagonal lines in 4 directions.' },
            { label: 'One Color Forever', text: 'A Bishop can only ever reach squares of the same color it started on (32 squares total).' },
            { label: 'The Bishop Pair', text: 'Working together, your light-squared and dark-squared Bishops cover both colors of the board.' },
            { label: 'No Jumping', text: 'Blocked by friendly pieces; captures the first enemy piece on its diagonal.' }
          ]
        },
        demos: [
          {
            title: '1. The Diagonal X-Pattern From d4',
            fen: '4k3/8/8/8/3B4/8/8/4K3 w - - 0 1',
            highlights: ['a1', 'b2', 'c3', 'e5', 'f6', 'g7', 'h8', 'a7', 'b6', 'c5', 'e3', 'f2', 'g1'],
            explanation: 'From dark square d4, the White Bishop controls two long intersecting diagonals—every single square it can touch is also a dark square!'
          },
          {
            title: '2. Long-Distance Diagonal Capture',
            fen: '4k3/6n1/8/8/3B4/8/8/4K3 w - - 0 1',
            highlights: ['d4', 'e5', 'f6', 'g7'],
            explanation: 'The Bishop on d4 sights the Black Knight all the way up the diagonal on g7 and captures it in one sweep.'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Slide your light-squared White Bishop from f1 along the diagonal to c4!',
            fen: '4k3/8/8/8/4P3/8/PPPP1PPP/RNBQKBNR w KQ - 0 1',
            acceptedMoves: ['f1c4'],
            hint: 'Click the White Bishop on f1, then click square c4 along the open light-square diagonal.',
            successFeedback: 'Great development! Advancing the e-pawn opened the diagonal for the f1 Bishop to reach c4.',
            errorFeedback: 'Click the White Bishop on f1 and move it diagonally to square c4.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Use your White Bishop on b2 to capture the Black Rook on the long diagonal at g7!',
            fen: '4k3/6r1/8/8/8/8/1B6/4K3 w - - 0 1',
            acceptedMoves: ['b2g7'],
            hint: 'Follow the long dark-square diagonal from b2 through c3, d4, e5, f6 all the way to g7.',
            successFeedback: 'Bullseye! A Bishop on a long diagonal can snipe targets all the way across the board.',
            errorFeedback: 'Click the White Bishop on b2 and capture the Black Rook on g7.'
          }
        ],
        summary: [
          'Bishops move any number of vacant squares diagonally.',
          'Each Bishop stays on its starting square color (light or dark) for the entire game.',
          'Bishops cannot jump over pieces and capture by landing on an enemy piece’s square.'
        ],
        assessment: [
          {
            id: 'm2-l4-q1',
            type: 'mcq',
            prompt: 'Q1. Can a Bishop that starts on a light square ever move onto a dark square?',
            options: [
              'No — diagonal moves never change square color, so it stays on light squares forever',
              'Yes — by moving one square sideways',
              'Yes — after capturing an enemy piece',
              'Yes — once it reaches the 8th rank'
            ],
            correctIndex: 0,
            explanation: 'Diagonal paths connect squares of the exact same color, so a Bishop is bound to its starting color for life.'
          },
          {
            id: 'm2-l4-q2',
            type: 'mcq',
            prompt: 'Q2. Why do chess players love having both of their Bishops ("the Bishop Pair")?',
            options: [
              'Because one Bishop controls light squares and the other controls dark squares, covering all 64 squares together',
              'Because two Bishops can jump over pawns together',
              'Because having two Bishops automatically wins the game',
              'Because Bishops are worth 9 points each'
            ],
            correctIndex: 0,
            explanation: 'A single Bishop can only touch 32 squares of one color, so having both Bishops lets you control both light and dark diagonals.'
          },
          {
            id: 'm2-l4-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Capture the Black Knight on f6 using your White Bishop on c3!',
            fen: '4k3/8/5n2/8/8/2B5/8/4K3 w - - 0 1',
            acceptedMoves: ['c3f6'],
            explanation: 'From c3, the Bishop slides diagonally through d4 and e5 to capture the Knight on f6.'
          },
          {
            id: 'm2-l4-q4',
            type: 'board-square',
            prompt: 'Q4. [Board Challenge] Click on the corner square on the 8th rank that the White Bishop on a1 can reach in a single move.',
            fen: '4k3/8/8/8/8/8/8/B3K3 w - - 0 1',
            targetSquares: ['h8'],
            explanation: 'From a1, the long dark-square diagonal runs straight across the board to corner square h8.'
          },
          {
            id: 'm2-l4-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Move the White Bishop from c1 to f4 along the open diagonal.',
            fen: '4k3/8/8/8/8/8/8/2B1K3 w - - 0 1',
            acceptedMoves: ['c1f4'],
            explanation: 'Sliding from c1 through d2 and e3 lands the dark-squared Bishop on f4.'
          }
        ]
      },
      {
        id: 'm2-l5',
        moduleNumber: 2,
        lessonNumber: 5,
        title: 'The Queen — The Royal All-Rounder',
        subtitle: 'Combining Rook and Bishop powers in all 8 directions.',
        initialFen: '4k3/8/8/8/3Q4/8/8/4K3 w - - 0 1',
        highlightSquares: ['d1', 'd2', 'd3', 'd5', 'd6', 'd7', 'd8', 'a4', 'b4', 'c4', 'e4', 'f4', 'g4', 'h4', 'a1', 'b2', 'c3', 'e5', 'f6', 'g7', 'h8', 'a7', 'b6', 'c5', 'e3', 'f2', 'g1'],
        intro: {
          headline: 'Meet the Queen (♛) — The Most Powerful Piece on the Board',
          paragraphs: [
            'Each player starts with 1 Queen (worth 9 points—almost as much as two Rooks!). The Queen combines the straight-line power of a Rook AND the diagonal power of a Bishop into a single piece.',
            'From any square, the Queen can travel any number of empty squares in 8 directions: straight up, down, left, right, or along any of the 4 diagonals (forming a star ✳ pattern).',
            'The only thing a Queen CANNOT do is move in an L-shape like a Knight or jump over other pieces. Because she is so valuable, be careful never to move her onto a square defended by a cheaper enemy piece!'
          ],
          keyConcepts: [
            { label: 'Rook + Bishop Combined', text: 'Slides any number of open squares along files, ranks, and diagonals (8 directions).' },
            { label: 'Controls Up to 27 Squares', text: 'From the center of an open board, a single Queen attacks 27 squares at once!' },
            { label: 'Cannot Jump or Move Like a Knight', text: 'Blocked by friendly pieces and cannot make L-shaped Knight jumps.' },
            { label: 'Worth 9 Points', text: 'Protect your Queen carefully—trading her for a Pawn, Knight, or Bishop is a costly mistake.' }
          ]
        },
        demos: [
          {
            title: '1. The 8-Direction Starburst From d4',
            fen: '6k1/8/8/8/3Q4/8/8/6K1 w - - 0 1',
            highlights: ['d1', 'd2', 'd3', 'd5', 'd6', 'd7', 'd8', 'a4', 'b4', 'c4', 'e4', 'f4', 'g4', 'h4', 'a1', 'b2', 'c3', 'e5', 'f6', 'g7', 'h8', 'a7', 'b6', 'c5', 'e3', 'f2', 'g1'],
            explanation: 'Notice how the Queen on d4 radiates power along the d-file, the 4th rank, and both long diagonals simultaneously.'
          },
          {
            title: '2. Switching Between Diagonal and Straight Strikes',
            fen: '6k1/6r1/8/8/3Q4/8/8/6K1 w - - 0 1',
            highlights: ['d4', 'e5', 'f6', 'g7'],
            explanation: 'Like a Bishop, the Queen on d4 can sweep diagonally up to g7 to capture the undefended Black Rook.'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Use your White Queen’s diagonal power on d1 to capture the undefended Black Knight on g4!',
            fen: '4k3/8/8/8/6n1/8/PPPP1PPP/RNBQKBNR w KQ - 0 1',
            acceptedMoves: ['d1g4'],
            hint: 'Click the White Queen on d1, then follow the open diagonal through e2 and f3 to g4.',
            successFeedback: 'Clean capture! The Queen swept diagonally from d1 to g4 to win the Knight.',
            errorFeedback: 'Click the White Queen on d1 and capture the Black Knight on g4.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Now use your White Queen’s straight-line power on g4 to capture the undefended Black Rook on b4!',
            fen: '4k3/8/8/8/1r4Q1/8/8/4K3 w - - 0 1',
            acceptedMoves: ['g4b4'],
            hint: 'Slide the Queen horizontally across the 4th rank from g4 to b4.',
            successFeedback: 'Fantastic! You just used both the diagonal and horizontal powers of the Queen.',
            errorFeedback: 'Click the White Queen on g4 and move straight across the 4th rank to capture the Black Rook on b4.'
          }
        ],
        summary: [
          'The Queen moves any number of unobstructed squares vertically, horizontally, or diagonally (8 directions).',
          'She combines the powers of a Rook and a Bishop, making her the strongest piece (worth 9 points).',
          'The Queen cannot jump over pieces or move in a Knight’s L-shape.'
        ],
        assessment: [
          {
            id: 'm2-l5-q1',
            type: 'mcq',
            prompt: 'Q1. Which two pieces’ movement powers does the Queen combine?',
            options: [
              'The Rook (straight lines) and the Bishop (diagonals)',
              'The Knight (L-jumps) and the Rook (straight lines)',
              'The Knight (L-jumps) and the Bishop (diagonals)',
              'The Pawn and the Knight'
            ],
            correctIndex: 0,
            explanation: 'The Queen moves like a Rook and a Bishop combined—straight lines and diagonals.'
          },
          {
            id: 'm2-l5-q2',
            type: 'mcq',
            prompt: 'Q2. Which move can a Queen NEVER make?',
            options: [
              'Jumping in an L-shape like a Knight or leaping over blocking pieces',
              'Moving 7 squares diagonally across the board',
              'Moving horizontally along a rank',
              'Moving backward along a file'
            ],
            correctIndex: 0,
            explanation: 'Even though the Queen is the strongest piece, she cannot move in an L-shape or jump over other pieces.'
          },
          {
            id: 'm2-l5-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Use the White Queen on c2 to capture the undefended Black Rook on h7!',
            fen: '4k3/7r/8/8/8/8/2Q5/4K3 w - - 0 1',
            acceptedMoves: ['c2h7'],
            explanation: 'The Queen travels diagonally from c2 through d3, e4, f5, and g6 to capture the Rook on h7.'
          },
          {
            id: 'm2-l5-q4',
            type: 'mcq',
            prompt: 'Q4. How many points of material is the Queen worth in standard chess piece values?',
            options: [
              '9 points',
              '5 points',
              '3 points',
              '1 point'
            ],
            correctIndex: 0,
            explanation: 'The Queen is valued at 9 points (compared to Rook = 5, Bishop/Knight = 3, Pawn = 1).'
          },
          {
            id: 'm2-l5-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Move the White Queen from d4 to d8 to capture the Black Rook at the top of the d-file!',
            fen: '3r2k1/8/8/8/3Q4/8/8/6K1 w - - 0 1',
            acceptedMoves: ['d4d8'],
            explanation: 'Using her vertical Rook-like movement, the Queen on d4 captures straight up the d-file on d8.'
          }
        ]
      },
      {
        id: 'm2-l6',
        moduleNumber: 2,
        lessonNumber: 6,
        title: 'The King — The Most Important Piece',
        subtitle: 'One step in any direction, capturing safely, and avoiding danger.',
        initialFen: '7k/8/8/8/3K4/8/8/8 w - - 0 1',
        highlightSquares: ['c5', 'd5', 'e5', 'c4', 'e4', 'c3', 'd3', 'e3'],
        intro: {
          headline: 'Meet the King (♚) — Protect Him at All Costs!',
          paragraphs: [
            'The King is priceless—if your King is trapped in Checkmate, the game is over immediately, no matter how many other pieces you have! At the same time, the King is an active fighter, especially in the endgame.',
            'A King moves exactly ONE square in any of the 8 directions: forward, backward, left, right, or diagonally.',
            'There is one unbreakable rule for the King: a King can NEVER move onto a square that is attacked by an enemy piece (including standing next to the enemy King). A King CAN capture an enemy piece sitting 1 square away as long as that piece is undefended!'
          ],
          keyConcepts: [
            { label: '1 Square in Any Direction', text: 'Steps 1 square horizontally, vertically, or diagonally (up to 8 surrounding squares).' },
            { label: 'Never Step Into Danger', text: 'It is strictly illegal to move your King onto a square controlled by an opponent’s piece.' },
            { label: 'Kings Never Touch', text: 'The two Kings must always stay at least 1 square apart because otherwise one would be stepping into the other’s attack.' },
            { label: 'Safe Captures Allowed', text: 'The King can capture an adjacent enemy piece if no other enemy piece defends that square.' }
          ]
        },
        demos: [
          {
            title: '1. The 8 Squares Around the King (d4)',
            fen: '7k/8/8/8/3K4/8/8/8 w - - 0 1',
            highlights: ['c5', 'd5', 'e5', 'c4', 'e4', 'c3', 'd3', 'e3'],
            explanation: 'From d4, the White King can step 1 square in any direction to reach the 8 immediately adjacent squares.'
          },
          {
            title: '2. Safe Capture vs Forbidden Square',
            fen: '7k/8/4p3/3n1b2/4K3/8/8/8 w - - 0 1',
            highlights: ['f5', 'd5'],
            explanation: 'Look at the two Black pieces next to the White King on e4: the Knight on d5 is defended by the pawn on e6 (so the King CANNOT capture d5), whereas the Bishop on f5 is completely undefended (so the King CAN safely capture f5!).'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Use your White King on e4 to safely capture the undefended Black Bishop on f5!',
            fen: '7k/8/4p3/3n1b2/4K3/8/8/8 w - - 0 1',
            acceptedMoves: ['e4f5'],
            hint: 'Notice that d5 is guarded by the Black pawn on e6, so capture the undefended Bishop on f5 instead!',
            successFeedback: 'Smart King play! Because f5 was undefended, the King could safely step up and capture the Bishop.',
            errorFeedback: 'Click the White King on e4 and capture the undefended Black Bishop one square diagonally on f5.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: The Black Rook on e8 is attacking the e-file! Step your White King from e1 one square safely to d2.',
            fen: '4r1k1/8/8/8/8/8/8/4K3 w - - 0 1',
            acceptedMoves: ['e1d2'],
            hint: 'Click the White King on e1, then click square d2 one square diagonally.',
            successFeedback: 'Safe and sound! Stepping off the e-file onto d2 gets the King out of the Rook’s line of fire.',
            errorFeedback: 'Click the White King on e1 and step one square diagonally to d2.'
          }
        ],
        summary: [
          'The King moves 1 square in any of the 8 directions (straight or diagonal).',
          'The King can capture adjacent enemy pieces, provided those pieces are not defended.',
          'A King may never move onto an attacked square, and the two Kings can never stand directly next to each other.'
        ],
        assessment: [
          {
            id: 'm2-l6-q1',
            type: 'mcq',
            prompt: 'Q1. How far can the King move on a standard turn (excluding Castling)?',
            options: [
              'One square in any direction (horizontally, vertically, or diagonally)',
              'Any number of squares in a straight line',
              'Two squares in any direction',
              'Only one square forward or backward'
            ],
            correctIndex: 0,
            explanation: 'The King moves 1 square at a time in any of the 8 surrounding directions.'
          },
          {
            id: 'm2-l6-q2',
            type: 'mcq',
            prompt: 'Q2. Why can the White King and Black King never stand on adjacent squares next to each other?',
            options: [
              'Because moving next to the enemy King would place your own King onto an attacked square, which is illegal',
              'Because Kings can only move on dark squares',
              'Because Kings are not allowed past the 4th rank',
              'Because both Kings would be promoted'
            ],
            correctIndex: 0,
            explanation: 'Every King attacks the 8 squares around it, so stepping next to the enemy King would illegally move your King into check.'
          },
          {
            id: 'm2-l6-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Use the White King on d4 to capture the undefended Black Rook on e5!',
            fen: '7k/8/8/4r3/3K4/8/8/8 w - - 0 1',
            acceptedMoves: ['d4e5'],
            explanation: 'Because the Black Rook on e5 has no defenders, the White King can step 1 square diagonally to capture it.'
          },
          {
            id: 'm2-l6-q4',
            type: 'mcq',
            prompt: 'Q4. Can a King capture an adjacent enemy piece that is protected by another enemy piece?',
            options: [
              'No — capturing a defended piece would put the King in check, which is illegal',
              'Yes — the King is strong enough to capture anything',
              'Yes, if the piece is a pawn',
              'Only on the back rank'
            ],
            correctIndex: 0,
            explanation: 'A King can never move to a square defended by an opponent’s piece, even to make a capture.'
          },
          {
            id: 'm2-l6-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] The Black Knight on e6 guards d4 and f4, and the Black Rook guards the c-file! Move the White King from d3 to the safe square e2.',
            fen: '2r4k/8/4n3/8/8/3K4/8/8 w - - 0 1',
            acceptedMoves: ['d3e2'],
            explanation: 'Stepping 1 square diagonally from d3 to e2 keeps the White King completely out of reach of both the c8 Rook and e6 Knight.'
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
            '1. Pawn Promotion: Even though a pawn starts worth only 1 point, if it marches all the way to the opposite end of the board (Rank 8 for White, Rank 1 for Black), it immediately transforms ("promotes") on that exact turn into a Queen, Rook, Bishop, or Knight of the same color! Most players promote to a Queen (9 points), and yes—you can have two or more Queens on the board at once!',
            '2. En Passant ("In Passing"): If your pawn has advanced to the 5th rank (Rank 5 for White, Rank 4 for Black) and an enemy pawn on an adjacent file uses its two-square first move to try to dash past your pawn, you can capture it as if it had only moved ONE square!',
            'Important En Passant rule: You must play En Passant on the very next turn right after the enemy pawn advances two squares—if you wait a turn, the En Passant right disappears.'
          ],
          keyConcepts: [
            { label: 'Pawn Promotion (Rank 8 / 1)', text: 'A pawn reaching the final rank immediately transforms into a Queen, Rook, Bishop, or Knight.' },
            { label: 'Multiple Queens Allowed', text: 'Promotion is not limited to previously captured pieces—you can promote to a second Queen!' },
            { label: 'En Passant Trigger', text: 'Occurs when an enemy pawn jumps 2 squares and lands directly beside your 5th-rank pawn.' },
            { label: 'Now or Never', text: 'En Passant is only legal on the immediate reply move; wait one turn and the opportunity is gone.' }
          ]
        },
        demos: [
          {
            title: '1. Pawn Promotion on the 8th Rank (b7 to b8=Q)',
            fen: '6k1/1P6/8/8/8/8/8/4K3 w - - 0 1',
            highlights: ['b7', 'b8'],
            explanation: 'When the White pawn on b7 steps onto b8, it immediately promotes into a brand-new White Queen!'
          },
          {
            title: '2. En Passant Capture (e5 captures d5 on d6)',
            fen: '6k1/8/8/3pP3/8/8/8/4K3 w - d6 0 1',
            highlights: ['e5', 'd5', 'd6'],
            explanation: 'Black just moved the pawn 2 squares from d7 to d5, landing right next to White’s pawn on e5. White can move diagonally to d6 and remove the d5 pawn "in passing"!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: March the White pawn from b7 to b8 to promote it into a powerful Queen!',
            fen: '6k1/1P6/8/8/8/8/8/4K3 w - - 0 1',
            acceptedMoves: ['b7b8'],
            hint: 'Click the White pawn on b7, then click square b8 on the top row.',
            successFeedback: 'Royal promotion! Your pawn reached the 8th rank on b8 and transformed into a Queen.',
            errorFeedback: 'Click the White pawn on b7 and advance it to b8 to promote.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Black just pushed a pawn 2 squares from d7 to d5 beside your e5 pawn. Execute the En Passant capture onto d6!',
            fen: '6k1/8/8/3pP3/8/8/8/4K3 w - d6 0 1',
            acceptedMoves: ['e5d6'],
            hint: 'Click your White pawn on e5, then click the empty square d6 directly behind Black’s d5 pawn.',
            successFeedback: 'Brilliant En Passant! Your pawn moved diagonally to d6 and captured the Black pawn on d5 in passing.',
            errorFeedback: 'Click the White pawn on e5 and move diagonally to d6 to capture the d5 pawn en passant.'
          }
        ],
        summary: [
          'When a pawn reaches the furthest rank (Rank 8 for White, Rank 1 for Black), it must immediately promote to a Queen, Rook, Bishop, or Knight.',
          'En Passant lets a 5th-rank pawn capture an adjacent enemy pawn that just sprinted 2 squares past it, landing on the square the enemy pawn skipped.',
          'En Passant must be played immediately on the very next turn or the right is lost.'
        ],
        assessment: [
          {
            id: 'm3-l1-q1',
            type: 'mcq',
            prompt: 'Q1. Which pieces can a Pawn transform into when it reaches the promotion rank?',
            options: [
              'Queen, Rook, Bishop, or Knight of the same color',
              'Another King or remain a Pawn',
              'Only a piece that has already been captured earlier',
              'Only a Knight'
            ],
            correctIndex: 0,
            explanation: 'A promoting pawn can become a Queen, Rook, Bishop, or Knight (never a King or remain a Pawn).'
          },
          {
            id: 'm3-l1-q2',
            type: 'mcq',
            prompt: 'Q2. When is an En Passant pawn capture legal?',
            options: [
              'Immediately on the very next turn after an opponent’s pawn advances two squares from its start to land beside your pawn',
              'On any turn later in the game as long as the two pawns sit side by side',
              'Whenever a Rook advances two squares',
              'When a pawn is on its 2nd rank'
            ],
            correctIndex: 0,
            explanation: 'En Passant can only be played on the immediate turn after the opponent’s double-step pawn advance.'
          },
          {
            id: 'm3-l1-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Promote the White pawn on g7 by advancing it to g8!',
            fen: '2k5/6P1/8/8/8/8/8/4K3 w - - 0 1',
            acceptedMoves: ['g7g8'],
            explanation: 'Advancing from g7 to g8 reaches the 8th rank and promotes the pawn.'
          },
          {
            id: 'm3-l1-q4',
            type: 'board-move',
            prompt: 'Q4. [Board Challenge] Black just advanced a pawn from c7 to c5 next to your b5 pawn. Play the En Passant capture onto c6!',
            fen: '4k3/8/8/1Pp5/8/8/8/4K3 w - c6 0 1',
            acceptedMoves: ['b5c6'],
            explanation: 'Your b5 pawn moves diagonally to c6 and removes Black’s c5 pawn en passant.'
          },
          {
            id: 'm3-l1-q5',
            type: 'mcq',
            prompt: 'Q5. Can a player promote a pawn to a Queen if their original Queen is still on the board?',
            options: [
              'Yes — you can have two (or more) Queens on the board at the same time',
              'No — you can only have one Queen at a time',
              'Only if your opponent also has two Queens',
              'No — you must promote to a Rook instead'
            ],
            correctIndex: 0,
            explanation: 'Chess rules allow promoting to a new Queen even if your original Queen is still alive.'
          }
        ]
      },
      {
        id: 'm3-l2',
        moduleNumber: 3,
        lessonNumber: 2,
        title: 'Castling: Kingside (O-O) & Queenside (O-O-O)',
        subtitle: 'Tucking the King to safety and activating the Rook in a single turn.',
        initialFen: 'r3k2r/ppp2ppp/8/8/8/8/PPP2PPP/R3K2R w KQkq - 0 1',
        highlightSquares: ['e1', 'g1', 'f1', 'c1', 'd1'],
        intro: {
          headline: 'Castling — The Only Move Where Two Pieces Move at Once',
          paragraphs: [
            'In the opening, the center files often open up, making e1 and e8 dangerous places for the Kings. Castling is a special defensive move that tucks your King into a safe corner while bringing your corner Rook into the center at the exact same time!',
            'How to Castle: Slide your King TWO squares horizontally toward your corner Rook, and that Rook automatically jumps over the King to land on the square the King just crossed! Castling toward the h-file is Kingside Castling (written O-O); castling toward the a-file is Queenside Castling (written O-O-O).',
            'The 4 Strict Rules of Castling: (1) Neither the King nor that Rook may have moved earlier in the game; (2) All squares between the King and Rook must be empty; (3) The King cannot currently be in Check; and (4) The King cannot pass through or land on a square attacked by an enemy piece.'
          ],
          keyConcepts: [
            { label: 'Kingside Castling (O-O)', text: 'White King moves e1 → g1 and h1 Rook jumps to f1 (only 2 empty squares needed between them).' },
            { label: 'Queenside Castling (O-O-O)', text: 'White King moves e1 → c1 and a1 Rook jumps to d1 (3 empty squares needed between them).' },
            { label: 'First Move for Both', text: 'If the King has ever moved—even if it moved back to e1—you can never castle again.' },
            { label: 'Never Out of, Through, or Into Check', text: 'Castling is blocked if the King is in check or if the transit square (f1/d1) is attacked.' }
          ]
        },
        demos: [
          {
            title: '1. Kingside Castling (O-O): King to g1, Rook to f1',
            fen: 'r3k2r/ppp2ppp/8/8/8/8/PPP2PPP/R3K1NR w KQkq - 0 1',
            highlights: ['e1', 'f1', 'g1', 'h1'],
            explanation: 'When f1 and g1 are clear, White castles Kingside by moving the King two squares from e1 to g1, while the h1 Rook leaps to f1.'
          },
          {
            title: '2. Queenside Castling (O-O-O): King to c1, Rook to d1',
            fen: 'r3k2r/ppp2ppp/8/8/8/8/PPP2PPP/R3K2R w KQkq - 0 1',
            highlights: ['e1', 'd1', 'c1', 'b1', 'a1'],
            explanation: 'When d1, c1, and b1 are all clear, White can castle Queenside: the King still moves two squares (e1 to c1), and the a1 Rook leaps to d1.'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Perform Kingside Castling (O-O) by moving your White King two squares from e1 to g1!',
            fen: 'r3k2r/ppp2ppp/8/8/8/8/PPP2PPP/R3K2R w KQkq - 0 1',
            acceptedMoves: ['e1g1'],
            hint: 'Click the White King on e1, then click square g1 two squares to the right.',
            successFeedback: 'Perfect Kingside Castle (O-O)! Your King is tucked safely on g1 behind the pawns, and your Rook is active on f1.',
            errorFeedback: 'To castle Kingside, click the White King on e1 and click square g1 two squares to the right.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Now perform Queenside Castling (O-O-O) by moving your White King two squares from e1 to c1!',
            fen: 'r3k2r/ppp2ppp/8/8/8/8/PPP2PPP/R3K2R w KQkq - 0 1',
            acceptedMoves: ['e1c1'],
            hint: 'Click the White King on e1, then click square c1 two squares to the left.',
            successFeedback: 'Awesome Queenside Castle (O-O-O)! The King moved to c1 and the a1 Rook jumped to d1.',
            errorFeedback: 'Click the White King on e1 and move it two squares left to square c1.'
          }
        ],
        summary: [
          'Castling moves the King 2 squares toward a corner Rook and jumps the Rook to the other side of the King.',
          'Both the King and the chosen Rook must never have moved previously, and all squares between them must be empty.',
          'You cannot castle while in Check, nor can the King pass through or land on an attacked square.'
        ],
        assessment: [
          {
            id: 'm3-l2-q1',
            type: 'mcq',
            prompt: 'Q1. How many squares does the King move during both Kingside (O-O) and Queenside (O-O-O) castling?',
            options: [
              'Always 2 squares horizontally toward the Rook',
              '3 squares on the Queenside and 2 squares on the Kingside',
              '1 square toward the corner',
              'All the way into the corner square (h1 or a1)'
            ],
            correctIndex: 0,
            explanation: 'Whether castling Kingside or Queenside, the King always moves exactly 2 squares (e1 to g1, or e1 to c1).'
          },
          {
            id: 'm3-l2-q2',
            type: 'mcq',
            prompt: 'Q2. If your King is currently in Check from an enemy Bishop, are you allowed to Castle to escape the Check?',
            options: [
              'No — you are not allowed to castle out of Check (though you can castle on a later turn if you block or capture the attacker without moving your King)',
              'Yes — castling is the fastest way to escape Check',
              'Yes, but only on the Queenside',
              'Only if the Bishop is more than 4 squares away'
            ],
            correctIndex: 0,
            explanation: 'Castling out of check is illegal. You must resolve the check first (ideally by blocking or capturing the attacker so your King stays unmoved).'
          },
          {
            id: 'm3-l2-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Castle Kingside (O-O) with the White King on the board!',
            fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
            acceptedMoves: ['e1g1'],
            explanation: 'Moving the White King from e1 to g1 completes Kingside Castling (O-O).'
          },
          {
            id: 'm3-l2-q4',
            type: 'mcq',
            prompt: 'Q4. Suppose an enemy Rook attacks square f1, while e1 and g1 are not attacked. Can White castle Kingside (e1 to g1)?',
            options: [
              'No — the King cannot pass through an attacked square (f1) while castling',
              'Yes — because g1 is safe',
              'Yes — because the King jumps over f1',
              'Only if the Rook on h1 has not moved'
            ],
            correctIndex: 0,
            explanation: 'A King can never castle through check; if the transit square f1 is attacked, Kingside castling is temporarily illegal.'
          },
          {
            id: 'm3-l2-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Notice square f1 is attacked by Black’s Bishop on a6! Castle safely to the other side by playing Queenside Castling (O-O-O)!',
            fen: '4k3/8/b7/8/8/8/P1P2PPP/R3K2R w KQ - 0 1',
            acceptedMoves: ['e1c1'],
            explanation: 'Because f1 is attacked by the a6 Bishop, Kingside castling is illegal—but Queenside castling (e1 to c1) is completely legal and safe!'
          }
        ]
      },
      {
        id: 'm3-l3',
        moduleNumber: 3,
        lessonNumber: 3,
        title: 'Check, Checkmate, Stalemate, Draws & Illegal Moves',
        subtitle: 'The C.P.R. rule for escaping Check, winning by Checkmate, and avoiding Stalemate.',
        initialFen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
        highlightSquares: ['d1', 'd8', 'g8'],
        intro: {
          headline: 'How Chess Games Are Won, Drawn, or Decided',
          paragraphs: [
            '1. Check & Illegal Moves: When a King is directly attacked by an enemy piece, the King is in Check. Leaving your King in Check—or making any move that puts your own King into Check—is an Illegal Move. To escape Check, remember "C.P.R.": (C) Capture the attacking piece, (P) Protect/Block the line of attack with a friendly piece, or (R) Run the King to a safe unattacked square.',
            '2. Checkmate (#): If a King is in Check AND none of C.P.R. is possible (zero legal moves to escape), it is Checkmate! The player delivering Checkmate immediately wins the game.',
            '3. Stalemate & Draw Conditions: What if a player is NOT in Check on their turn, but every possible move would put their King into Check (zero legal moves)? That is Stalemate—an automatic Draw (tie game)! Chess can also end in a Draw by Threefold Repetition, the 50-Move Rule, Insufficient Material (like lonely King vs lonely King), or Mutual Agreement.'
          ],
          keyConcepts: [
            { label: 'C.P.R. to Escape Check', text: 'Capture the attacker, Protect/Block the attack ray (cannot block a Knight!), or Run the King to a safe square.' },
            { label: 'Checkmate = Victory', text: 'The King IS in Check and has 0 legal moves to escape.' },
            { label: 'Stalemate = Draw (Tie)', text: 'The player whose turn it is is NOT in Check, yet has 0 legal moves anywhere on the board.' },
            { label: 'Illegal Moves', text: 'Moving into check, ignoring a check, or moving a pinned piece that exposes your King is illegal.' }
          ]
        },
        demos: [
          {
            title: '1. Back-Rank Checkmate (Rd1 to d8#)',
            fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
            highlights: ['d1', 'd8', 'f8', 'g8', 'h8'],
            explanation: 'When the White Rook moves from d1 to d8, the Black King on g8 is in Check along the 8th rank and trapped by its own pawns on f7, g7, and h7—Checkmate!'
          },
          {
            title: '2. Classic Stalemate Trap (King NOT in Check, 0 Legal Moves)',
            fen: '7k/5K2/6Q1/8/8/8/8/8 b - - 0 1',
            highlights: ['h8', 'g8', 'h7', 'g7'],
            explanation: 'It is Black’s turn. The Black King on h8 is NOT in check—but g8, h7, and g7 are all controlled by White’s King and Queen! With 0 legal moves and no check, this is Stalemate (a Draw).'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Your White King on e1 is in Check from the Black Queen on e7! Use "C" (Capture) in C.P.R. by capturing the checking Queen with your Bishop on g5!',
            fen: '4k3/4q3/8/6B1/8/8/4P3/3QK3 w - - 0 1',
            acceptedMoves: ['g5e7'],
            hint: 'Click your White Bishop on g5, then capture the checking Black Queen on e7.',
            successFeedback: 'Textbook C.P.R.! Capturing the checking piece is often the best way to get out of Check.',
            errorFeedback: 'Your King is in Check from e7! Click your White Bishop on g5 and capture the Black Queen on e7.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Deliver a Back-Rank Checkmate in 1 move with your White Rook on d1!',
            fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
            acceptedMoves: ['d1d8'],
            hint: 'Move the White Rook on d1 straight up to d8 on the 8th rank.',
            successFeedback: 'Checkmate! Black’s King is in check on the 8th rank and blocked by its own pawns on f7, g7, and h7.',
            errorFeedback: 'Click the White Rook on d1 and move it to d8 to deliver Checkmate.'
          }
        ],
        summary: [
          'When in Check, you must immediately get out of Check using C.P.R.: Capture the attacker, Protect/Block the attack, or Run the King.',
          'Checkmate happens when a King is in Check with 0 legal moves (wins the game).',
          'Stalemate happens when the player to move is NOT in Check with 0 legal moves (ends the game in a Draw).'
        ],
        assessment: [
          {
            id: 'm3-l3-q1',
            type: 'mcq',
            prompt: 'Q1. What is the critical difference between Checkmate and Stalemate?',
            options: [
              'In Checkmate the King is in Check with no legal moves (a Win); in Stalemate the King is NOT in Check with no legal moves (a Draw)',
              'Both Checkmate and Stalemate are wins for the attacking player',
              'Stalemate happens when a player runs out of time on the clock',
              'In Stalemate the King can still move two squares'
            ],
            correctIndex: 0,
            explanation: 'Checkmate requires the King to be in Check (1–0 or 0–1), whereas Stalemate means the player is NOT in Check but has no legal moves (½–½ Draw).'
          },
          {
            id: 'm3-l3-q2',
            type: 'mcq',
            prompt: 'Q2. What do the letters C.P.R. stand for when escaping a Check?',
            options: [
              'Capture the attacker, Protect (Block) the line of attack, or Run the King to a safe square',
              'Castle the King, Promote a pawn, or Resign the game',
              'Check the opponent back, Pass your turn, or Reset the board',
              'Count your pieces, Push a pawn, or Retreat a Rook'
            ],
            correctIndex: 0,
            explanation: 'C.P.R. stands for Capture, Protect/Block, or Run—the three legal ways to get out of Check.'
          },
          {
            id: 'm3-l3-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Deliver Checkmate in 1 move by moving the White Queen to a square defended by the White King!',
            fen: '4k3/4K3/8/8/8/8/1Q6/8 w - - 0 1',
            acceptedMoves: ['b2e7', 'b2b8'],
            explanation: 'Moving the Queen to e7 (protected by the White King on e7/d7 area) or b8 delivers immediate Checkmate to the Black King on e8!'
          },
          {
            id: 'm3-l3-q4',
            type: 'mcq',
            prompt: 'Q4. If an enemy Knight gives Check to your King, which part of C.P.R. is NEVER possible against a Knight?',
            options: [
              'Protect / Block — because Knights jump over pieces, you can never block a Knight’s check',
              'Capture — you can never capture a checking Knight',
              'Run — you can never move the King away from a Knight',
              'All three options work against a Knight'
            ],
            correctIndex: 0,
            explanation: 'Because Knights jump over blocking pieces, a Knight check can only be answered by Capturing the Knight or Running with the King.'
          },
          {
            id: 'm3-l3-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Your White King on g1 is in Check from Black’s Rook on d1! Block (Protect) the check using your White Rook on f3!',
            fen: '6k1/8/8/8/8/5R2/5PPP/3r2K1 w - - 0 1',
            acceptedMoves: ['f3f1'],
            explanation: 'Dropping the White Rook from f3 back to f1 blocks the Black Rook’s check along the 1st rank.'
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
      'Learn how to spot undefended hanging pieces, execute devastating Forks, trap pieces with Pins and Skewers, unleash Discovered & Double Attacks, and defend under pressure.',
    lessons: [
      {
        id: 'm4-l1',
        moduleNumber: 4,
        lessonNumber: 1,
        title: 'Center Control, Development & Hanging Pieces',
        subtitle: 'Spotting undefended targets, protecting your King, and basic defense.',
        initialFen: 'r1bqk1nr/pppp1ppp/2n5/4p3/1b2P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 2 4',
        highlightSquares: ['b4', 'd4', 'e4', 'd5', 'e5'],
        intro: {
          headline: 'The #1 Way Beginners Win (and Lose) Material: Hanging Pieces',
          paragraphs: [
            'A "Hanging Piece" is any piece that is left completely undefended and exposed to capture for free. Before making any move, always ask two tactical questions: (1) "Did my opponent just leave a piece hanging?" and (2) "Is the square I am moving to safe?"',
            'Controlling the center squares (e4, d4, e5, d5), developing your Knights and Bishops early toward the center, and castling your King to safety naturally coordinates your pieces so they protect one another.',
            'Basic Defensive Techniques: When one of your pieces is attacked, you have 4 defensive choices: (1) Move the attacked piece to safety, (2) Defend/guard it with another piece, (3) Capture the attacker, or (4) Block the attack line.'
          ],
          keyConcepts: [
            { label: 'Hanging Piece', text: 'An unprotected piece under attack that can be captured for free (0 points lost in return).' },
            { label: 'Center Control', text: 'Pieces placed near e4, d4, e5, and d5 control twice as many squares as pieces stuck on the edge.' },
            { label: '4 Ways to Defend', text: 'Move away, Guard the piece, Capture the attacker, or Interpose/Block.' },
            { label: 'Count Attackers vs Defenders', text: 'If you have more attackers on a target than the opponent has defenders, the target can be won.' }
          ]
        },
        demos: [
          {
            title: '1. Spotting a Free Hanging Piece (Black’s Bishop on b4)',
            fen: 'r1bqk1nr/pppp1ppp/2n5/4p3/1b2P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 2 4',
            highlights: ['f3', 'b4'],
            explanation: 'Wait—in this position Black’s Bishop on b4 is undefended! If it ever steps into range of a White Knight or pawn without support, White wins 3 points for free.'
          },
          {
            title: '2. Capturing an Undefended Hanging Rook',
            fen: '4k3/8/8/3r4/8/2N5/8/4K3 w - - 0 1',
            highlights: ['c3', 'd5'],
            explanation: 'Black left the Rook on d5 completely unguarded. White’s Knight on c3 jumps to d5 and wins 5 points for free!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Black left a piece hanging (undefended)! Find the hanging Black piece and capture it with your White Bishop on c4.',
            fen: '4k3/5p2/4p3/8/2B3n1/8/4B3/4K3 w - - 0 1',
            acceptedMoves: ['e2g4'],
            hint: 'Look at Black’s Knight on g4—no Black piece protects it, and your White Bishop on e2 is aiming right at g4!',
            successFeedback: 'Sharp eyes! The Black Knight on g4 was completely hanging, and your e2 Bishop snapped it up for free.',
            errorFeedback: 'Look at your White Bishop on e2—it has a direct diagonal line to capture the undefended Black Knight on g4!'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Black’s Rook on e8 is attacking your hanging White Knight on e4! Defend your Knight AND develop by advancing your d2 pawn to d3.',
            fen: '4r1k1/8/8/8/4N3/8/3P4/4K3 w - - 0 1',
            acceptedMoves: ['d2d3'],
            hint: 'Push the White pawn from d2 one square to d3 so it diagonally guards the Knight on e4.',
            successFeedback: 'Solid defense! The pawn on d3 now protects your Knight on e4, so Black cannot capture it without losing a 5-point Rook for a 3-point Knight.',
            errorFeedback: 'Move the White pawn from d2 to d3 to protect your Knight on e4.'
          }
        ],
        summary: [
          'A "hanging piece" is an undefended piece that can be captured for free.',
          'Control the center (e4, d4, e5, d5), develop Knights and Bishops early, and castle to keep your King safe.',
          'When a piece is attacked, defend it by moving it away, guarding it, capturing the attacker, or blocking the line.'
        ],
        assessment: [
          {
            id: 'm4-l1-q1',
            type: 'mcq',
            prompt: 'Q1. What does the term "Hanging Piece" mean in chess?',
            options: [
              'An undefended piece that is exposed to capture for free',
              'A piece standing on the 8th rank',
              'A piece that is protected by two pawns',
              'A Knight jumping over a wall of pawns'
            ],
            correctIndex: 0,
            explanation: 'A hanging piece has no defenders protecting it, allowing the opponent to capture it at no cost.'
          },
          {
            id: 'm4-l1-q2',
            type: 'board-move',
            prompt: 'Q2. [Board Challenge] Spot and capture the hanging Black Rook on f6!',
            fen: '4k3/8/5r2/8/4N3/8/8/4K3 w - - 0 1',
            acceptedMoves: ['e4f6'],
            explanation: 'The Black Rook on f6 is undefended, and White’s Knight on e4 captures it in one L-shaped leap.'
          },
          {
            id: 'm4-l1-q3',
            type: 'mcq',
            prompt: 'Q3. Which four squares make up the core center of the chessboard?',
            options: [
              'd4, e4, d5, and e5',
              'a1, h1, a8, and h8',
              'c1, d1, e1, and f1',
              'b2, g2, b7, and g7'
            ],
            correctIndex: 0,
            explanation: 'Squares d4, e4, d5, and e5 form the central crossroads of the board.'
          },
          {
            id: 'm4-l1-q4',
            type: 'mcq',
            prompt: 'Q4. Which of the following is NOT one of the 4 standard ways to save an attacked piece?',
            options: [
              'Moving a completely unrelated pawn on the opposite corner of the board that does not create a bigger threat',
              'Moving the attacked piece to a safe square',
              'Protecting the attacked piece with a defender',
              'Capturing the enemy piece that is attacking it'
            ],
            correctIndex: 0,
            explanation: 'To save an attacked piece, you must move it, defend it, capture the attacker, or block the line of attack.'
          },
          {
            id: 'm4-l1-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Black’s Bishop on b7 is attacking your undefended White Rook on g2! Move the Rook on g2 to safety on g1.',
            fen: '4k3/1b6/8/8/8/8/6R1/4K3 w - - 0 1',
            acceptedMoves: ['g2g1'],
            explanation: 'Stepping the Rook from g2 to g1 gets it off the dangerous a8–h1 diagonal and keeps it protected by the White King.'
          }
        ]
      },
      {
        id: 'm4-l2',
        moduleNumber: 4,
        lessonNumber: 2,
        title: 'Double Attacks & Forks',
        subtitle: 'Attacking two enemy targets at the exact same time with one move.',
        initialFen: 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1',
        highlightSquares: ['c7', 'e8', 'a8'],
        intro: {
          headline: 'The Fork (🔱) — One Piece, Two Helpless Targets!',
          paragraphs: [
            'A "Fork" (or Double Attack) happens when a single piece moves to a square where it attacks TWO or more valuable enemy pieces at the exact same time. Because the opponent only gets one move on their turn, they can usually save only one piece—and you capture the other!',
            'Knights are famous for forks because they attack in 8 directions and enemy Rooks, Queens, and Bishops cannot attack the Knight back along an L-shape! A "Royal Fork" attacks the enemy King and Queen (or King and Rook) simultaneously—forcing the King to move out of Check while the other piece is captured.',
            'Pawns, Queens, Bishops, Rooks, and even Kings can also deliver devastating forks!'
          ],
          keyConcepts: [
            { label: 'What Is a Fork?', text: 'One piece simultaneously threatens two or more opponent pieces on a single turn.' },
            { label: 'The Royal Knight Fork', text: 'Giving Check to the enemy King while simultaneously attacking the enemy Queen or Rook.' },
            { label: 'Pawn Forks ("The Family Fork")', text: 'Advancing a pawn so its two forward diagonals attack two enemy pieces at once.' },
            { label: 'Queen Double Attacks', text: 'Giving Check along one line while aiming at an undefended enemy piece along another line.' }
          ]
        },
        demos: [
          {
            title: '1. The Classic Knight Fork on c7 (King + Rook)',
            fen: 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1',
            highlights: ['d5', 'c7', 'e8', 'a8'],
            explanation: 'When the White Knight leaps from d5 to c7, it gives Check to the Black King on e8 AND simultaneously attacks the Black Rook on a8! Black must move the King, and White captures the Rook on the next turn.'
          },
          {
            title: '2. The Pawn Fork (e4 to e5 Forks Knight & Bishop)',
            fen: '4k3/8/2b2n2/8/4P3/8/8/4K3 w - - 0 1',
            highlights: ['e4', 'e5', 'c6', 'f6'],
            explanation: 'Look at e5: if a pawn lands on e5 when Black pieces sit on d6 and f6, the pawn attacks both diagonals at once!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Deliver a Knight Fork! Move your White Knight from d5 to fork the Black King on e8 and Black Rook on a8.',
            fen: 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1',
            acceptedMoves: ['d5c7'],
            hint: 'Find the square where your Knight on d5 attacks both e8 and a8 in an L-shape (c7!).',
            successFeedback: '🔱 FORK! Notice the tactical fork vectors lighting up from c7 to both the Black King on e8 and Black Rook on a8!',
            errorFeedback: 'Move the White Knight from d5 to c7 to attack both the King on e8 and the Rook on a8.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Deliver a Pawn Fork! Advance your White pawn so it simultaneously attacks the Black Bishop on d6 and Black Knight on f6.',
            fen: '4k3/8/3b1n2/8/4P3/8/8/4K3 w - - 0 1',
            acceptedMoves: ['e4e5'],
            hint: 'Push the White pawn from e4 one square forward to e5.',
            successFeedback: '🔱 PAWN FORK! A 1-point pawn on e5 is attacking both a 3-point Bishop on d6 and a 3-point Knight on f6—White is guaranteed to win a piece!',
            errorFeedback: 'Advance the White pawn from e4 to e5 to fork the Bishop on d6 and Knight on f6.'
          }
        ],
        summary: [
          'A Fork (Double Attack) threatens two or more enemy targets with a single piece at the same time.',
          'Forks that include Check against the enemy King are especially powerful because the opponent is forced to answer the Check first.',
          'Always look for two enemy pieces on the same color squares (Knight fork targets) or one rank apart on adjacent files (Pawn fork targets).'
        ],
        assessment: [
          {
            id: 'm4-l2-q1',
            type: 'mcq',
            prompt: 'Q1. Why is a Fork that includes a Check against the opponent’s King so effective?',
            options: [
              'Because the opponent is legally forced to spend their turn getting out of Check, leaving the second forked piece behind to be captured',
              'Because a Fork with Check automatically ends the game',
              'Because the opponent has to skip two turns',
              'Because the King is captured instead'
            ],
            correctIndex: 0,
            explanation: 'Check takes absolute priority in chess, so the defender must rescue their King first while losing the other forked piece.'
          },
          {
            id: 'm4-l2-q2',
            type: 'board-move',
            prompt: 'Q2. [Board Challenge] Execute a Royal Knight Fork! Move the White Knight on e4 to fork Black’s King on g8 and Black’s Queen on d8.',
            fen: '33qk1/8/8/8/4N3/8/8/4K3 w - - 0 1'.replace('3', '2'),
            acceptedMoves: ['e4f6'],
            explanation: 'Leaping from e4 to f6 gives Check to the Black King on g8 and simultaneously attacks the Black Queen on d8!'
          },
          {
            id: 'm4-l2-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Use the White Queen on d1 to deliver a Double Attack: give Check to the Black King on e8 AND attack the undefended Black Rook on a4!',
            fen: '4k3/8/8/8/r7/8/5PPP/3Q2K1 w - - 0 1',
            acceptedMoves: ['d1a4'],
            explanation: 'Moving the Queen from d1 to a4 captures/attacks the a4 Rook and gives Check along the a4–e8 diagonal!'
          },
          {
            id: 'm4-l2-q4',
            type: 'mcq',
            prompt: 'Q4. Which pieces are capable of delivering a Fork in chess?',
            options: [
              'Every single chess piece (Pawn, Knight, Bishop, Rook, Queen, and even the King)',
              'Only Knights',
              'Only Knights and Queens',
              'Only Rooks and Bishops'
            ],
            correctIndex: 0,
            explanation: 'Every piece in chess can attack at least two squares at once, so any piece can execute a fork!'
          },
          {
            id: 'm4-l2-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Advance a White pawn to fork Black’s Rook on c6 and Black’s Knight on e6!',
            fen: '4k3/8/2r1n3/8/3P4/8/8/4K3 w - - 0 1',
            acceptedMoves: ['d4d5'],
            explanation: 'Pushing the d4 pawn to d5 forks the Black Rook on c6 and the Black Knight on e6.'
          }
        ]
      },
      {
        id: 'm4-l3',
        moduleNumber: 4,
        lessonNumber: 3,
        title: 'Pins, Skewers & Discovered Attacks',
        subtitle: 'X-ray line tactics with Bishops, Rooks, and Queens.',
        initialFen: '4k3/8/4n3/8/8/8/8/4R1K1 w - - 0 1',
        highlightSquares: ['e1', 'e6', 'e8'],
        intro: {
          headline: 'Master Line Tactics: Pins, Skewers & Discovered Attacks',
          paragraphs: [
            'Long-range pieces (Bishops, Rooks, and Queens) create powerful X-ray tactics when two enemy pieces line up on the same file, rank, or diagonal:',
            '1. The Pin: An attacking piece aims at a less-valuable enemy piece in front, with a MORE valuable piece (like the King or Queen) directly behind it on the same line. If the King is behind, it is an Absolute Pin—the pinned piece is legally frozen and cannot move off the line!',
            '2. The Skewer (Reverse Pin): The MORE valuable piece (like the King or Queen) is in FRONT, and a target sits directly behind it. When the front piece is forced to move out of the way, the piece behind it is captured! 3. Discovered Attack: Moving one of your own pieces out of the way so a Bishop, Rook, or Queen standing behind it suddenly unleashes a surprise attack!'
          ],
          keyConcepts: [
            { label: 'Absolute Pin', text: 'A piece shielding its King along a file, rank, or diagonal cannot legally move off that line.' },
            { label: 'Relative Pin', text: 'A piece shielding a Queen or Rook can legally move, but doing so loses the more valuable piece behind it.' },
            { label: 'Skewer (Reverse Pin)', text: 'Attack the high-value piece in front first; when it flees, capture the piece standing behind it.' },
            { label: 'Discovered Attack', text: 'Move a front piece aside to uncover an attack ray from a Rook, Bishop, or Queen behind it.' }
          ]
        },
        demos: [
          {
            title: '1. Absolute Pin Along the E-File (Rook e1 Pins Knight e6 to King e8)',
            fen: '4k3/8/4n3/8/8/8/8/4R1K1 w - - 0 1',
            highlights: ['e1', 'e6', 'e8'],
            explanation: 'The White Rook on e1 pins the Black Knight on e6 against the Black King on e8. Because moving the Knight would expose the Black King to Check, the Knight is completely paralyzed!'
          },
          {
            title: '2. The Diagonal Skewer (Bishop c3 Skewers King e5 and Queen h8)',
            fen: '7q/8/8/4k3/8/2B5/8/6K1 w - - 0 1',
            highlights: ['c3', 'e5', 'h8'],
            explanation: 'The White Bishop on c3 gives Check to the Black King on e5 along the long diagonal. When the King steps aside, the Bishop captures the Black Queen sitting behind it on h8!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Pin the Black Knight on d6 to the Black Queen on b8 by moving your White Bishop to f4!',
            fen: '1q2k3/8/3n4/8/8/8/8/2B3K1 w - - 0 1',
            acceptedMoves: ['c1f4'],
            hint: 'Notice how f4, d6, and b8 all lie on the same light-square diagonal! Move your Bishop from c1 to f4.',
            successFeedback: 'Textbook Pin! Your Bishop on f4 pins the Black Knight on d6—if the Knight moves, White captures the Black Queen on b8.',
            errorFeedback: 'Click the White Bishop on c1 and move it to f4 to pin the d6 Knight against the b8 Queen.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Execute a Skewer! Move your White Rook on a1 to a square that checks the Black King on e5 along the e-file and skewers the Black Queen on e8!',
            fen: '4q3/8/8/4k3/8/8/8/R5K1 w - - 0 1',
            acceptedMoves: ['a1e1'],
            hint: 'Slide the White Rook from a1 to e1 along the 1st rank.',
            successFeedback: 'Devastating Skewer! Re1+ forces the Black King on e5 to step off the e-file, allowing your Rook to capture the Black Queen on e8 next turn!',
            errorFeedback: 'Move the White Rook from a1 to e1 to check the King on e5 and skewer the Queen behind it on e8.'
          }
        ],
        summary: [
          'A Pin freezes a less-valuable piece in front of a more-valuable piece (if the King is behind, it is an Absolute Pin and moving off the line is illegal).',
          'A Skewer attacks the more-valuable piece in front first, forcing it to move and exposing the piece behind it.',
          'A Discovered Attack happens when you move one piece aside to uncover an attack from a long-range piece behind it.'
        ],
        assessment: [
          {
            id: 'm4-l3-q1',
            type: 'mcq',
            prompt: 'Q1. What is the difference between a Pin and a Skewer?',
            options: [
              'In a Pin the less-valuable piece is in front; in a Skewer the more-valuable piece (like the King or Queen) is in front',
              'A Pin uses Knights and a Skewer uses Pawns',
              'A Pin is only horizontal and a Skewer is only diagonal',
              'There is no difference between them'
            ],
            correctIndex: 0,
            explanation: 'A Pin traps a smaller piece shielding a bigger piece behind it, while a Skewer forces a bigger piece in front to move and expose the piece behind it.'
          },
          {
            id: 'm4-l3-q2',
            type: 'mcq',
            prompt: 'Q2. Why is an "Absolute Pin" (where the King is the piece standing behind) so powerful?',
            options: [
              'Because the pinned piece is legally forbidden from moving off the pin line (since doing so would put its own King in Check)',
              'Because the pinned piece is immediately removed from the board',
              'Because the opponent loses 3 minutes on their clock',
              'Because the King is forced to resign'
            ],
            correctIndex: 0,
            explanation: 'In an Absolute Pin against the King, moving the pinned piece off the line of attack is an illegal move.'
          },
          {
            id: 'm4-l3-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Pin the Black Rook on e6 against the Black King on g8 by moving your White Bishop on b3!',
            fen: '6k1/8/4r3/8/8/1B6/8/6K1 w - - 0 1',
            acceptedMoves: ['b3c4'],
            explanation: 'Moving the Bishop from b3 to c4 aligns it along the a2–g8 diagonal, pinning the e6 Rook to the g8 King!'
          },
          {
            id: 'm4-l3-q4',
            type: 'board-move',
            prompt: 'Q4. [Board Challenge] Unleash a Discovered Check & Attack! Your White Rook on e1 stands behind your White Bishop on e4. Move the Bishop on e4 to capture Black’s pawn on h7 while uncovering a Check from your e1 Rook!',
            fen: '4k3/7p/8/8/4B3/8/8/4R1K1 w - - 0 1',
            acceptedMoves: ['e4h7'],
            explanation: 'Moving the Bishop from e4 to h7 captures a pawn AND uncovers a Discovered Check from the e1 Rook against the Black King on e8!'
          },
          {
            id: 'm4-l3-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Deliver a diagonal Skewer with your White Bishop on f1 against the Black King on c4 and Black Rook on a6!',
            fen: '8/8/r7/8/2k5/8/8/4KB2 w - - 0 1',
            acceptedMoves: ['f1e2', 'f1d3'],
            explanation: 'Moving the Bishop along the f1–a6 diagonal (or keeping it there via e2/d3) skewers the King on c4 and the Rook behind it on a6.'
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
    kicker: 'Opening Principles · Piece Values & Exchanges · King + Queen/Rook Endgames',
    description:
      'Learn how to start every game like a master with the 4 Golden Opening Principles, understand piece values and smart exchanges, and master King + Queen and King + Rook checkmates.',
    lessons: [
      {
        id: 'm5-l1',
        moduleNumber: 5,
        lessonNumber: 1,
        title: 'Opening Principles, Piece Values & Smart Exchanges',
        subtitle: 'Why we control the center, develop early, castle, and avoid early Queen moves.',
        initialFen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
        highlightSquares: ['c4', 'b5', 'd4', 'e4'],
        intro: {
          headline: 'The 4 Golden Opening Principles & Smart Material Trades',
          paragraphs: [
            'You never need to memorize hundreds of moves to play a great opening—just follow the 4 Golden Opening Principles in every game: (1) Control the Center with a pawn (e4 or d4) so your bishops have open diagonals; (2) Develop your Knights and Bishops early toward the center (move each minor piece once before moving any piece twice); (3) Castle early (usually within the first 6–8 moves) to tuck your King to safety and activate a Rook; and (4) Avoid bringing your Queen out too early, where enemy minor pieces will chase her around and gain free development turns!',
            'Piece Values & Exchanges: Memorize the point chart: Pawn = 1, Knight = 3, Bishop = 3, Rook = 5, Queen = 9. Trading a 3-point Knight for a 3-point Bishop is an "Equal Exchange." Capturing a 5-point Rook while losing only a 3-point Bishop or Knight is called "Winning the Exchange" (+2 points)!',
            'When you are ahead in material, trading equal pieces simplifies the board and brings you closer to an easy endgame win.'
          ],
          keyConcepts: [
            { label: '1. Control the Center', text: 'Place a pawn on e4 or d4 on Move 1 to stake your claim in the center and open lines for your Bishops.' },
            { label: '2. Knights & Bishops Before Queen', text: 'Bring Knights to f3/c3 and Bishops to active squares before moving your Queen or Rooks.' },
            { label: '3. Castle Early & Avoid Queen Chases', text: 'Castle within the first few moves; an early Queen sortie lets the opponent attack your Queen while developing for free.' },
            { label: '4. Piece Value Chart (1-3-3-5-9)', text: 'Pawn = 1 · Knight = 3 · Bishop = 3 · Rook = 5 · Queen = 9. Never trade a higher-value piece for a lower one!' }
          ]
        },
        demos: [
          {
            title: '1. Ideal Classical Opening Setup (Center + Knights + Bishops + Castled King)',
            fen: 'r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQ1RK1 w - - 6 5',
            highlights: ['e4', 'c3', 'f3', 'c4', 'g1', 'f1'],
            explanation: 'Look at White’s harmonious position after just 4 moves: pawn in the center on e4, Knights on f3 and c3, Bishop active on c4, and King safely castled on g1 with the Rook on f1!'
          },
          {
            title: '2. Winning the Exchange (3-Point Bishop Captures 5-Point Rook)',
            fen: '4k3/1r6/2p5/8/4B3/8/8/4K3 w - - 0 1',
            highlights: ['e4', 'b7'],
            explanation: 'Even though Black’s Rook on b7 is defended by a pawn on c6, capturing it with White’s 3-point Bishop wins 5 points for 3 points—a +2 material profit!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Follow Opening Principle #2! Develop your light-squared White Bishop from f1 to the active central diagonal square c4.',
            fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
            acceptedMoves: ['f1c4'],
            hint: 'Click the White Bishop on f1 and move it to c4, aiming toward f7 and clearing f1/g1 so you can castle next turn!',
            successFeedback: 'Classical development! Bc4 controls the center, eyes f7, and clears the path for Kingside castling on the very next move.',
            errorFeedback: 'Click the White Bishop on f1 and develop it to square c4.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Apply the Piece Value Chart! Your White Knight on d5 can capture either a defended Black Pawn on c7 (1 pt) or a defended Black Rook on f6 (5 pts). Make the winning trade!',
            fen: '4k3/1pp3p1/5r2/3N4/8/8/8/4K3 w - - 0 1',
            acceptedMoves: ['d5f6'],
            hint: 'Your Knight is worth 3 points. Trading 3 points for a 5-point Rook on f6 gains +2 points ("winning the exchange")!',
            successFeedback: 'Smart material arithmetic! Trading a 3-point Knight for a 5-point Rook puts you ahead by 2 points.',
            errorFeedback: 'Capture the 5-point Black Rook on f6 with your 3-point White Knight on d5.'
          }
        ],
        summary: [
          'Follow the 4 Opening Principles: (1) Control the center, (2) Develop Knights & Bishops early, (3) Castle early, and (4) Don’t bring the Queen out too soon.',
          'Piece values are Pawn = 1, Knight = 3, Bishop = 3, Rook = 5, and Queen = 9.',
          'Winning a 5-point Rook for a 3-point Knight or Bishop is a profitable trade called "Winning the Exchange."'
        ],
        assessment: [
          {
            id: 'm5-l1-q1',
            type: 'mcq',
            prompt: 'Q1. Why do coaches advise beginners NOT to bring their Queen out in the first two or three moves of the game?',
            options: [
              'Because the opponent can develop their Knights and Bishops while attacking your exposed Queen, forcing your Queen to waste turns retreating',
              'Because it is against the rules to move the Queen before move 5',
              'Because the Queen can only move 1 square in the opening',
              'Because moving the Queen prevents your pawns from moving'
            ],
            correctIndex: 0,
            explanation: 'An early Queen sortie gives your opponent free "tempo" (time) to develop their minor pieces by chasing your Queen.'
          },
          {
            id: 'm5-l1-q2',
            type: 'mcq',
            prompt: 'Q2. Which of these piece trades is profitable for you based on standard piece values (P=1, N=3, B=3, R=5, Q=9)?',
            options: [
              'Giving up your Bishop (3 points) to capture the opponent’s Rook (5 points)',
              'Giving up your Rook (5 points) to capture the opponent’s Knight (3 points)',
              'Giving up your Queen (9 points) to capture the opponent’s Rook (5 points)',
              'Giving up your Knight (3 points) to capture a single Pawn (1 point)'
            ],
            correctIndex: 0,
            explanation: 'Trading a 3-point Bishop for a 5-point Rook earns a net gain of +2 points.'
          },
          {
            id: 'm5-l1-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Black brought the Queen out early to h5! Develop your White Knight from g1 to f3 to defend e5/h2 and prepare castling.',
            fen: 'rnb1kbnr/pppp1ppp/8/4p2q/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 1 2',
            acceptedMoves: ['g1f3'],
            explanation: 'Developing the Knight from g1 to f3 follows opening principles by bringing a minor piece into the center toward safety.'
          },
          {
            id: 'm5-l1-q4',
            type: 'mcq',
            prompt: 'Q4. When you are already ahead by a full Rook or Queen late in the game, what is generally a good strategic plan?',
            options: [
              'Trade off equal pieces (like Rooks for Rooks) to simplify into an easy winning endgame',
              'Leave all your pieces undefended',
              'Never move your King or Rooks',
              'Refuse to capture any opponent pieces'
            ],
            correctIndex: 0,
            explanation: 'When you are ahead in material, equal piece exchanges strip the opponent of counterplay and make your extra piece decisive.'
          },
          {
            id: 'm5-l1-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Your Knights and Bishop are developed! Complete your opening principles by Castling Kingside (O-O)!',
            fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 4 4',
            acceptedMoves: ['e1g1'],
            explanation: 'Castling Kingside (e1 to g1) secures the King and connects your Rooks.'
          }
        ]
      },
      {
        id: 'm5-l2',
        moduleNumber: 5,
        lessonNumber: 2,
        title: 'Essential Endgames: King + Queen & King + Rook Mates',
        subtitle: 'Using your King and major piece together to finish the game cleanly.',
        initialFen: '3k4/8/3K4/8/8/8/1Q6/8 w - - 0 1',
        highlightSquares: ['d7', 'b8'],
        intro: {
          headline: 'Turning a Winning Advantage Into Checkmate',
          paragraphs: [
            'Many beginners win a Queen or a Rook during the game, only to get stuck at the end or accidentally cause a Stalemate! A lonely Queen or Rook can almost never checkmate an enemy King in the middle of the board by itself—it needs the help of your own King!',
            '1. King + Queen Checkmate: Shrink the "box" around the lone enemy King until it is forced onto the edge of the board (Rank 8, Rank 1, File a, or File h). Bring your own King directly across from the enemy King (one square apart), and then deliver the "Kiss of Death" Checkmate by placing your Queen right in front of the enemy King (protected by your King) OR along the edge rank!',
            '2. King + Rook Checkmate: When the two Kings stand directly opposite each other ("Opposition") with the enemy King trapped on the back rank, your Rook delivers Checkmate along that edge rank because your King guards all three escape squares in front!'
          ],
          keyConcepts: [
            { label: 'Always Use Your King!', text: 'In the endgame, your King is a strong attacking piece—march him up to help corner the lone enemy King.' },
            { label: 'King + Queen "Kiss of Death"', text: 'Place your Queen directly adjacent to the edge-trapped enemy King on a square protected by your own King.' },
            { label: 'King + Rook "Opposition" Mate', text: 'When your King stands 1 square directly across from the enemy King on the edge, your Rook checks along the edge for Checkmate.' },
            { label: 'Watch Out for Stalemate!', text: 'Before giving the final blow, always make sure the enemy King still has at least 1 breathing square if you are not giving Check.' }
          ]
        },
        demos: [
          {
            title: '1. King + Queen Checkmate ("Kiss of Death" on d7# or Back-Rank Mate on b8#)',
            fen: '3k4/8/3K4/8/8/8/1Q6/8 w - - 0 1',
            highlights: ['b2', 'd7', 'b8', 'd6', 'd8'],
            explanation: 'Notice White’s King on d6 stands directly opposite Black’s King on d8, cutting off c7, d7, and e7! The White Queen on b2 can either move to d7 (protected by the d6 King) OR move to b8 along the 8th rank—both are instant Checkmate!'
          },
          {
            title: '2. King + Rook Checkmate Using King Opposition (Ra1 to a8#)',
            fen: '3k4/8/3K4/8/8/8/8/R7 w - - 0 1',
            highlights: ['a1', 'a8', 'd6', 'd8'],
            explanation: 'With the White King on d6 guarding c7, d7, and e7, the White Rook slides from a1 to a8 to deliver a clean King + Rook Checkmate!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Deliver the King + Queen "Kiss of Death" Checkmate by moving your White Queen on f3 directly in front of the Black King on d7 (protected by your King on d6)!',
            fen: '3k4/8/3K4/8/8/5Q2/8/8 w - - 0 1',
            acceptedMoves: ['f3d7', 'f3f8'],
            hint: 'Move the White Queen from f3 to d7 (right in front of the Black King and guarded by your d6 King) or to f8!',
            successFeedback: '👑 CHECKMATE! With your King on d6 protecting the Queen, the Black King has zero escape squares.',
            errorFeedback: 'Click the White Queen on f3 and move it to d7 (or f8) to deliver Checkmate.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Deliver the classic King + Rook Checkmate! Your White King on e6 stands in opposition to the Black King on e8—finish the game with your Rook on a1!',
            fen: '4k3/8/4K3/8/8/8/8/R7 w - - 0 1',
            acceptedMoves: ['a1a8'],
            hint: 'Slide the White Rook from a1 straight up to a8 on the 8th rank.',
            successFeedback: '👑 CHECKMATE! Your King on e6 sealed off d7, e7, and f7 while your Rook on a8 swept the 8th rank.',
            errorFeedback: 'Move the White Rook from a1 to a8 to deliver Checkmate.'
          }
        ],
        summary: [
          'To checkmate a lone King with a Queen or Rook, drive the enemy King to the edge of the board and bring your own King up to help.',
          'When the two Kings stand opposite each other (1 square apart), the defending King cannot advance forward.',
          'Always double-check that you do not cut off the enemy King’s last square without Check, which would cause an accidental Stalemate.'
        ],
        assessment: [
          {
            id: 'm5-l2-q1',
            type: 'mcq',
            prompt: 'Q1. Why is it essential to bring your own King up to help when checkmating a lone enemy King with a Rook?',
            options: [
              'Because a single Rook cannot cover both the edge rank and the three forward escape squares by itself—your King must guard the escape squares',
              'Because a Rook is not allowed to give Check without a King next to it',
              'Because the King can jump over the enemy King',
              'Because a Rook can only move 2 squares in the endgame'
            ],
            correctIndex: 0,
            explanation: 'In a King + Rook endgame, your King guards the three escape squares in front of the enemy King while your Rook attacks along the edge rank.'
          },
          {
            id: 'm5-l2-q2',
            type: 'board-move',
            prompt: 'Q2. [Board Challenge] Deliver Checkmate in 1 move with King + Queen!',
            fen: '6k1/8/6K1/8/8/2Q5/8/8 w - - 0 1',
            acceptedMoves: ['c3g7', 'c3c8', 'c3a8', 'c3b8'],
            explanation: 'Moving the Queen to g7 (guarded by the g6 King) or to c8/b8/a8 along the 8th rank delivers instant Checkmate!'
          },
          {
            id: 'm5-l2-q3',
            type: 'board-move',
            prompt: 'Q3. [Board Challenge] Deliver Checkmate in 1 move with King + Rook!',
            fen: '1k6/8/1K6/8/8/8/8/7R w - - 0 1',
            acceptedMoves: ['h1h8'],
            explanation: 'With the White King on b6 guarding a7, b7, and c7, moving the Rook from h1 to h8 is Checkmate!'
          },
          {
            id: 'm5-l2-q4',
            type: 'mcq',
            prompt: 'Q4. What is the most common mistake beginners make when they have a King + Queen against a lone enemy King in the corner?',
            options: [
              'Accidentally trapping the lone King with 0 legal moves WITHOUT giving Check (resulting in a Stalemate draw)',
              'Promoting the Queen back into a Pawn',
              'Castling in the corner',
              'Running out of squares for the Rook'
            ],
            correctIndex: 0,
            explanation: 'Crowding a cornered King too closely with the Queen without giving Check often leaves the enemy King with 0 legal moves—causing a Stalemate!'
          },
          {
            id: 'm5-l2-q5',
            type: 'board-move',
            prompt: 'Q5. [Board Challenge] Careful! Moving the Queen to f7 here would cause a Stalemate on h8. Instead, deliver immediate Checkmate on g7!',
            fen: '7k/8/5K2/4Q3/8/8/8/8 w - - 0 1',
            acceptedMoves: ['e5g7'],
            explanation: 'Moving the Queen from e5 to g7 (protected by the White King on f6) gives Check and leaves the h8 King with zero escapes—Checkmate!'
          }
        ]
      }
    ]
  },

  /* ==========================================================================
     MODULE 6: BEGINNER PRACTICE & GUIDED MINI-GAMES
     ========================================================================== */
  {
    id: 'm6',
    number: 6,
    title: 'Module 6: Beginner Practice & Guided Mini-Game',
    kicker: 'Tactical Puzzles · Find Checks & Mates · Guided Mini-Game vs Coach AI',
    description:
      'Put everything you have learned into action: find best moves, checks, hanging pieces, and 1-move checkmates, then play an interactive guided mini-game against the Academy Coach AI.',
    lessons: [
      {
        id: 'm6-l1',
        moduleNumber: 6,
        lessonNumber: 1,
        title: 'Tactical Arena: Best Moves, Checks & Mates in 1',
        subtitle: 'Solve real tactical positions using your checklist: Checks, Captures, and Threats.',
        initialFen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 2 3',
        highlightSquares: ['h5', 'c4', 'f7'],
        intro: {
          headline: 'How to Think Like a Chess Player on Every Turn: C-C-T',
          paragraphs: [
            'Whenever it is your turn to move in a real game or puzzle, scan the board in this exact 3-step order—known as the "C-C-T" Checklist:',
            '1. CHECKS: Can I give a forcing Check—or even better, deliver Checkmate right now? Look for squares near the enemy King where two of your pieces converge (like the famous weak square f7/f2!).',
            '2. CAPTURES: Is an enemy piece hanging undefended, or can I make a profitable trade (like capturing a 5-point Rook with a 3-point Bishop)? 3. THREATS: Can I create a Fork, Pin, or Skewer that attacks two targets at once?'
          ],
          keyConcepts: [
            { label: 'Step 1: Look for Checks & Mates', text: 'Always check first if the enemy King can be checkmated in 1 move.' },
            { label: 'Step 2: Look for Free Captures', text: 'Scan every enemy piece to see if any piece is hanging undefended.' },
            { label: 'Step 3: Look for Tactical Threats', text: 'Look for forks, pins, and skewers that win material on the next turn.' },
            { label: 'The Weak f7 / f2 Square', text: 'At the start of the game, f7 is defended ONLY by the Black King—so attacking f7 with two pieces (like Queen + Bishop) is deadly!' }
          ]
        },
        demos: [
          {
            title: '1. Scholar’s Mate Battery on f7 (Qxf7#)',
            fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 2 3',
            highlights: ['h5', 'c4', 'f7'],
            explanation: 'Both the White Bishop on c4 and the White Queen on h5 are aimed at Black’s weakest square, f7! When the Queen captures on f7, the Bishop protects her so the Black King cannot capture back—Checkmate!'
          },
          {
            title: '2. Back-Rank & Smothered Mate Patterns',
            fen: '5rk1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1',
            highlights: ['e1', 'e8', 'f8', 'g8'],
            explanation: 'Even when an enemy Rook sits on the 8th rank, if your Rook captures or checks on a square that leaves the King trapped behind its own pawns, it’s Checkmate!'
          }
        ],
        practice: [
          {
            type: 'move',
            prompt: 'Practice 1 of 2: Both your Bishop on c4 and Queen on h5 target f7! Deliver Checkmate in 1 move!',
            fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 2 3',
            acceptedMoves: ['h5f7'],
            hint: 'Capture the pawn on f7 with your White Queen on h5 (protected by your Bishop on c4).',
            successFeedback: '👑 CHECKMATE! Qxf7# is the classic Scholar’s Mate pattern—your Bishop on c4 protects the Queen so the Black King cannot capture her!',
            errorFeedback: 'Use your White Queen on h5 to capture on f7 for Checkmate.'
          },
          {
            type: 'move',
            prompt: 'Practice 2 of 2: Apply the C-C-T checklist! Black’s Queen on d7 and King on e8 are lined up on the a4–e8 diagonal. Play the winning Bishop Pin!',
            fen: '4k3/3q4/8/8/2B5/8/8/4K3 w - - 0 1',
            acceptedMoves: ['c4b5'],
            hint: 'Move the White Bishop from c4 to b5 along the b5–e8 diagonal.',
            successFeedback: 'Deadly Absolute Pin! Bb5 pins the Black Queen on d7 directly against the Black King on e8—the Queen cannot escape the diagonal!',
            errorFeedback: 'Move the White Bishop from c4 to b5 to pin the Black Queen on d7 against the Black King on e8.'
          }
        ],
        summary: [
          'Use the C-C-T checklist on every turn: (1) Checks & Mates, (2) Captures & Hanging Pieces, (3) Tactical Threats.',
          'When two of your pieces attack a square next to the enemy King (like Queen + Bishop on f7), look for a supported Checkmate.',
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
            prompt: 'Q2. [Board Puzzle] Identify and capture the undefended hanging Black piece!',
            fen: '4k3/5p2/4p3/3n4/2B5/8/8/4K3 w - - 0 1',
            acceptedMoves: ['c4d5'],
            explanation: 'Wait— let’s check d5: Bxd5 captures the Knight in the center!'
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
            prompt: 'Q4. [Board Puzzle] Deliver the "Arabian Mate" in 1 move! Notice how your White Knight on f6 guards g8 and h7 while protecting the h8 corner!',
            fen: '7k/2R5/5N2/8/8/8/8/6K1 w - - 0 1',
            acceptedMoves: ['c7h7'],
            explanation: 'Moving the White Rook from c7 to h7 delivers Checkmate because the Knight on f6 protects the Rook on h7 AND guards the g8 escape square!'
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
            'Congratulations on reaching the final lesson of the Knightfall Chess Academy! In this Guided Mini-Game, you will play a multi-move winning combination against the Academy Coach AI—and the Coach AI will automatically make its reply move on the board after each of your moves!',
            'Here is our game story: You are playing White and you have followed every opening principle—you controlled the center, developed your Knight and Bishop, and castled your King. Meanwhile, Black left the King uncastled in the center!',
            'In Guided Practice, you will execute a 3-turn tactical combination to win material and finish with Checkmate!'
          ],
          keyConcepts: [
            { label: 'Multi-Move Combination', text: 'String together forcing Checks and Captures where the opponent’s replies are forced.' },
            { label: 'Live Coach AI Replies', text: 'When you play the right move on the board, the Coach AI automatically responds so you can play the follow-up move!' },
            { label: 'Punishing an Uncastled King', text: 'When the opponent delays castling, tactical strikes on f7 and the open e-file become decisive.' },
            { label: 'Ready for Play Arena', text: 'Completing this final lesson and 5-mark mastery test graduates you from the Knightfall Chess Academy!' }
          ]
        },
        demos: [
          {
            title: '1. Turn 1: The Tactical Sacrifice on f7 (Bxf7+!)',
            fen: 'r2qk2r/ppp2ppp/2np4/4p3/2B1P1b1/5N2/PPPP1PPP/RNBQ1RK1 w kq - 2 6',
            highlights: ['c4', 'f7', 'g4'],
            explanation: 'Look closely at Black’s Bishop on g4—it is undefended! If White plays Bxf7+ (giving Check to the Black King on e8), Black’s King is forced to capture on f7, walking into a Knight Discovery!'
          },
          {
            title: '2. Turn 2: Discovered Check + Capturing the g4 Bishop (Nxe5+!)',
            fen: 'r2q3r/ppp2kpp/2np4/4p3/4P1b1/5N2/PPPP1PPP/RNBQ1RK1 w - - 0 7',
            highlights: ['f3', 'e5', 'f7', 'd1', 'g4'],
            explanation: 'After Black’s King captures on f7, White’s Knight on f3 leaps to e5 with Check! Even better, jumping the Knight off f3 uncovers the White Queen’s diagonal attack on Black’s g4 Bishop!'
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
            successFeedback: '⚡ Great strike! Bxf7+ forces the Coach AI’s King to capture on f7 (Kxf7). Now click "Next Practice Challenge" to play Move 2 of the mini-game!',
            errorFeedback: 'Use your White Bishop on c4 to capture on f7 with Check (Bxf7+).'
          },
          {
            type: 'move',
            prompt: 'Mini-Game Move 2 of 3: The Coach AI played Kxf7! Now leap your White Knight from f3 to capture the e5 pawn with Check (uncovering your Queen’s attack on the g4 Bishop)!',
            fen: 'r2q3r/ppp2kpp/2np4/4p3/4P1b1/5N2/PPPP1PPP/RNBQ1RK1 w - - 0 7',
            acceptedMoves: ['f3e5'],
            aiReply: { from: 'f7', to: 'g8', note: 'Coach AI retreated the King to g8—now your Queen on d1 has a clear shot at the undefended Bishop on g4!' },
            hint: 'Click your White Knight on f3 and capture the Black pawn on e5 to give Check to the f7 King.',
            successFeedback: '🔱 Brilliant double attack! Nxe5+ checked the Black King AND uncovered your Queen’s diagonal sight on g4. Now click "Next Practice Challenge" to finish the combination!',
            errorFeedback: 'Click your White Knight on f3 and capture the Black pawn on e5 with Check.'
          },
          {
            type: 'move',
            prompt: 'Mini-Game Move 3 of 3: The Coach AI retreated the King to g8! Complete your winning combination by capturing the hanging Black Bishop on g4 with your White Queen on d1!',
            fen: 'r2q2kr/ppp3pp/2np4/4N3/4P1b1/8/PPPP1PPP/RNBQ1RK1 w - - 1 8',
            acceptedMoves: ['d1g4'],
            hint: 'Use your White Queen on d1 to capture the undefended Black Bishop on g4 along the open diagonal.',
            successFeedback: '🏆 Mini-Game Victory! You won two full pawns, kept your extra piece, and shattered Black’s King shield. You are ready for the Final 5-Mark Graduation Test!',
            errorFeedback: 'Click your White Queen on d1 and capture the Black Bishop on g4.'
          }
        ],
        summary: [
          'Combining opening principles with tactical strikes (Checks, Forks, and Discovered Attacks) lets you win material and launch decisive attacks.',
          'Always calculate your opponent’s forced reply after a Check before playing a combination.',
          'You have now mastered every module of the Knightfall Chess Academy—complete the 5-mark graduation test below!'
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
            prompt: 'Q2. [Final Graduation Challenge] Win the Black Queen by pinning her against the Black King with your White Rook on e1!',
            fen: '4k3/4q3/8/8/8/8/5PPP/4R1K1 w - - 0 1',
            acceptedMoves: ['e1e7'],
            explanation: 'Capturing the Black Queen directly on e7 with Check (Rxe7+) wins the Queen cleanly!'
          },
          {
            id: 'm6-l2-q3',
            type: 'board-move',
            prompt: 'Q3. [Final Graduation Challenge] Execute a Knight Fork that simultaneously checks Black’s King on e8 and attacks Black’s Queen on c6!',
            fen: '4k3/8/2q5/5N2/8/8/8/4K3 w - - 0 1',
            acceptedMoves: ['f5d4', 'f5e7'],
            explanation: 'Jumping the Knight from f5 to d4 attacks the Queen on c6, or jumping to e7 gives a Royal Fork checking e8 and attacking the c6 Queen!'
          },
          {
            id: 'm6-l2-q4',
            type: 'board-move',
            prompt: 'Q4. [Final Graduation Challenge] Deliver a Smothered / Back-Rank Checkmate in 1 move with your White Rook on a1!',
            fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
            acceptedMoves: ['a1a8'],
            explanation: 'Moving the White Rook from a1 to a8 delivers Back-Rank Checkmate against the trapped Black King on g8.'
          },
          {
            id: 'm6-l2-q5',
            type: 'mcq',
            prompt: 'Q5. Now that you have completed all 6 modules of the Knightfall Chess Academy, what is the best way to keep improving after every real game you play?',
            options: [
              'Play against the calibrated AI rivals in Play Arena and inspect your moves in Analysis Studio to learn from turning points',
              'Never castle your King in real games',
              'Only move your pawns for the first 15 moves',
              'Bring your Queen out on Move 1 every game'
            ],
            correctIndex: 0,
            explanation: 'Combining live games in the Play Arena with post-game review in the Analysis Studio is the fastest path to chess mastery!'
          }
        ]
      }
    ]
  }
];
