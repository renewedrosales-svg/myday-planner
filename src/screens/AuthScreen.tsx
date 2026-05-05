import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated,
} from 'react-native';

import { signIn, signUp } from '../services/auth';

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleAuth = async () => {
    try {
      if (isLogin) {
        await signIn(email, password);
        Alert.alert('Success', 'Logged in successfully');
      } else {
        await signUp(fullName, email, password);
        Alert.alert('Success', 'Account created');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <Text style={styles.title}>
        {isLogin ? 'Welcome Back 👋' : 'Create Account 🚀'}
      </Text>

      {!isLogin && (
        <TextInput
          placeholder="Full Name"
          placeholderTextColor="#888"
          style={styles.input}
          value={fullName}
          onChangeText={setFullName}
        />
      )}

      <TextInput
        placeholder="Email"
        placeholderTextColor="#888"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="#888"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleAuth}>
        <Text style={styles.buttonText}>
          {isLogin ? 'Login' : 'Sign Up'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
        <Text style={styles.toggle}>
          {isLogin
            ? "Don't have an account? Sign up"
            : 'Already have an account? Login'}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#0B0B0B',
  },
  title: {
    fontSize: 30,
    color: '#fff',
    marginBottom: 24,
    fontWeight: '700',
  },
  input: {
    backgroundColor: '#1A1A1A',
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    color: '#fff',
  },
  button: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
  toggle: {
    color: '#aaa',
    marginTop: 16,
    textAlign: 'center',
  },
});