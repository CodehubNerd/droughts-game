import React, { useEffect, useState } from 'react';
import Square from './Square';
import { supabase } from '../supabaseClient';
import { getValidMoves, applyMove } from '../utils/game';
import { Box, Paper, Typography } from '@mui/material';

// Game prop: { id, room_id, board_state, ... }
export default function Board({ game, player }) {
  const [board, setBoard] = useState(game ? game.board_state : null);
  const [selected, setSelected] = useState(null);
  const [validMoves, setValidMoves] = useState([]);

  useEffect(() => {
    if (game) setBoard(game.board_state);
  }, [game]);

  function onSelect(r,c) {
    if (!board) return;
    const piece = board[r][c];
    if (selected && piece && piece.toLowerCase() === board[selected[0]][selected[1]]?.toLowerCase()) {
      // change selection
      setSelected([r,c]);
      setValidMoves(getValidMoves(board, r, c));
      return;
    }

    if (piece) {
      setSelected([r,c]);
      setValidMoves(getValidMoves(board, r, c));
    } else {
      // clicked empty square => maybe move
      if (selected) {
        // find matching valid move
        const move = validMoves.find(m => m.to[0] === r && m.to[1] === c);
        if (move) doMove(selected, move);
      }
    }
  }

  async function doMove(from, move) {
    if (!game) return;
    const newBoard = applyMove(board, from, move.to, move.captured);
    // Update DB (optimistic local update first)
    setBoard(newBoard);
    setSelected(null);
    setValidMoves([]);

    // Persist to Supabase
    await supabase.from('games').update({ board_state: newBoard }).eq('id', game.id);
  }

  if (!board) return <Typography>Waiting for game to start...</Typography>;

  return (
    <Paper sx={{p:2}}>
      <Box display="grid" gridTemplateColumns="repeat(8,64px)" sx={{border:'2px solid #333'}}>
        {board.map((row, r) => row.map((cell, c) => {
          const isDark = (r + c) % 2 === 1;
          const isSelected = selected && selected[0] === r && selected[1] === c;
          const isValid = validMoves.some(m => m.to[0] === r && m.to[1] === c);
          return (
            <Square
              key={`${r}-${c}`}
              r={r}
              c={c}
              piece={cell}
              dark={isDark}
              onClick={() => onSelect(r,c)}
              selected={isSelected}
              valid={isValid}
            />
          );
        }))}
      </Box>
    </Paper>
  );
}
