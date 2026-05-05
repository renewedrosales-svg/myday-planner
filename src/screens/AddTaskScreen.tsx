import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';

import DateTimePicker from '@react-native-community/datetimepicker';

import Animated, {
  FadeInDown,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

import { createTask } from '../services/tasks';
import { useTheme } from '../context/ThemeContext';
import { requestNotificationPermission } from '../services/notifications';

export default function AddTaskScreen() {
  const { colors } = useTheme();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState(new Date());

  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);

  const [category, setCategory] = useState('Work');
  const [priority, setPriority] = useState('Medium');

  const buttonScale = useSharedValue(1);

  const animatedButton = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  useEffect(() => {
    requestNotificationPermission();
  }, []);

  const handleCreateTask = async () => {
    if (!title.trim()) {
      Alert.alert('Validation', 'Task title is required');
      return;
    }

    try {
      const task_date = date.toISOString().split('T')[0];
      const task_time = time.toTimeString().split(' ')[0];

      await createTask(
        title,
        description,
        task_date,
        task_time,
        category,
        priority
      );

      Alert.alert('Success', 'Task created successfully');

      setTitle('');
      setDescription('');
      setCategory('Work');
      setPriority('Medium');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const renderChip = (
    item: string,
    selected: string,
    setSelected: (val: string) => void
  ) => {
    const isActive = selected === item;

    return (
      <TouchableOpacity
        key={item}
        activeOpacity={0.8}
        onPress={() => setSelected(item)}
        style={[
          styles.chip,
          {
            backgroundColor: isActive ? colors.primary : colors.card,
            borderColor: isActive ? colors.primary : '#5E5EA',
          },
        ]}
      >
        <Text
          style={{
            color: isActive ? '#fff' : colors.text,
            fontSize: 12,
            fontWeight: '500',
          }}
        >
          {item}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <Animated.View
      entering={FadeInDown.springify()}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* HEADER */}
      <Text style={[styles.title, { color: colors.text }]}>
        Create Task
      </Text>

      {/* INPUTS */}
      <View style={styles.section}>
        <TextInput
          placeholder="Task Title"
          placeholderTextColor={colors.subtext}
          style={[
            styles.input,
            { backgroundColor: colors.card, color: colors.text },
          ]}
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          placeholder="Description (optional)"
          placeholderTextColor={colors.subtext}
          style={[
            styles.input,
            { backgroundColor: colors.card, color: colors.text },
          ]}
          value={description}
          onChangeText={setDescription}
        />
      </View>

      {/* CATEGORY */}
      <View style={styles.section}>
        <Text style={[styles.label, { color: colors.subtext }]}>
          Category
        </Text>
        <View style={styles.row}>
          {['Work', 'Personal', 'Study', 'Health'].map((item) =>
            renderChip(item, category, setCategory)
          )}
        </View>
      </View>

      {/* PRIORITY */}
      <View style={styles.section}>
        <Text style={[styles.label, { color: colors.subtext }]}>
          Priority
        </Text>
        <View style={styles.row}>
          {['Low', 'Medium', 'High'].map((item) =>
            renderChip(item, priority, setPriority)
          )}
        </View>
      </View>

      {/* DATE & TIME */}
      <View style={styles.section}>
        <TouchableOpacity
          style={[styles.pickerCard, { backgroundColor: colors.card }]}
          onPress={() => setShowDate(true)}
        >
          <Text style={{ color: colors.text }}>
            📅 {date.toDateString()}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.pickerCard, { backgroundColor: colors.card }]}
          onPress={() => setShowTime(true)}
        >
          <Text style={{ color: colors.text }}>
            ⏰ {time.toLocaleTimeString()}
          </Text>
        </TouchableOpacity>
      </View>

      {showDate && (
        <DateTimePicker
          value={date}
          mode="date"
          onChange={(e, selected) => {
            setShowDate(Platform.OS === 'ios');
            if (selected) setDate(selected);
          }}
        />
      )}

      {showTime && (
        <DateTimePicker
          value={time}
          mode="time"
          onChange={(e, selected) => {
            setShowTime(Platform.OS === 'ios');
            if (selected) setTime(selected);
          }}
        />
      )}

      {/* BUTTON */}
      <Animated.View style={animatedButton}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPressIn={() => (buttonScale.value = withSpring(0.96))}
          onPressOut={() => (buttonScale.value = withSpring(1))}
          style={[
            styles.button,
            { backgroundColor: colors.primary },
          ]}
          onPress={handleCreateTask}
        >
          <Text style={styles.buttonText}>Save Task</Text>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 18,
  },
  section: {
    marginBottom: 14,
  },
  input: {
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    fontSize: 14,
  },
  label: {
    marginBottom: 6,
    fontSize: 12,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
  },
  pickerCard: {
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },
  button: {
    marginTop: 10,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});