import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { Button, TextField, List, ListItem, ListItemText, Stack, Paper } from '@mui/material';
import Room from './Room';

export default function RoomList() {
  const [rooms, setRooms] = useState([]);
  const [name, setName] = useState('');
  const [joinedRoom, setJoinedRoom] = useState(null);

  useEffect(() => {
    fetchRooms();
    const sub = supabase.channel('rooms-list')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'rooms' }, payload => {
        fetchRooms();
      })
      .subscribe();
    return () => supabase.removeChannel(sub);
  }, []);

  async function fetchRooms() {
    const { data } = await supabase.from('rooms').select('*').order('created_at', { ascending: false });
    setRooms(data || []);
  }

  async function createRoom() {
    const { data } = await supabase.from('rooms').insert({ name }).select().single();
    setName('');
    setJoinedRoom(data);
  }

  async function joinRoom(room) {
    setJoinedRoom(room);
  }

  if (joinedRoom) {
    return <Room room={joinedRoom} onLeave={() => setJoinedRoom(null)} />;
  }

  return (
    <Paper sx={{p:2}}>
      <Stack spacing={2}>
        <Stack direction="row" spacing={1}>
          <TextField label="New room name" value={name} onChange={(e)=>setName(e.target.value)} />
          <Button variant="contained" onClick={createRoom}>Create</Button>
        </Stack>

        <List>
          {rooms.map(r => (
            <ListItem key={r.id} secondaryAction={<Button onClick={()=>joinRoom(r)}>Join</Button>}>
              <ListItemText primary={r.name || 'Room'} secondary={r.status} />
            </ListItem>
          ))}
        </List>
      </Stack>
    </Paper>
  );
}
