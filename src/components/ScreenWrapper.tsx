import React from 'react';
import Animated, { FadeIn } from 'react-native-reanimated';

export default function ScreenWrapper({ children }: any) {
  return (
    <Animated.View
      entering={FadeIn.duration(300)}
      style={{ flex: 1 }}
    >
      {children}
    </Animated.View>
  );
}