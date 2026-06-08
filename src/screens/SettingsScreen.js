import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen({ navigation }) {
  const menuItems = [
    {
      title: "Terms & Conditions",
      icon: "document-text-outline",
      content: "Dengan menggunakan aplikasi kami, Anda setuju untuk mematuhi syarat dan ketentuan yang berlaku. Semua transaksi yang dilakukan melalui aplikasi ini dianggap sah dan mengikat.\n\nHarga dan ketersediaan produk dapat berubah sewaktu-waktu tanpa pemberitahuan terlebih dahulu. Kami berhak untuk menolak atau membatalkan pesanan jika terjadi kesalahan atau kecurangan.",
    },
    {
      title: "Privacy Policy",
      icon: "shield-checkmark-outline",
      content: "Privasi Anda penting bagi kami. Informasi pribadi yang kami kumpulkan, seperti nama, alamat, dan nomor telepon, hanya digunakan untuk keperluan pemrosesan pesanan dan pengiriman.\n\nKami tidak akan membagikan data Anda kepada pihak ketiga tanpa persetujuan Anda, kecuali diwajibkan oleh hukum yang berlaku. Keamanan data Anda adalah prioritas utama kami.",
    },
    {
      title: "About Us",
      icon: "information-circle-outline",
      content: "Madina Bakery adalah toko roti yang didedikasikan untuk menyediakan produk berkualitas tinggi dengan bahan-bahan terbaik. Kami percaya pada rasa otentik dan kebahagiaan dalam setiap gigitan.\n\nSejak berdiri, kami berkomitmen untuk melayani pelanggan dengan sepenuh hati, menjaga tradisi pembuatan roti yang telah diwariskan dari generasi ke generasi.",
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help & Support</Text>
      </View>

      {/* Body */}
      <View style={styles.body}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={() => navigation.navigate("SettingsDetailScreen", { title: item.title, content: item.content })}
          >
            <View style={styles.iconContainer}>
              <Ionicons name={item.icon} size={28} color="#FFF" />
            </View>
            <Text style={styles.menuItemText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3E9D4', // Krem
  },
  header: {
    height: 70,
    backgroundColor: '#F3E9D4', // Krem
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginLeft: 12,
  },
  body: {
    flex: 1,
    backgroundColor: '#C98C7F', // Rose-brown
    paddingHorizontal: 20,
    paddingTop: 25,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  iconContainer: {
    backgroundColor: '#5c3f06ff', // Navy-blue
    padding: 12,
    borderRadius: 10,
    marginRight: 15,
  },
  menuItemText: {
    fontSize: 18,
    fontWeight: "bold",
    color: '#000',
  },
});
