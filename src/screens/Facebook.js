// src/screens/FacebookLogin.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FacebookLogin({ navigation }) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  // ✅ LOGIN + VALIDASI
  const handleLogin = () => {
    if (identifier.trim() === '' || password.trim() === '') {
      Alert.alert(
        'Login Gagal',
        'Silakan isi email/nomor dan password terlebih dahulu'
      );
      return;
    }

    // ✅ FORMALITAS → tetap ke Home
    navigation.replace('Main'); // Ganti ke 'Main'
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#1877F2" />
        </TouchableOpacity>
        <ScrollView contentContainerStyle={styles.container}>
          
          {/* LOGO FB */}
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/733/733547.png' }}
            style={styles.logo}
            resizeMode="contain"
          />
  
          {/* FORM */}
          <View style={styles.formBox}>
            <TextInput
              value={identifier}
              onChangeText={setIdentifier}
              placeholder="Mobile number or email"
              placeholderTextColor="#90949c"
              style={styles.input}
            />
  
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor="#90949c"
              secureTextEntry
              style={styles.input}
            />
  
            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
              <Text style={styles.loginButtonText}>Log In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flexGrow: 1,
    justifyContent: 'flex-start', // Mengubah posisi ke atas
    paddingTop: 100, // Menambah jarak dari atas
    paddingHorizontal: 30,
    alignItems: 'center',
  },

  /* LOGO */
  logo: {
    width: 70,
    height: 70,
    marginBottom: 30,
  },

  /* Kotak Form */
  formBox: {
    width: '100%',
    alignItems: 'center',
  },

  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#f5f6f7',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dddfe2',
    paddingHorizontal: 14,
    marginBottom: 12,
    fontSize: 15,
  },

  loginButton: {
    width: '100%',
    height: 47,
    backgroundColor: '#1877F2',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },

  loginButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },

  forgotText: {
    color: '#1877F2',
    marginVertical: 14,
    fontSize: 14,
  },

  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
    width: '100%',
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#dadde1',
  },

  orText: {
    marginHorizontal: 12,
    color: '#4b4f56',
    fontSize: 14,
  },

  createBtn: {
    backgroundColor: '#42B72A',
    width: '70%',
    height: 44,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },

  createBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },

  backButton: {
    position: 'absolute',
    top: 45,
    left: 15,
    zIndex: 10,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
