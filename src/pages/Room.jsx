import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import Board from '../components/Board';
import PlayerInfo from '../components/PlayerInfo';
import { initialBoard } from '../utils/game';
import { Button, Stack, TextField, Paper, Typography } from '@mui/material';
import { useGameSubscription } from '../hooks/useGameSubscription';

export default function Room({ room, onLeave }) {
  const [playerName, setPlayerName] = useState('');
  const [player, setPlayer] = useState(null);
  const [players, setPlayers] = useState([]);
  const [game, setGame] = useState(null);

  useEffect(() => {
    fetchPlayers();
    fetchGame();
    const pSub = supabase.channel(`players-room-${room.id}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'players', filter: `room_id=eq.${room.id}` }, () => fetchPlayers())
      .subscribe();

    return () => supabase.removeChannel(pSub);
  }, [room.id]);

  useGameSubscription(game?.id, (newGame) => {
    setGame(newGame);
  });

  async function fetchPlayers() {
    const { data } = await supabase.from('players').select('*').eq('room_id', room.id);
    setPlayers(data || []);
  }

  async function fetchGame() {
    const { data } = await supabase.from('games').select('*').eq('room_id', room.id).single().maybeSingle();
    if (!data) {
      // init game only if room has 2 players — but allow lazy creation
      // create on demand later
      setGame(null);
    } else setGame(data);
  }

  async function joinAsPlayer() {
    // determine color
    const assigned = players.map(p => p.color);
    const color = assigned.includes('red') ? 'black' : 'red';
    const { data } = await supabase.from('players').insert({
      room_id: room.id, name: playerName || `Player-${Math.floor(Math.random()*1000)}`, color
    }).select().single();
    setPlayer(data);

    // if after inserting we have two players, create game if not exists
    const { data: currPlayers } = await supabase.from('players').select('*').eq('room_id', room.id);
    if (currPlayers.length >= 2) {
      // create game row if missing
      const { data: existing } = await supabase.from('games').select('*').eq('room_id', room.id).maybeSingle();
      if (!existing) {
        const initBoard = initialBoard();
        await supabase.from('games').insert({ room_id: room.id, board_state: initBoard });
      }
    }
  }

  async function leaveRoom() {
    if (player) {
      await supabase.from('players').delete().eq('id', player.id);
    }
    onLeave();
  }

  return (
    <Paper sx={{p:2}}>
      <Stack spacing={2}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">Room: {room.name}</Typography>
          <Button onClick={leaveRoom}>Leave</Button>
        </Stack>

        <Stack direction="row" spacing={2}>
          <div style={{width: 520}}>
            <Board game={game} player={player} />
          </div>

          <div style={{width: 300}}>
            <PlayerInfo players={players} />
            {!player && (
              <Stack spacing={1} sx={{mt:2}}>
                <TextField label="Your name" value={playerName} onChange={(e)=>setPlayerName(e.target.value)} />
                <Button variant="contained" onClick={joinAsPlayer}>Join Room</Button>
              </Stack>
            )}
          </div>
        </Stack>
      </Stack>
    </Paper>
  );
}
