import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Alert, // Import Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Register({ navigation }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegister = async  () => {
    // Cek apakah ada kolom yang kosong
    if (
      !username.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      Alert.alert('Input Tidak Lengkap', 'Harap pastikan semua kolom telah diisi untuk melanjutkan registrasi.');
      return; // Hentikan eksekusi jika ada kolom kosong
    }

        if (password !== confirmPassword) {
      Alert.alert(
        "Registrasi Gagal",
        "Password dan Konfirmasi Password tidak cocok"
      );
      return;
    }
    try {

  const response = await fetch(
  "http://192.168.1.63:8000/api/register",
  {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: username,
      email,
      phone,
      address,
      password,
    }),
  }
);

  const data = await response.json();
if (data.success) {

  // simpan token
  await AsyncStorage.setItem(
    "token",
    data.token
  );

  // simpan user
  await AsyncStorage.setItem(
    "user",
    JSON.stringify(data.user)
  );

  Alert.alert(
    "Sukses",
    "Registrasi berhasil"
  );

  navigation.replace("Main");

}
 else {

    Alert.alert(
      "Gagal",
      data.message
    );

  }

} catch (error) {

  console.log(error);

  Alert.alert(
    "Error",
    "Tidak dapat terhubung ke server"
  );

}

};
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* 1. Top Section (Header Area) */}
        <View style={styles.topSection}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButtonBox}>
            <Text style={styles.backButtonIcon}>‹</Text>
          </TouchableOpacity>
        </View>

        {/* 2. Middle Section (Form Card) */}
        <View style={styles.formCard}>
          <Text style={styles.title}>
            Selamat Datang Kembali!{'\n'}Senang Bertemu Anda Lagi!
          </Text>

          {/* Form input group */}
          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#9A9A9A"
            value={username}
            onChangeText={setUsername}
          />
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#9A9A9A"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
          <TextInput
            style={styles.input} 
            placeholder="No Hp"
            placeholderTextColor="#9A9A9A"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
          <TextInput
            style={styles.input}
            placeholder="Alamat"
            placeholderTextColor="#9A9A9A"
            value={address}
            onChangeText={setAddress}
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#9A9A9A"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          <TextInput
            style={styles.input}
            placeholder="Confirm password"
            placeholderTextColor="#9A9A9A"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />

          {/* Primary Button */}
          <TouchableOpacity style={styles.primaryButton} onPress={handleRegister}>
            <Text style={styles.primaryButtonText}>Agree and Register</Text>
          </TouchableOpacity>

          {/* 3. Bottom Section */}
          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Or Login with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Login Buttons */}
          <View style={styles.socialLoginContainer}>
            <TouchableOpacity style={styles.socialButton} onPress={() => navigation.navigate('Facebook')}>
              <Image
                source={{ uri: 'https://cdn-icons-png.flaticon.com/512/733/733547.png' }}
                style={styles.socialIcon}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton} onPress={() => navigation.navigate('Google')}>
              <Image
                source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png' }}
                style={styles.socialIcon}
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFEED5', // Cream Soft
  },
  scrollContainer: {
    flexGrow: 1,
  },
  topSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  backButtonBox: {
    width: 40,
    height: 40,
    backgroundColor: '#E79C75', // Peach Soft
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonIcon: {
    fontSize: 24,
    color: '#000',
    fontWeight: 'bold',
  },
  formCard: {
    flex: 1,
    backgroundColor: '#E79C75', // Peach Soft
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: 25,
    paddingTop: 30,
    paddingBottom: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 25,
    lineHeight: 28,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    height: 55,
    paddingHorizontal: 18,
    marginBottom: 15,
    fontSize: 15,
  },
  primaryButton: {
    backgroundColor: '#000000',
    height: 50,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#DDDDDD',
  },
  dividerText: {
    marginHorizontal: 15,
    color: '#FFFFFF',
    fontSize: 14,
  },
  socialLoginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },
  socialButton: {
    backgroundColor: '#FFFFFF',
    width: 80,
    height: 50,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DDDDDD',
  },
  socialIcon: {
    width: 28,
    height: 28,
  },
});
