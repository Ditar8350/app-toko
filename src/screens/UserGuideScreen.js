import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const GuideSection = ({ icon, title, children }) => (
  <View style={styles.section}>
    <View style={styles.sectionHeaderContainer}>
      <View style={styles.iconContainer}>
        <Ionicons name={icon} size={24} color="#5c3f06" />
      </View>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
    <Text style={styles.sectionContent}>{children}</Text>
  </View>
);

export default function UserGuideScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Ionicons name="book-outline" size={26} color="#5c3f06" style={styles.headerIcon} />
        <Text style={styles.headerTitle}>Petunjuk Pengguna</Text>
      </View>

      {/* Body */}
      <ScrollView style={styles.body}>
        <Text style={styles.introText}>
          Selamat datang di Madina Bakery! Berikut adalah panduan lengkap untuk menggunakan aplikasi kami.
        </Text>

        <GuideSection 
          icon="person-add-outline" 
          title="1. Pendaftaran & Login" 
        >
          Untuk memulai, Anda dapat mendaftar dengan mengisi username, email, no. HP, alamat, dan password. Setelah berhasil, Anda dapat masuk ke akun Anda.
        </GuideSection>

        <GuideSection 
          icon="search-outline" 
          title="2. Mencari & Memilih Produk" 
        >
          Di halaman utama, Anda dapat mencari produk berdasarkan nama pada kolom pencarian atau memfilternya berdasarkan kategori yang tersedia (contoh: "Bolu", "Cake", "Kue Kering").
        </GuideSection>

        <GuideSection 
          icon="cart-outline" 
          title="3. Menambahkan ke Keranjang" 
        >
          Tambahkan produk ke keranjang dengan menekan ikon keranjang pada kartu produk di halaman utama, atau melalui tombol "+ Tambah ke Keranjang" di halaman detail produk.
        </GuideSection>

        <GuideSection 
          icon="create-outline" 
          title="4. Mengelola Keranjang" 
        >
          Di halaman keranjang, Anda dapat menambah atau mengurangi jumlah item dengan tombol (+) dan (-). Untuk menghapus, geser item ke kiri. Centang produk yang ingin Anda beli sebelum melanjutkan.
        </GuideSection>

        <GuideSection 
          icon="card-outline" 
          title="5. Checkout & Pembayaran" 
        >
          Pada halaman Checkout, periksa kembali detail pesanan dan alamat pengiriman Anda. Anda dapat menekan tombol "Ubah" untuk memperbarui alamat. Saat ini, metode pembayaran yang tersedia adalah 'Cash on Delivery' (Bayar di Tempat).
        </GuideSection>

        <GuideSection 
          icon="list-outline" 
          title="6. Melihat Riwayat Pesanan" 
        >
          Setelah pesanan berhasil dibuat, Anda dapat melihatnya di halaman 'Daftar Pesanan'. Di sini, Anda dapat melacak status pesanan (misalnya 'Dikemas' atau 'Dibatalkan') dan menghapus riwayat pesanan dengan menggeser item ke kiri.
        </GuideSection>

        <GuideSection 
          icon="person-outline" 
          title="7. Mengelola Profil" 
        >
          Halaman Profil adalah pusat kendali akun Anda. Dari sini, Anda dapat mengakses menu untuk mengubah data diri (Edit Profil), melihat riwayat pesanan, membaca panduan ini, hingga mengakses pengaturan aplikasi.
        </GuideSection>

        <GuideSection 
          icon="settings-outline" 
          title="8. Pengaturan (Settings)"
        >
          Menu 'Settings' di halaman profil berisi informasi penting seperti 'About Us' (Tentang Kami), 'Privacy Policy' (Kebijakan Privasi), dan 'Terms & Conditions' (Syarat & Ketentuan).
        </GuideSection>

        <GuideSection 
          icon="log-out-outline" 
          title="9. Logout" 
        >
          Untuk keluar dari akun Anda, buka halaman 'Profil' dan pilih 'Log Out'. Sebuah konfirmasi akan muncul untuk memastikan Anda benar-benar ingin keluar.
        </GuideSection>
        <Text style={styles.footerText}>
          Terima kasih telah menggunakan aplikasi Madina Bakery!
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FDF3DF', // Latar belakang utama yang lebih cerah
  },
  header: {
    height: 70,
    backgroundColor: '#FDF3DF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  backButton: {
    padding: 5,
  },
  headerIcon: {
    marginLeft: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000',
    marginLeft: 10,
  },
  body: {
    flex: 1,
    backgroundColor: '#C98C7F',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  introText: {
    fontSize: 16,
    color: '#FFF',
    marginBottom: 20,
    lineHeight: 24,
  },
  section: {
    backgroundColor: '#FDF3DF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2.22,
    elevation: 3,
  },
  sectionHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconContainer: {
    backgroundColor: '#F7EAD6',
    borderRadius: 8,
    padding: 6,
    marginRight: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#5c3f06',
  },
  sectionContent: {
    fontSize: 15,
    color: '#6B4F43',
    lineHeight: 22,
  },
  footerText: {
    textAlign: 'center',
    marginVertical: 30,
    color: '#FFF5E1',
    fontStyle: 'italic',
  },
});