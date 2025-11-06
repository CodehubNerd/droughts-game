import React from 'react';
import { Box } from '@mui/material';

export default function Square({ r, c, piece, dark, onClick, selected, valid }) {
  const size = 64;
  const bg = dark ? '#6b4f2f' : '#f0d9b5';
  const border = selected ? '3px solid #00e676' : (valid ? '3px solid #29b6f6' : '1px solid rgba(0,0,0,0.2)');

  return (
    <Box
      onClick={onClick}
      sx={{
        width: size, height: size, display:'flex', alignItems:'center', justifyContent:'center',
        background: bg, cursor: 'pointer', border
      }}
    >
      {piece && (
        <Box sx={{
          width: 40, height: 40, borderRadius: '50%', display:'flex', alignItems:'center', justifyContent:'center',
          background: piece.toLowerCase() === 'r' ? '#e53935' : '#212121',
          color: '#fff',
          fontWeight: 700,
        }}>
          {piece === piece.toUpperCase() ? 'K' : ''}
        </Box>
      )}
    </Box>
  );
}
