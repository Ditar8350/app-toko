import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Image,
  Modal,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
export default function Google({ route, navigation }) {
  const [accounts, setAccounts] = useState([
    { id: 1, name: 'Dita Ramadani', domain: 'gmail.com', isAdd: false },
    { id: 2, name: 'Tambahkan akun', domain: 'gmail.com', isAdd: true },
  ]);

  const [selectedAccount, setSelectedAccount] = useState(null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showSavePassword, setShowSavePassword] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Menambahkan akun baru dari halaman TambahAkun
  React.useEffect(() => {
    if (route.params?.newAccount) {
      const newAccount = route.params.newAccount;
      // Tambahkan akun baru ke daftar, sebelum item 'Tambahkan akun'
      setAccounts(prev => [newAccount, ...prev.filter(acc => !acc.isAdd), prev.find(acc => acc.isAdd)]);
      navigation.setParams({ newAccount: null }); // Reset parameter
    }
  }, [route.params?.newAccount]);

  const handleNext = () => {
    if (password.trim() === '') return;
    setShowSavePassword(true);
  };

  // Fungsi untuk tombol kembali yang lebih cerdas
  const handleGoBack = () => {
    if (selectedAccount) {
      // Jika sedang di halaman password, kembali ke halaman pilih akun
      setSelectedAccount(null);
    } else {
      // Jika di halaman pilih akun, kembali ke halaman sebelumnya (Login)
      navigation.goBack();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <TouchableOpacity
        onPress={handleGoBack}
        style={styles.backButton}
      >
        <Ionicons name="arrow-back" size={24} color="#4285F4" />
      </TouchableOpacity>

      <View style={styles.container}>
        {/* LOGO */}
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/300/300221.png' }}
          style={styles.logo}
        />

        <Text style={styles.title}>Welcome</Text>

        {/* ===== PILIH AKUN ===== */}
        {!selectedAccount && (
          <View style={{ width: '100%' }}>
            <Text style={styles.chooseAccountText}>Choose an account</Text>

            {accounts.map(acc => (
              <TouchableOpacity
                key={acc.id}
                style={styles.accountItem}
                onPress={() => {
                  if (acc.isAdd) {
                    navigation.navigate('TambahAkun');
                  } else {
                    setSelectedAccount(acc);
                  }
                }}
              >
                <Text
                  style={[
                    styles.accountName,
                    acc.isAdd && styles.addAccountText,
                  ]}
                >
                  {acc.name}
                </Text>

                <Text style={styles.accountDomain}>@{acc.domain}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* ===== PASSWORD ===== */}
        {selectedAccount && (
          <View style={styles.passwordContainer}>
            <TouchableOpacity style={styles.selectedAccountBox} onPress={handleGoBack}>
              <Text style={styles.accountName}>
                {selectedAccount.name}
                <Text style={styles.accountDomain}>
                  {' '}@{selectedAccount.domain}
                </Text>
              </Text>
            </TouchableOpacity>

            <TextInput
              placeholder="Enter password"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              style={styles.input}
            />

            <TouchableOpacity
              style={styles.showPasswordRow}
              onPress={() => setShowPassword(!showPassword)}
            >
              <View
                style={[
                  styles.checkbox,
                  { backgroundColor: showPassword ? '#4285F4' : 'transparent' },
                ]}
              />
              <Text>Show password</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
              <Text style={styles.nextButtonText}>Next</Text>
            </TouchableOpacity>
          </View>
        )}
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
                onPress={() => navigation.replace('Main')} // Ganti ke 'Main'
              >
                <Text style={styles.modalButtonText}>Nanti</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => {
                  setShowSavePassword(false);
                  setShowSuccess(true);
                  setTimeout(() => navigation.replace('Main'), 1200);
                }}
              >
                <Text style={styles.modalButtonText}>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* ===== BERHASIL ===== */}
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
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, padding: 20 },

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
    marginTop: 50,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },

  chooseAccountText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 12,
  },

  accountItem: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  accountName: {
    fontSize: 16,
    fontWeight: '600',
  },

  addAccountText: {
    color: '#999',
    fontWeight: '400',
  },

  accountDomain: {
    fontWeight: '400',
    color: '#666',
  },

  passwordContainer: {
    marginTop: 30,
  },

  selectedAccountBox: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: 'center',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },

  showPasswordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: '#888',
    marginRight: 10,
  },

  nextButton: {
    alignSelf: 'flex-end',
    backgroundColor: '#4285F4',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 20,
  },

  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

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
  },
});
