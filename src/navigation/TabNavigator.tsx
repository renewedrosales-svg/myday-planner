import React from 'react';
import {
  createBottomTabNavigator,
  BottomTabBarButtonProps,
} from '@react-navigation/bottom-tabs';

import {
  View,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import AddTaskScreen from '../screens/AddTaskScreen';
import CalendarScreen from '../screens/CalendarScreen';
import ProfileScreen from '../screens/ProfileScreen';

import { useTheme } from '../context/ThemeContext';

// ✅ Icons
import { Ionicons, Feather } from '@expo/vector-icons';

// ✅ Animation
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

const Tab = createBottomTabNavigator();

/**
 * 🎯 Floating Action Button (Animated)
 */
function FloatingButton(props: BottomTabBarButtonProps) {
  const { colors } = useTheme();

  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  // ✅ Extract ONLY what you need
  const { onPress, accessibilityState } = props;

  const isDisabled = accessibilityState?.disabled ?? false;

  return (
    <View style={styles.fabWrapper}>
      <Animated.View style={animatedStyle}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={onPress}
          disabled={isDisabled}
          onPressIn={() => {
            scale.value = withSpring(0.9);
          }}
          onPressOut={() => {
            scale.value = withSpring(1);
          }}
          style={[
            styles.fab,
            { backgroundColor: colors.primary },
          ]}
        >
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

export default function TabNavigator() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,

        tabBarStyle: {
          position: 'absolute',
          height: 65,
          backgroundColor: colors.card,
          borderTopWidth: 0,
          elevation: 8,

          // subtle shadow (iOS)
          shadowColor: '#000',
          shadowOpacity: 0.08,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: -2 },
        },

        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.subtext,

        tabBarIcon: ({ color, size, focused }) => {
          const iconSize = focused ? 26 : 22;

          switch (route.name) {
            case 'Home':
              return (
                <Ionicons
                  name={focused ? 'home' : 'home-outline'}
                  size={iconSize}
                  color={color}
                />
              );

            case 'Calendar':
              return (
                <Feather
                  name="calendar"
                  size={iconSize}
                  color={color}
                />
              );

            case 'Profile':
              return (
                <Ionicons
                  name={focused ? 'person' : 'person-outline'}
                  size={iconSize}
                  color={color}
                />
              );

            default:
              return null;
          }
        },
      })}
    >
      {/* LEFT */}
      <Tab.Screen
        name="Home"
        component={HomeScreen}
      />

      {/* CENTER (FAB) */}
      <Tab.Screen
        name="AddTask"
        component={AddTaskScreen}
        options={{
          tabBarButton: (props) => (
            <FloatingButton {...props} />
          ),
        }}
      />

      {/* RIGHT */}
      <Tab.Screen
        name="Calendar"
        component={CalendarScreen}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  fabWrapper: {
    position: 'absolute',
    bottom: 18,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  fab: {
    width: 62,
    height: 62,
    borderRadius: 31,
    alignItems: 'center',
    justifyContent: 'center',

    // Android shadow
    elevation: 6,

    // iOS shadow
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
});