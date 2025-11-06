//gmse utils logic 
// Basic checkers logic: initial board, move validation, apply move, check kinging, check win
export const initialBoard = () => {
    return [
      [null,'b',null,'b',null,'b',null,'b'],
      ['b',null,'b',null,'b',null,'b',null],
      [null,'b',null,'b',null,'b',null,'b'],
      [null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null],
      ['r',null,'r',null,'r',null,'r',null],
      [null,'r',null,'r',null,'r',null,'r'],
      ['r',null,'r',null,'r',null,'r',null]
    ];
  };
  
  export function cloneBoard(board) {
    return board.map(row => row.slice());
  }
  
  export function inside(r, c) {
    return r >= 0 && r < 8 && c >= 0 && c < 8;
  }
  
  // Return list of valid simple moves and captures for a piece at (r,c)
  // This is a simplified validator: supports single jumps and simple moves; multiple jumps handled by repeated move application (client can require multiple jumps)
  export function getValidMoves(board, r, c) {
    const piece = board[r][c];
    if (!piece) return [];
    const moves = [];
    const color = piece.toLowerCase() === 'r' ? 'r' : 'b';
    const isKing = piece === piece.toUpperCase();
  
    const dirs = isKing ? [[1,1],[1,-1],[-1,1],[-1,-1]] :
      (color === 'r' ? [[-1,1],[-1,-1]] : [[1,1],[1,-1]]);
  
    for (const [dr,dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (inside(nr,nc) && !board[nr][nc]) {
        // simple move
        moves.push({type: 'move', to: [nr,nc]});
      } else if (inside(nr+dr, nc+dc)) {
        // possible capture
        const mid = board[nr][nc];
        if (mid && mid.toLowerCase() !== color && !board[nr+dr][nc+dc]) {
          moves.push({type: 'capture', to: [nr+dr,nc+dc], captured: [nr,nc]});
        }
      }
    }
    return moves;
  }
  
  // Apply a move and return new board and info
  export function applyMove(board, from, to, captured=null) {
    const nb = cloneBoard(board);
    const [fr,fc] = from;
    const [tr,tc] = to;
    const piece = nb[fr][fc];
    nb[fr][fc] = null;
    nb[tr][tc] = piece;
  
    if (captured) {
      const [cr,cc] = captured;
      nb[cr][cc] = null;
    }
  
    // kinging
    if (piece === 'r' && tr === 0) nb[tr][tc] = 'R';
    if (piece === 'b' && tr === 7) nb[tr][tc] = 'B';
  
    return nb;
  }
  
  export function countPieces(board, color) {
    let n = 0;
    for (const row of board) for (const c of row) {
      if (c && c.toLowerCase() === color) n++;
    }
    return n;
  }
  
  export function hasAnyMoves(board, color) {
    for (let r=0;r<8;r++) for (let c=0;c<8;c++) {
      const p = board[r][c];
      if (p && p.toLowerCase() === color) {
        const moves = getValidMoves(board, r, c);
        if (moves.length) return true;
      }
    }
    return false;
  }
  