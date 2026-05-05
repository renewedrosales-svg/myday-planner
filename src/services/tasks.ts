import { supabase } from './supabase';
import { scheduleTaskNotification } from './notifications';
import { getUserProfile } from './profile';

import NetInfo from '@react-native-community/netinfo';

import {
  saveTasksToCache,
  loadTasksFromCache,
  addToQueue,
} from '../utils/storage';

/**
 * 📌 CREATE TASK (ONLINE + OFFLINE + NOTIFICATIONS)
 */
export const createTask = async (
  title: string,
  description: string,
  task_date: string,
  task_time: string,
  category: string,
  priority: string
) => {
  try {
    const netState = await NetInfo.fetch();

    /**
     * 🔊 Get notification sound (safe fallback for offline)
     */
    let userSound = 'default';

    try {
      const profile = await getUserProfile();
      if (profile?.notification_sound) {
        userSound = profile.notification_sound;
      }
    } catch {
      // silent fallback (important for offline)
    }

    /**
     * 🆕 Base task object (used for offline + UI instantly)
     */
    const newTask = {
      id: Date.now().toString(), // temp ID for offline mode
      title,
      description,
      task_date,
      task_time,
      category,
      priority,
      is_completed: false,
    };

    /**
     * 🔴 OFFLINE MODE
     */
    if (!netState.isConnected) {
      console.log('📴 Offline → saving task locally');

      // Save for later sync
      await addToQueue(newTask);

      // Update cache instantly
      const cached = await loadTasksFromCache();
      const updated = [newTask, ...(cached || [])];
      await saveTasksToCache(updated);

      /**
       * 🔔 ✅ Schedule notification OFFLINE
       */
      await scheduleTaskNotification(
        title,
        task_date,
        task_time,
        userSound
      );

      return newTask;
    }

    /**
     * 🟢 ONLINE MODE
     */
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      throw new Error('User not authenticated');
    }

    const { data, error } = await supabase
      .from('tasks')
      .insert([
        {
          user_id: user.id,
          title,
          description,
          task_date,
          task_time,
          category,
          priority,
          is_completed: false,
        },
      ])
      .select()
      .single();

    if (error) throw error;

    /**
     * 🔔 Schedule notification (ONLINE)
     */
    await scheduleTaskNotification(
      title,
      task_date,
      task_time,
      userSound
    );

    /**
     * 💾 Update cache with fresh DB data
     */
    const cached = await loadTasksFromCache();
    const updated = [data, ...(cached || [])];
    await saveTasksToCache(updated);

    return data;
  } catch (error) {
    console.log('Create Task Error:', error);
    throw error;
  }
};

/**
 * 📌 GET TASKS (ONLINE + OFFLINE SUPPORT)
 */
export const getTasks = async () => {
  try {
    const netState = await NetInfo.fetch();

    /**
     * 🔴 OFFLINE → LOAD CACHE
     */
    if (!netState.isConnected) {
      console.log('📴 Offline → loading cached tasks');
      return await loadTasksFromCache();
    }

    /**
     * 🟢 ONLINE → FETCH FROM SUPABASE
     */
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', user.id)
      .order('task_date', { ascending: true });

    if (error) throw error;

    /**
     * 💾 Cache latest tasks
     */
    await saveTasksToCache(data || []);

    return data;
  } catch (error) {
    console.log('Get Tasks Error:', error);

    /**
     * 🟡 Fallback → cached data
     */
    return await loadTasksFromCache();
  }
};

/**
 * 📌 TOGGLE TASK COMPLETE (ONLINE ONLY)
 */
export const toggleTaskCompletion = async (
  id: string,
  currentState: boolean
) => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error('Offline: cannot update task');
  }

  const { error } = await supabase
    .from('tasks')
    .update({ is_completed: !currentState })
    .eq('id', id);

  if (error) throw error;
};

/**
 * 📌 DELETE TASK (ONLINE ONLY)
 */
export const deleteTask = async (id: string) => {
  const netState = await NetInfo.fetch();

  if (!netState.isConnected) {
    throw new Error('Offline: cannot delete task');
  }

  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id);

  if (error) throw error;
};
