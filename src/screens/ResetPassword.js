import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ResetPassword({ navigation }) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleResetPassword = () => {
    if (!newPassword.trim() || !confirmPassword.trim()) {
      Alert.alert(
        'Input Tidak Lengkap',
        'Harap isi kolom Password Baru dan Konfirmasi Password terlebih dahulu.'
      );
    } else {
      Alert.alert(
        'Password Berhasil Diubah',
        'Kata sandi Anda telah berhasil diperbarui. Silakan masuk kembali.',
        [{ text: 'OK', onPress: () => navigation.navigate('LoginPage') }]
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          {/* 1. Bagian Atas (Header Area) */}
          <View style={styles.headerArea}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>
          </View>

          {/* 2. Bagian Tengah (Main Content / Card) */}
          <View style={styles.contentCard}>
            <Text style={styles.title}>Create new password</Text>
            <Text style={styles.description}>
              Kata sandi baru Anda harus berbeda dari yang pernah digunakan sebelumnya.
            </Text>

            {/* Input Fields */}
            <TextInput
              style={styles.input}
              placeholder="Password Baru"
              placeholderTextColor="#9A9A9A"
              secureTextEntry
              value={newPassword}
              onChangeText={setNewPassword}
            />
            <TextInput
              style={styles.input}
              placeholder="Konfirmasi Password"
              placeholderTextColor="#9A9A9A"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />

            {/* Tombol Reset */}
            <TouchableOpacity
              style={styles.resetButton}
              onPress={handleResetPassword}
            >
              <Text style={styles.resetButtonText}>Atur Ulang Password</Text>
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
    backgroundColor: '#E79C75',
    paddingTop: 20,
  },
  // 1. Header Area
  headerArea: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  backButton: {
    width: 45,
    height: 45,
    backgroundColor: '#FFF',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // 2. Content Card
  contentCard: {
    flex: 1,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: 30,
    paddingTop: 30,
  },
  // C. Judul
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 10,
  },
  // D. Deskripsi
  description: {
    fontSize: 15,
    color: '#555',
    lineHeight: 22,
    marginBottom: 30,
  },
  // E. Input Field
  input: {
    backgroundColor: '#F5F5F5',
    height: 60,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    color: '#000',
  },
  // F. Tombol Reset
  resetButton: {
    backgroundColor: '#151515',
    paddingVertical: 15,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600', // Semibold
  },
});