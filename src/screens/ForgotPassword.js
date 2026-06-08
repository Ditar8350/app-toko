import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from '@expo/vector-icons';

export default function ForgotPassword() {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");

  return (
    <View style={styles.container}>

      {/* Tombol Back */}
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#000" />
      </TouchableOpacity>

      {/* Card Putih */}
      <View style={styles.whiteCard}>
        <Text style={styles.title}>Forgot Password?</Text>

        <Text style={styles.subtitle}>
          Jangan khawatir! Silakan masukkan alamat email yang terhubung dengan akun Anda.
        </Text>

        {/* Input Email */}
        <TextInput
          placeholder="Enter your email"
          placeholderTextColor="#999"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        {/* Tombol Kirim Kode → Ke OTP */}
        <TouchableOpacity
          style={styles.btnSend}
          onPress={() => {
            console.log("Pindah ke OTP...");
            navigation.navigate("Otp");
          }}
        >
          <Text style={styles.btnSendText}>Send Code</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E79C75",
    paddingTop: 40,
  },

  backBtn: {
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
  },

  subtitle: {
    fontSize: 15,
    color: "#555",
    marginTop: 10,
    lineHeight: 22,
  },

  input: {
    backgroundColor: "#F5F5F5",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginTop: 30,
    fontSize: 16,
  },

  btnSend: {
    backgroundColor: "#151515",
    paddingVertical: 15,
    marginTop: 20,
    borderRadius: 10,
    alignItems: "center",
  },

  btnSendText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
