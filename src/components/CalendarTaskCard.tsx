import React, { memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import Animated, {
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

type Props = {
  item: any;
  index: number;
  colors: any;
};

const CalendarTaskCard = ({ item, index, colors }: Props) => {
  const scale = useSharedValue(1);

  /**
   * 🎯 Scale Animation
   */
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  /**
   * 🎯 Priority Color
   */
  const priorityColor =
    item.priority === 'High'
      ? colors.danger
      : item.priority === 'Medium'
      ? colors.warning
      : colors.success;

  return (
    // ✅ WRAPPER for layout animation (fixes warning)
    <Animated.View entering={FadeInUp.delay(index * 50).springify()}>
      {/* ✅ INNER animated view for transform */}
      <Animated.View style={animatedStyle}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPressIn={() => {
            scale.value = withSpring(0.97);
          }}
          onPressOut={() => {
            scale.value = withSpring(1);
          }}
        >
          <View
            style={[
              styles.card,
              { backgroundColor: colors.card },
            ]}
          >
            {/* HEADER ROW */}
            <View style={styles.row}>
              <Text style={[styles.time, { color: colors.subtext }]}>
                {item.task_time}
              </Text>

              <View
                style={[
                  styles.priorityBadge,
                  { backgroundColor: priorityColor },
                ]}
              />
            </View>

            {/* TITLE */}
            <Text style={[styles.title, { color: colors.text }]}>
              {item.title}
            </Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
};

/**
 * 🚀 Prevent unnecessary re-renders
 */
export default memo(CalendarTaskCard);

const styles = StyleSheet.create({
  card: {
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  time: {
    fontSize: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    marginTop: 4,
  },
  priorityBadge: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});