import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Modal,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TambahAkun({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showSavePassword, setShowSavePassword] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Input Tidak Lengkap', 'Email dan password harus diisi.');
      return;
    }
    // Tampilkan modal simpan sandi
    setShowSavePassword(true);
  };

  // Fungsi untuk menyelesaikan proses dan kembali ke halaman Google
  const completeLogin = () => {
    const name = email; // Nama adalah bagian sebelum @
    const newAccount = {
      id: Date.now(),
      name: name.charAt(0).toUpperCase() + name.slice(1), // Kapitalisasi huruf pertama
      domain: 'gmail.com',
      isAdd: false,
    };
    // Kembali ke halaman Google dengan membawa data akun baru
    navigation.navigate('Google', { newAccount });
  };

  const handleSavePassword = () => {
    setShowSavePassword(false);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      completeLogin();
    }, 1200);
  };

  const handleDontSavePassword = () => {
    setShowSavePassword(false);
    // Langsung kembali tanpa notifikasi sukses
    completeLogin();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backButton}
      >
        <Ionicons name="arrow-back" size={24} color="#4285F4" />
      </TouchableOpacity>

      <View style={styles.container}>
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/300/300221.png' }}
          style={styles.logo}
        />
        <Text style={styles.title}>Sign in</Text>
        <Text style={styles.subtitle}>to continue to Madina Bakery</Text>

        {/* Input Email yang sudah dimodifikasi */}
        <View style={styles.emailInputContainer}>
          <Text style={styles.emailDomain}>@gmail.com</Text>
          <TextInput
            style={styles.emailInput}
            placeholder="masukan email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />
        </View>

        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.nextButton} onPress={handleLogin}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.forgotText}>Forgot email?</Text>
        </TouchableOpacity>
      </View>

      {/* ===== MODAL SIMPAN SANDI ===== */}
      <Modal transparent visible={showSavePassword} animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <Text style={styles.modalText}>
              Simpan sandi untuk login berikutnya?
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={handleDontSavePassword}
              >
                <Text style={styles.modalButtonText}>Nanti</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={handleSavePassword}
              >
                <Text style={styles.modalButtonText}>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* ===== MODAL BERHASIL DISIMPAN ===== */}
      <Modal transparent visible={showSuccess}>
        <View style={styles.modalBackdrop}>
          <View style={styles.successModal}>
            <Text>✅ Sandi berhasil disimpan</Text>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    padding: 30,
    paddingTop: 80,
  },
  backButton: {
    position: 'absolute',
    top: 45,
    left: 20,
    zIndex: 10,
  },
  logo: {
    width: 60,
    height: 60,
    alignSelf: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 15,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#555',
    marginBottom: 30,
  },
  emailInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 15,
  },
  emailInput: {
    flex: 1,
    padding: 14,
    fontSize: 16,
  },
  emailDomain: {
    paddingLeft: 14,
    fontSize: 16,
    color: '#555',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 14,
    marginBottom: 15,
    fontSize: 16,
  },
  nextButton: {
    backgroundColor: '#4285F4',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  forgotText: {
    color: '#4285F4',
    fontWeight: 'bold',
    marginTop: 20,
  },
  // Modal Styles
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  modalText: {
    fontSize: 16,
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 25,
  },
  modalButton: {
    padding: 8,
  },
  modalButtonText: {
    color: '#4285F4',
    fontSize: 16,
    fontWeight: '600',
  },
  successModal: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    alignSelf: 'center',
    position: 'absolute',
    bottom: 60,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
});