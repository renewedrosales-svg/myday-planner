import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

/**
 * 📌 Notification behavior (UPDATED FOR NEW EXPO TYPES)
 */
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true, // ✅ NEW REQUIRED
    shouldShowList: true,   // ✅ NEW REQUIRED
  }),
});

/**
 * 📌 Request permission
 */
export const requestNotificationPermission = async () => {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
};

/**
 * 📌 Android channel setup
 */
export const setupNotificationChannel = async () => {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.HIGH,
      sound: 'default',
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#4F46E5',
    });
  }
};

/**
 * 📌 Schedule notification (FIXED TRIGGER)
 */
export const scheduleTaskNotification = async (
  title: string,
  taskDate: string,
  taskTime: string,
  sound: string = 'default'
) => {
  try {
    const taskDateTime = new Date(`${taskDate}T${taskTime}`);
    const triggerDate = new Date(taskDateTime.getTime() - 5 * 60 * 1000);

    if (triggerDate <= new Date()) return;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Upcoming Task ⏰',
        body: `${title} starts in 5 minutes`,
        sound: sound === 'default' ? 'default' : sound, // ✅ dynamic sound
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: triggerDate,
      },
    });
  } catch (error) {
    console.log('Notification Error:', error);
  }
};