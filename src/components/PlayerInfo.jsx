import React from 'react';
import { Card, CardContent, Typography, List, ListItem, ListItemText } from '@mui/material';

export default function PlayerInfo({ players }) {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">Players</Typography>
        <List>
          {players.map(p => (
            <ListItem key={p.id}>
              <ListItemText primary={p.name} secondary={`${p.color} ${p.is_turn ? '(turn)' : ''}`} />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}
