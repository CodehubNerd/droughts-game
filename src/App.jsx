import React from 'react';
import RoomList from './pages/RoomList';
import { Container, Typography } from '@mui/material';

export default function App() {
  return (
    <Container sx={{py:4}}>
      <Typography variant="h4" gutterBottom>Checkers (Vite + React + Supabase)</Typography>
      <RoomList />
    </Container>
  );
}
