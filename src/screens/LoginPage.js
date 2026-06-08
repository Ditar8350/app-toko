import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from "react-native";

export default function Login({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
  if (!email.trim() || !password.trim()) {
    Alert.alert("Login Gagal", "Email dan Password wajib diisi.");
    return;
  }

  try {
    const response = await fetch(
      "http://192.168.1.63:8000/api/login",
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    const data = await response.json();

    if (data.success) {

      // Simpan token
      await AsyncStorage.setItem(
        "token",
        data.token
      );

      // Simpan user
      await AsyncStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      Alert.alert(
        "Sukses",
        "Login Berhasil"
      );

      navigation.replace("Main");

    } else {

      Alert.alert(
        "Login Gagal",
        data.message
      );

    }

  } catch (error) {

  console.log("ERROR :", error);

  Alert.alert(
    "Error",
    error.toString()
  );

}
};


  return (
    <View style={styles.container}>

      {/* ===== LOGO DI BAGIAN ATAS ===== */}
      <View style={styles.topSection}>
         <Image
      source={require("../../assets/logo.png")}
          style={styles.logo}
        />
      </View>

      {/* ===== CARD LOGIN ===== */}
      <View style={styles.bottomCard}>

        <Text style={styles.title}>Login</Text>

        {/* INPUT EMAIL */}
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#555"
          value={email}
          onChangeText={setEmail}
        />

        {/* INPUT PASSWORD */}
        <View style={styles.passwordWrapper}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Password"
            placeholderTextColor="#555"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />

          {/* SHOW / HIDE */}
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.showBtn}
          >
            <Text style={styles.showBtnText}>
              {showPassword ? "Hide" : "Show"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* FORGOT PASSWORD */}
        <TouchableOpacity
          style={styles.forgotBtn}
          onPress={() => navigation.navigate("ForgotPassword")}
        >
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>

        {/* BUTTON LOGIN */}
        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        {/* GARIS PEMBATAS LOGIN WITH */}
        <Text style={styles.orText}>Login With</Text>

        {/* GOOGLE LOGIN */}
        {/* GOOGLE & FACEBOOK BERSEBELAHAN */}
<View style={styles.socialContainer}>

  <TouchableOpacity
    style={styles.socialBox}
    onPress={() => navigation.navigate("Google")}
  >
    <Image
      source={{ uri: "https://cdn-icons-png.flaticon.com/512/2991/2991148.png" }}
      style={styles.socialIcon}
    />
    <Text style={styles.socialLabel}>Google</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.socialBox}
    onPress={() => navigation.navigate("Facebook")}
  >
    <Image
      source={{ uri: "https://cdn-icons-png.flaticon.com/512/733/733547.png" }}
      style={styles.socialIcon}
    />
    <Text style={styles.socialLabel}>Facebook</Text>
  </TouchableOpacity>

</View>


        {/* REGISTER */}
        <TouchableOpacity
          style={styles.registerBtn}
          onPress={() => navigation.navigate("Register")}
        >
          <Text style={styles.registerText}>
            Belum punya akun? <Text style={{ fontWeight: "bold" }}>Register</Text>
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF5E1",
  },

  topSection: {
    flex: 1.1,
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    width: 160,
    height: 160,
    resizeMode: "contain",
  },

  bottomCard: {
    flex: 2,
    backgroundColor: "#E79C75",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    alignItems: "center",
    paddingTop: 35,
  },

  title: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    width: "80%",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  passwordWrapper: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    flexDirection: "row",
    alignItems: "center",
  },

  passwordInput: {
    flex: 1,
    padding: 14,
  },

  showBtn: {
    paddingHorizontal: 15,
  },

  showBtnText: {
    color: "#E85A49",
    fontWeight: "bold",
  },

  forgotBtn: {
    width: "80%",
    alignItems: "flex-end",
    marginTop: 5,
    marginBottom: 10,
  },

  forgotText: {
    color: "#fff",
    fontWeight: "600",
  },

  loginBtn: {
    width: "80%",
    backgroundColor: "#1A1A1D",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 25,
  },

  loginText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  orText: {
    color: "#fff",
    marginBottom: 10,
    fontSize: 15,
    fontWeight: "600",
  },

  socialContainer: {
  width: "80%",
  flexDirection: "row",
  justifyContent: "space-between",
  marginBottom: 20,
  marginTop: 5,
},

socialBox: {
  width: "48%",
  backgroundColor: "#fff",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  paddingVertical: 12,
  borderRadius: 12,
},

socialIcon: {
  width: 26,
  height: 26,
  marginRight: 8,
},

socialLabel: {
  fontSize: 15,
  fontWeight: "700",
  color: "#1A1A1D",
},


  registerBtn: {
    marginTop: 10,
  },

  registerText: {
    color: "#fff",
    fontSize: 15,
  },
});
