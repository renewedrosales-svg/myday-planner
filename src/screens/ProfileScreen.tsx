//VERSION 1
/*
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';

import Animated, {
  FadeInDown,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

import { useTheme } from '../context/ThemeContext';
import { supabase } from '../services/supabase';
import {
  getUserProfile,
  updateNotificationSound,
} from '../services/profile';
import { NOTIFICATION_SOUNDS } from '../utils/sounds';

export default function ProfileScreen() {
  const { colors, theme, toggleTheme } = useTheme();

  const [profile, setProfile] = useState<any>(null);
  const [avatar, setAvatar] = useState<string | null>(null);

  const avatarScale = useSharedValue(1);
  const buttonScale = useSharedValue(1);

  const avatarStyle = useAnimatedStyle(() => ({
    transform: [{ scale: avatarScale.value }],
  }));

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const fetchProfile = async () => {
    try {
      const data = await getUserProfile();
      setProfile(data);
      setAvatar(data?.avatar_url || null);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const pickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Permission required');
      return;
    }

    avatarScale.value = withSpring(0.95);

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 0.7,
    });

    avatarScale.value = withSpring(1);

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setAvatar(uri);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const renderSoundOption = (item: any) => {
    const isActive =
      profile?.notification_sound === item.value;

    return (
      <TouchableOpacity
        key={item.value}
        activeOpacity={0.85}
        style={[
          styles.soundItem,
          {
            backgroundColor: isActive
              ? colors.primary
              : colors.card,
          },
        ]}
        onPress={async () => {
          await updateNotificationSound(item.value);
          fetchProfile();
        }}
      >
        <Text
          style={{
            color: isActive ? '#fff' : colors.text,
            fontSize: 13,
          }}
        >
          {item.label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <Animated.View
      entering={FadeInDown.springify()}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      // 👤 PROFILE HEADER
      <View style={styles.header}>
        <Animated.View style={avatarStyle}>
          <TouchableOpacity onPress={pickImage} activeOpacity={0.9}>
            <Image
              source={{
                uri:
                  avatar ||
                  'https://www.gravatar.com/avatar/?d=mp',
              }}
              style={styles.avatar}
            />
          </TouchableOpacity>
        </Animated.View>

        <Text style={[styles.name, { color: colors.text }]}>
          {profile?.full_name || 'User'}
        </Text>

        <Text style={[styles.email, { color: colors.subtext }]}>
          {profile?.email}
        </Text>
      </View>

      // 🎨 THEME CARD 
      <View
        style={[
          styles.card,
          { backgroundColor: colors.card },
        ]}
      >
        <Text style={[styles.cardTitle, { color: colors.text }]}>
          Appearance
        </Text>

        <Text style={{ color: colors.subtext }}>
          Theme: {theme.toUpperCase()}
        </Text>

        <Animated.View style={buttonStyle}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPressIn={() =>
              (buttonScale.value = withSpring(0.96))
            }
            onPressOut={() =>
              (buttonScale.value = withSpring(1))
            }
            style={[
              styles.button,
              { backgroundColor: colors.primary },
            ]}
            onPress={toggleTheme}
          >
            <Text style={styles.buttonText}>
              Toggle Theme
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>

      // 🔊 SOUND CARD
      <View
        style={[
          styles.card,
          { backgroundColor: colors.card },
        ]}
      >
        <Text style={[styles.cardTitle, { color: colors.text }]}>
          Notification Sound
        </Text>

        <View style={styles.soundList}>
          {NOTIFICATION_SOUNDS.map(renderSoundOption)}
        </View>
      </View>

      // 📢 ADS
      <View
        style={[
          styles.adsBox,
          { backgroundColor: colors.card },
        ]}
      >
        <Text style={{ color: colors.subtext }}>
          Ads Placeholder Section
        </Text>
      </View>

      // 🚪 LOGOUT
      <TouchableOpacity
        style={[
          styles.logout,
          { backgroundColor: colors.danger },
        ]}
        onPress={handleLogout}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  name: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 10,
  },
  email: {
    marginTop: 4,
    fontSize: 13,
  },
  card: {
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 10,
  },
  button: {
    marginTop: 10,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  soundList: {
    marginTop: 6,
  },
  soundItem: {
    padding: 10,
    borderRadius: 10,
    marginBottom: 6,
    alignItems: 'center',
  },
  adsBox: {
    height: 80,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  logout: {
    marginTop: 20,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontWeight: '600',
  },
});
*/

//VERSION 2

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';

import Animated, {
  FadeInDown,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

import { useTheme } from '../context/ThemeContext';
import { supabase } from '../services/supabase';
import {
  getUserProfile,
  updateNotificationSound,
} from '../services/profile';
import { NOTIFICATION_SOUNDS } from '../utils/sounds';

export default function ProfileScreen() {
  const { colors, theme, toggleTheme } = useTheme();

  const [profile, setProfile] = useState<any>(null);
  const [avatar, setAvatar] = useState<string | null>(null);

  const avatarScale = useSharedValue(1);
  const buttonScale = useSharedValue(1);

  const avatarStyle = useAnimatedStyle(() => ({
    transform: [{ scale: avatarScale.value }],
  }));

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const fetchProfile = async () => {
    try {
      const data = await getUserProfile();
      setProfile(data);
      setAvatar(data?.avatar_url || null);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const pickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Permission required');
      return;
    }

    avatarScale.value = withSpring(0.95);

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 0.7,
    });

    avatarScale.value = withSpring(1);

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setAvatar(uri);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const renderSoundOption = (item: any) => {
    const isActive =
      profile?.notification_sound === item.value;

    return (
      <TouchableOpacity
        key={item.value}
        activeOpacity={0.85}
        style={[
          styles.soundItem,
          {
            backgroundColor: isActive
              ? colors.primary
              : colors.card,
          },
        ]}
        onPress={async () => {
          await updateNotificationSound(item.value);
          fetchProfile();
        }}
      >
        <Text
          style={{
            color: isActive ? '#fff' : colors.text,
            fontSize: 13,
          }}
        >
          {item.label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <Animated.View
      entering={FadeInDown.springify()}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* 👤 PROFILE HEADER */}
      <View style={styles.header}>
        <Animated.View style={avatarStyle}>
          <TouchableOpacity onPress={pickImage} activeOpacity={0.9}>
            <Image
              source={{
                uri:
                  avatar ||
                  'https://www.gravatar.com/avatar/?d=mp',
              }}
              style={styles.avatar}
            />
          </TouchableOpacity>
        </Animated.View>

        <Text style={[styles.name, { color: colors.text }]}>
          {profile?.full_name || 'User'}
        </Text>

        <Text style={[styles.email, { color: colors.subtext }]}>
          {profile?.email}
        </Text>
      </View>

      {/* 🎨 THEME CARD */}
      <View
        style={[
          styles.card,
          { backgroundColor: colors.card },
        ]}
      >
        <Text style={[styles.cardTitle, { color: colors.text }]}>
          Appearance
        </Text>

        <Text style={{ color: colors.subtext }}>
          Theme: {theme.toUpperCase()}
        </Text>

        <Animated.View style={buttonStyle}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPressIn={() =>
              (buttonScale.value = withSpring(0.96))
            }
            onPressOut={() =>
              (buttonScale.value = withSpring(1))
            }
            style={[
              styles.button,
              { backgroundColor: colors.primary },
            ]}
            onPress={toggleTheme}
          >
            <Text style={styles.buttonText}>
              Toggle Theme
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* 🔊 SOUND CARD */}
      <View
        style={[
          styles.card,
          { backgroundColor: colors.card },
        ]}
      >
        <Text style={[styles.cardTitle, { color: colors.text }]}>
          Notification Sound
        </Text>

        <View style={styles.soundList}>
          {NOTIFICATION_SOUNDS.map(renderSoundOption)}
        </View>
      </View>

      {/* 📢 ADS */}
      <View
        style={[
          styles.adsBox,
          { backgroundColor: colors.card },
        ]}
      >
        <Text style={{ color: colors.subtext }}>
          Ads Placeholder Section
        </Text>
      </View>

      {/* 🚪 LOGOUT */}
      <TouchableOpacity
        style={[
          styles.logout,
          { backgroundColor: colors.danger },
        ]}
        onPress={handleLogout}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  name: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 10,
  },
  email: {
    marginTop: 4,
    fontSize: 13,
  },
  card: {
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 10,
  },
  button: {
    marginTop: 10,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  soundList: {
    marginTop: 6,
  },
  soundItem: {
    padding: 10,
    borderRadius: 10,
    marginBottom: 6,
    alignItems: 'center',
  },
  adsBox: {
    height: 80,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  logout: {
    marginTop: 20,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontWeight: '600',
  },
});