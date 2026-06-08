import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function Placeholder({ route, navigation }) {
  // Ambil nama halaman dari parameter navigasi
  const { screenName } = route.params;

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backText}>‹ Kembali</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Halaman {screenName}</Text>
      <Text style={styles.subtitle}>Konten untuk halaman ini sedang dalam pengembangan.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F4F4F4', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#888', textAlign: 'center' },
  backButton: { position: 'absolute', top: 60, left: 20 },
  backText: { fontSize: 18, color: '#E84A49' }, // Adjusted color to match the theme
});
