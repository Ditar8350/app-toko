import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Image, Animated } from "react-native";

export default function Splash({ navigation }) {
  // Inisialisasi nilai animasi
  const fadeAnim = useRef(new Animated.Value(0)).current; // Opacity awal 0 (transparan)
  const scaleAnim = useRef(new Animated.Value(0.5)).current; // Scale awal 0.5 (kecil)
  const translateY = useRef(new Animated.Value(50)).current; // Posisi Y awal turun 50 unit

  useEffect(() => {

  Animated.parallel([
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
    }),
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 5,
      useNativeDriver: true,
    }),
    Animated.timing(translateY, {
      toValue: 0,
      duration: 1200,
      useNativeDriver: true,
    }),
  ]).start();

  const checkLogin = async () => {
    const user = await AsyncStorage.getItem("user");

    setTimeout(() => {
      if (user) {
        navigation.replace("Main");
      } else {
        navigation.replace("LoginPage");
      }
    }, 3000);
  };

  checkLogin();

}, []);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require("../../assets/logo.png")}
        style={[styles.logo, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}
      />
      <Animated.Text style={[styles.title, { opacity: fadeAnim, transform: [{ translateY }] }]}>
        Amadina Bakery
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF5E1",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 160,
    height: 160,
    marginBottom: 20,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 32,
    color: "#5B3A29",
    fontWeight: "bold",
    fontStyle: "italic",
    letterSpacing: 1.5,
    textShadowColor: 'rgba(91, 58, 41, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});
