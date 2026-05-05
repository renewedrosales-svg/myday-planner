import React, { useEffect, useState, memo, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';

import Animated, {
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

import {
  getTasks,
  toggleTaskCompletion,
  deleteTask,
} from '../services/tasks';

import {
  getTaskStatus,
  sortTasksByPriority,
} from '../utils/taskStatus';

import { useTheme } from '../context/ThemeContext';
import { useNetworkStatus } from '../utils/network';

/**
 * 🎯 TASK CARD (FIXED: separated animations)
 */
const TaskCard = memo(({ item, index, colors, onToggle, onDelete }: any) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const status = getTaskStatus(item);

  const getStatusStyle = () => {
    switch (status) {
      case 'overdue':
        return { color: colors.danger, borderColor: colors.danger };
      case 'today':
        return { color: colors.warning, borderColor: colors.warning };
      case 'upcoming':
        return { color: colors.primary, borderColor: colors.primary };
      case 'completed':
        return { color: colors.success, borderColor: colors.success };
      default:
        return { color: colors.subtext, borderColor: colors.subtext };
    }
  };

  const getPriorityColor = () => {
    switch (item.priority) {
      case 'High':
        return colors.danger;
      case 'Medium':
        return colors.warning;
      case 'Low':
        return colors.success;
      default:
        return colors.subtext;
    }
  };

  const style = getStatusStyle();

  return (
    // ✅ OUTER = layout animation
    <Animated.View entering={FadeInUp.delay(index * 60).springify()}>
      
      {/* ✅ INNER = transform animation (fixes warning) */}
      <Animated.View style={animatedStyle}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPressIn={() => (scale.value = withSpring(0.97))}
          onPressOut={() => (scale.value = withSpring(1))}
        >
          <View
            style={[
              styles.card,
              {
                backgroundColor: colors.card,
                borderLeftColor: style.borderColor,
              },
            ]}
          >
            {/* HEADER */}
            <View style={styles.headerRow}>
              <Text style={[styles.title, { color: colors.text }]}>
                {item.title}
              </Text>

              <Text style={[styles.status, { color: style.color }]}>
                {status.toUpperCase()}
              </Text>
            </View>

            {/* DESCRIPTION */}
            {!!item.description && (
              <Text style={[styles.description, { color: colors.subtext }]}>
                {item.description}
              </Text>
            )}

            {/* META */}
            <Text style={[styles.meta, { color: colors.subtext }]}>
              {item.task_date} • {item.task_time}
            </Text>

            {/* BADGES */}
            <View style={styles.badges}>
              <View
                style={[
                  styles.badge,
                  { backgroundColor: colors.background },
                ]}
              >
                <Text style={{ color: colors.text, fontSize: 11 }}>
                  {item.category}
                </Text>
              </View>

              <View
                style={[
                  styles.badge,
                  { backgroundColor: getPriorityColor() },
                ]}
              >
                <Text style={{ color: '#fff', fontSize: 11 }}>
                  {item.priority}
                </Text>
              </View>
            </View>

            {/* ACTIONS */}
            <View style={styles.actions}>
              <TouchableOpacity
                style={[
                  styles.primaryButton,
                  {
                    backgroundColor: item.is_completed
                      ? colors.success
                      : colors.primary,
                  },
                ]}
                onPress={() => onToggle(item)}
              >
                <Text style={styles.buttonText}>
                  {item.is_completed ? 'Done' : 'Complete'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.ghostButton,
                  { borderColor: colors.danger },
                ]}
                onPress={() => onDelete(item.id)}
              >
                <Text style={[styles.ghostText, { color: colors.danger }]}>
                  Delete
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
});

export default function HomeScreen() {
  const { colors } = useTheme();
  const isConnected = useNetworkStatus();

  const [tasks, setTasks] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(sortTasksByPriority(data || []));
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  useEffect(() => {
    fetchTasks();
    const interval = setInterval(fetchTasks, 60000);
    return () => clearInterval(interval);
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTasks();
    setRefreshing(false);
  };

  const handleToggle = async (task: any) => {
    try {
      await toggleTaskCompletion(task.id, task.is_completed);
      fetchTasks();
    } catch (error: any) {
      Alert.alert(
        'Action Failed',
        isConnected
          ? error.message
          : 'Offline: cannot update task'
      );
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTask(id);
      fetchTasks();
    } catch (error: any) {
      Alert.alert(
        'Action Failed',
        isConnected
          ? error.message
          : 'Offline: cannot delete task'
      );
    }
  };

  /**
   * ✅ Stable renderItem (performance fix)
   */
  const renderItem = useCallback(
    ({ item, index }: any) => (
      <TaskCard
        item={item}
        index={index}
        colors={colors}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    ),
    [colors, tasks]
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {!isConnected && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineText}>Offline Mode</Text>
        </View>
      )}

      <Text style={[styles.header, { color: colors.text }]}>
        My Tasks
      </Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={{ paddingBottom: 70 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.subtext }]}>
            No tasks yet. Start planning your day ✨
          </Text>
        }
      />
    </View>
  );
}

/**
 * 🎨 STYLES (unchanged but clean)
 */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 14,
    paddingTop: 10,
  },
  header: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 12,
  },
  card: {
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    borderLeftWidth: 3,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  description: {
    marginTop: 4,
    fontSize: 13,
  },
  meta: {
    marginTop: 4,
    fontSize: 12,
  },
  status: {
    fontSize: 10,
    fontWeight: '600',
  },
  badges: {
    flexDirection: 'row',
    marginTop: 6,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginRight: 6,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 10,
  },
  primaryButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginRight: 8,
  },
  ghostButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
  },
  buttonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  ghostText: {
    fontSize: 13,
    fontWeight: '600',
  },
  empty: {
    textAlign: 'center',
    marginTop: 70,
    fontSize: 14,
  },
  offlineBanner: {
    backgroundColor: '#FF3B30',
    padding: 6,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 8,
  },
  offlineText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '500',
  },
});