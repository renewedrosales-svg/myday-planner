import AsyncStorage from '@react-native-async-storage/async-storage';

const TASKS_KEY = 'MYDAY_TASKS_CACHE';
const QUEUE_KEY = 'MYDAY_PENDING_TASKS';

/**
 * 📌 TASK CACHE
 */
export const saveTasksToCache = async (tasks: any[]) => {
  await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};

export const loadTasksFromCache = async () => {
  const data = await AsyncStorage.getItem(TASKS_KEY);
  return data ? JSON.parse(data) : [];
};

/**
 * 📌 QUEUE SYSTEM (OFFLINE TASKS)
 */
export const addToQueue = async (task: any) => {
  const existing = await loadQueue();
  const updated = [...existing, task];
  await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(updated));
};

export const loadQueue = async () => {
  const data = await AsyncStorage.getItem(QUEUE_KEY);
  return data ? JSON.parse(data) : [];
};

export const clearQueue = async () => {
  await AsyncStorage.removeItem(QUEUE_KEY);
};