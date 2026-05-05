import NetInfo from '@react-native-community/netinfo';
import { loadQueue, clearQueue } from '../utils/storage';
import { supabase } from './supabase';

export const syncPendingTasks = async () => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) return;

  const queue = await loadQueue();

  if (!queue.length) return;

  console.log('🔄 Syncing pending tasks:', queue.length);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  for (const task of queue) {
    try {
      await supabase.from('tasks').insert([
        {
          ...task,
          user_id: user.id,
        },
      ]);
    } catch (error) {
      console.log('Sync error:', error);
    }
  }

  await clearQueue();
  console.log('✅ Sync complete');
};