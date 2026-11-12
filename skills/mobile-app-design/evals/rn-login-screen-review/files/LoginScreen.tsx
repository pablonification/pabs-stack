import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, Image } from 'react-native';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const canSubmit = email.length > 0 && password.length >= 8;

  async function onLogin() {
    setLoading(true);
    try {
      const res = await fetch('https://api.example.com/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        Alert.alert('Error', 'Something went wrong');
      } else {
        navigation.replace('Home');
      }
    } catch (e) {
      Alert.alert('Error', 'Something went wrong');
    }
    setLoading(false);
  }

  return (
    <View style={styles.container}>
      <Image source={require('./logo.png')} style={styles.logo} />
      <Text style={styles.title} allowFontScaling={false}>WELCOME BACK!</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#BBBBBB"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#BBBBBB"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
        <Text style={styles.forgot} allowFontScaling={false}>Forgot password?</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, !canSubmit && { opacity: 0.4 }]}
        disabled={!canSubmit || loading}
        onPress={onLogin}
      >
        <Text style={styles.buttonText} allowFontScaling={false}>{loading ? '...' : 'SUBMIT'}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.register} allowFontScaling={false}>Don't have an account? Sign up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 44, paddingHorizontal: 30, backgroundColor: '#FFFFFF' },
  logo: { width: 80, height: 80, alignSelf: 'center', marginTop: 40, marginBottom: 20 },
  title: { fontSize: 26, fontWeight: '900', color: '#222', textAlign: 'center', marginBottom: 30 },
  input: { height: 40, borderWidth: 1, borderColor: '#EEEEEE', borderRadius: 20, paddingHorizontal: 15, marginBottom: 10, fontSize: 13 },
  forgot: { color: '#AAAAAA', fontSize: 11, textAlign: 'right', marginBottom: 25 },
  button: { backgroundColor: '#4FC3F7', height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
  register: { color: '#4FC3F7', fontSize: 12, textAlign: 'center', marginTop: 15 },
});
