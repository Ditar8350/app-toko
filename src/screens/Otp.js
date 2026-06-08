import React, { useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function Otp({ navigation }) {
  const r0 = useRef();
  const r1 = useRef();
  const r2 = useRef();
  const r3 = useRef();

  const focusNext = (val, nextRef) => {
    if (val && nextRef && nextRef.current) nextRef.current.focus();
  };

  return (
    <View style={styles.container}>
      {/* Tombol Back */}
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color="#000" />
      </TouchableOpacity>

      {/* Card Putih */}
      <View style={styles.whiteCard}>
        <Text style={styles.title}>OTP Verification</Text>
        <Text style={styles.subtitle}>
          Masukkan kode verifikasi yang baru saja kami kirimkan ke alamat email Anda.
        </Text>

        <View style={styles.otpContainer}>
          <TextInput ref={r0} style={styles.otpInput} keyboardType="number-pad" maxLength={1} onChangeText={(v) => focusNext(v, r1)} />
          <TextInput ref={r1} style={styles.otpInput} keyboardType="number-pad" maxLength={1} onChangeText={(v) => focusNext(v, r2)} />
          <TextInput ref={r2} style={styles.otpInput} keyboardType="number-pad" maxLength={1} onChangeText={(v) => focusNext(v, r3)} />
          <TextInput ref={r3} style={styles.otpInput} keyboardType="number-pad" maxLength={1} onChangeText={() => {}} />
        </View>

        <TouchableOpacity style={styles.verifyBtn} onPress={() => navigation.navigate('ResetPassword')}>
          <Text style={styles.verifyBtnText}>Verify</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E79C75',
    paddingTop: 40,
  },
  backButton: {
    backgroundColor: "#FFF",
    width: 45,
    height: 45,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 20,
  },
  whiteCard: {
    backgroundColor: "#FFF",
    marginTop: 40,
    flex: 1,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: "#555",
    marginBottom: 30,
    lineHeight: 22,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  otpInput: {
    width: 60,
    height: 60,
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '700',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  verifyBtn: {
    backgroundColor: '#151515',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  verifyBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
