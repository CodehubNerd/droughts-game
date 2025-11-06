import { useEffect } from 'react';
import { supabase } from '../supabaseClient';

// callback gets payload
export function useGameSubscription(gameId, onUpdate) {
  useEffect(() => {
    if (!gameId) return;
    const channel = supabase.channel(`public:games:id=eq.${gameId}`)
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'games', filter: `id=eq.${gameId}` },
        (payload) => {
          onUpdate && onUpdate(payload.new);
        })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [gameId]);
}
