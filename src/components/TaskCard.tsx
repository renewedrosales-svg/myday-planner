import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

import { useTheme } from '../context/ThemeContext';
import { getTaskStatus } from '../utils/taskStatus';

export default function TaskCard({ item, index, onToggle, onDelete }: any) {
  const { colors } = useTheme();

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

  const style = getStatusStyle();

  return (
    <Animated.View
      entering={FadeInUp.delay(index * 60).springify()}
      style={animatedStyle}
    >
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
          <View style={styles.headerRow}>
            <Text style={[styles.title, { color: colors.text }]}>
              {item.title}
            </Text>

            <Text style={[styles.status, { color: style.color }]}>
              {status.toUpperCase()}
            </Text>
          </View>

          {item.description ? (
            <Text style={[styles.description, { color: colors.subtext }]}>
              {item.description}
            </Text>
          ) : null}

          <Text style={[styles.meta, { color: colors.subtext }]}>
            {item.task_date} • {item.task_time}
          </Text>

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
  );
}

const styles = StyleSheet.create({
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
  status: {
    fontSize: 10,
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
});