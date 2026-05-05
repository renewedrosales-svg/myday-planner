import React, { useEffect, useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';

import { Calendar } from 'react-native-calendars';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { getTasks } from '../services/tasks';
import { useTheme } from '../context/ThemeContext';

// ✅ IMPORT YOUR NEW COMPONENT
import CalendarTaskCard from '../components/CalendarTaskCard';

export default function CalendarScreen() {
  const { colors } = useTheme();

  const [tasks, setTasks] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>('');

  /**
   * 📌 FETCH TASKS
   */
  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  /**
   * 📌 FILTER TASKS
   */
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => task.task_date === selectedDate);
  }, [tasks, selectedDate]);

  /**
   * 📌 TASK COUNT
   */
  const getTaskCount = useCallback(
    (date: string) => {
      return tasks.filter((t) => t.task_date === date).length;
    },
    [tasks]
  );

  /**
   * 📌 CALENDAR MARKINGS
   */
  const markedDates = useMemo(() => {
    return tasks.reduce((acc: any, task) => {
      if (!task.task_date) return acc;

      const existing = acc[task.task_date] || { dots: [] };

      let color = colors.primary;

      if (task.priority === 'High') color = colors.danger;
      if (task.priority === 'Medium') color = colors.warning;
      if (task.priority === 'Low') color = colors.success;

      acc[task.task_date] = {
        ...existing,
        dots: [...(existing.dots || []), { color }],
      };

      return acc;
    }, {});
  }, [tasks, colors]);

  /**
   * 📌 RENDER ITEM (NO HOOKS HERE ✅)
   */
  const renderItem = useCallback(
    ({ item, index }: any) => (
      <CalendarTaskCard
        item={item}
        index={index}
        colors={colors}
      />
    ),
    [colors]
  );

  return (
    <Animated.View
      entering={FadeInDown.springify()}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* 📅 CALENDAR */}
      <Calendar
        onDayPress={(day) => setSelectedDate(day.dateString)}
        markingType="multi-dot"
        markedDates={{
          ...markedDates,
          ...(selectedDate && {
            [selectedDate]: {
              ...(markedDates[selectedDate] || {}),
              selected: true,
              selectedColor: colors.primary,
            },
          }),
        }}
        theme={{
          backgroundColor: colors.background,
          calendarBackground: colors.background,
          dayTextColor: colors.text,
          monthTextColor: colors.text,
          arrowColor: colors.primary,
          todayTextColor: colors.primary,
          textDisabledColor: colors.subtext,
        }}
      />

      {/* 📊 SUMMARY */}
      <View style={styles.summary}>
        <Text style={[styles.header, { color: colors.text }]}>
          {selectedDate
            ? `${getTaskCount(selectedDate)} task(s)`
            : 'Select a date'}
        </Text>

        {!!selectedDate && (
          <Text style={[styles.dateText, { color: colors.subtext }]}>
            {selectedDate}
          </Text>
        )}
      </View>

      {/* 📋 TASK LIST */}
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 50 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.subtext }]}>
            No tasks for this date
          </Text>
        }
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  summary: {
    marginVertical: 12,
  },
  header: {
    fontSize: 18,
    fontWeight: '600',
  },
  dateText: {
    fontSize: 12,
    marginTop: 2,
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 14,
  },
});