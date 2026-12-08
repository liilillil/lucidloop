// Pure Match-3+ Puzzle Engine for LUCID LOOP

export const BOARD_ROWS = 7;
export const BOARD_COLS = 6;

let nextTileUid = 1;
function makeTile(type) {
  return { uid: nextTileUid++, type };
}

function randomType(allowedTypes) {
  return allowedTypes[Math.floor(Math.random() * allowedTypes.length)];
}

export function cloneBoard(board) {
  return board.map((row) => row.map((cell) => (cell ? { ...cell } : null)));
}

export function findMatches(board) {
  const rows = board.length;
  const cols = board[0].length;
  const matched = new Set();

  // Horizontal runs
  for (let r = 0; r < rows; r++) {
    let runStart = 0;
    while (runStart < cols) {
      const cell = board[r][runStart];
      if (!cell) {
        runStart++;
        continue;
      }
      let runEnd = runStart + 1;
      while (runEnd < cols && board[r][runEnd]?.type === cell.type) {
        runEnd++;
      }
      if (runEnd - runStart >= 3) {
        for (let c = runStart; c < runEnd; c++) {
          matched.add(`${r},${c}`);
        }
      }
      runStart = runEnd;
    }
  }

  // Vertical runs
  for (let c = 0; c < cols; c++) {
    let runStart = 0;
    while (runStart < rows) {
      const cell = board[runStart][c];
      if (!cell) {
        runStart++;
        continue;
      }
      let runEnd = runStart + 1;
      while (runEnd < rows && board[runEnd][c]?.type === cell.type) {
        runEnd++;
      }
      if (runEnd - runStart >= 3) {
        for (let r = runStart; r < runEnd; r++) {
          matched.add(`${r},${c}`);
        }
      }
      runStart = runEnd;
    }
  }

  return matched;
}

export function findPossibleMoves(board) {
  const rows = board.length;
  const cols = board[0].length;
  const moves = [];

  const trySwap = (r1, c1, r2, c2) => {
    if (!board[r1][c1] || !board[r2][c2]) return;
    if (board[r1][c1].type === board[r2][c2].type) return;
    const copy = cloneBoard(board);
    const tmp = copy[r1][c1];
    copy[r1][c1] = copy[r2][c2];
    copy[r2][c2] = tmp;
    if (findMatches(copy).size > 0) {
      moves.push([r1, c1, r2, c2]);
    }
  };

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (c + 1 < cols) trySwap(r, c, r, c + 1);
      if (r + 1 < rows) trySwap(r, c, r + 1, c);
    }
  }

  return moves;
}

export function createInitialBoard(allowedTypes, rows = BOARD_ROWS, cols = BOARD_COLS) {
  for (let attempt = 0; attempt < 60; attempt++) {
    const board = [];
    for (let r = 0; r < rows; r++) {
      const row = [];
      for (let c = 0; c < cols; c++) {
        const forbidden = new Set();
        if (c >= 2 && row[c - 1]?.type === row[c - 2]?.type) {
          forbidden.add(row[c - 1].type);
        }
        if (r >= 2 && board[r - 1][c]?.type === board[r - 2][c]?.type) {
          forbidden.add(board[r - 1][c].type);
        }
        const candidates = allowedTypes.filter((t) => !forbidden.has(t));
        const chosen = candidates.length > 0 ? randomType(candidates) : randomType(allowedTypes);
        row.push(makeTile(chosen));
      }
      board.push(row);
    }
    if (findPossibleMoves(board).length > 0) {
      return board;
    }
  }
  // Fallback guaranteed board
  return createInitialBoard(allowedTypes, rows, cols);
}

export function isAdjacent(r1, c1, r2, c2) {
  return Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;
}

export function swapTiles(board, r1, c1, r2, c2) {
  const next = cloneBoard(board);
  const tmp = next[r1][c1];
  next[r1][c1] = next[r2][c2];
  next[r2][c2] = tmp;
  return next;
}

export function clearAndRefill(board, coordSet, allowedTypes) {
  const rows = board.length;
  const cols = board[0].length;
  const next = cloneBoard(board);
  const clearedCounts = {};

  coordSet.forEach((key) => {
    const [r, c] = key.split(',').map(Number);
    const tile = next[r]?.[c];
    if (tile) {
      clearedCounts[tile.type] = (clearedCounts[tile.type] || 0) + 1;
      next[r][c] = null;
    }
  });

  // Gravity column by column
  for (let c = 0; c < cols; c++) {
    const survivors = [];
    for (let r = rows - 1; r >= 0; r--) {
      if (next[r][c]) survivors.push(next[r][c]);
    }
    let writeRow = rows - 1;
    for (const tile of survivors) {
      next[writeRow][c] = tile;
      writeRow--;
    }
    while (writeRow >= 0) {
      next[writeRow][c] = makeTile(randomType(allowedTypes));
      writeRow--;
    }
  }

  return { board: next, clearedCounts };
}

export function shuffleBoard(board, allowedTypes) {
  const rows = board.length;
  const cols = board[0].length;
  const types = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c]) types.push(board[r][c].type);
    }
  }

  for (let attempt = 0; attempt < 40; attempt++) {
    const pool = [...types];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const next = [];
    let idx = 0;
    for (let r = 0; r < rows; r++) {
      const row = [];
      for (let c = 0; c < cols; c++) {
        row.push(makeTile(pool[idx++]));
      }
      next.push(row);
    }
    if (findMatches(next).size === 0 && findPossibleMoves(next).length > 0) {
      return next;
    }
  }

  return createInitialBoard(allowedTypes, rows, cols);
}

export function getBombAreaKeys(rows, cols, centerR, centerC) {
  const keys = new Set();
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const r = centerR + dr;
      const c = centerC + dc;
      if (r >= 0 && r < rows && c >= 0 && c < cols) {
        keys.add(`${r},${c}`);
      }
    }
  }
  return keys;
}
