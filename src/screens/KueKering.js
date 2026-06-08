import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  FlatList, // Import FlatList
} from "react-native";
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from "react-native-safe-area-context";

export default function KueKering({ handleAddToCart, cartItems, navigation }) {
  const [searchQuery, setSearchQuery] = useState(""); // State untuk menyimpan teks pencarian

  const products = [
    {
      id: 1,
      name: "Nastar",
      subtitle: "Rasa selai nanas",
      image: "https://i.pinimg.com/736x/20/85/71/20857151b59c16adf380de94e716de7e.jpg",
      category: "Nastar",
    },
    {
      id: 2,
      name: "Kue Kacang",
      subtitle: "Gurih renyah",
      image: "https://i.pinimg.com/736x/c2/dc/36/c2dc36400d85583e3ccd176d6127b7ba.jpg",
      category: "Kue Kacang",
    },
    {
      id: 3,
      name: "Lidah Kucing",
      subtitle: "Tipis manis",
      image: "https://i.pinimg.com/736x/e8/01/14/e801147fc80a94cda78ffa703ee03247.jpg",
      category: "Lidah Kucing",
    },
    {
      id: 4,
      name: "Sagu Keju",
      subtitle: "Lumer di mulut",
      image: "https://i.pinimg.com/736x/a3/e5/1b/a3e51b729ae8331903c7a52472e3a1b7.jpg",
      category: "Sagu Keju",
    },
    {
      id: 5,
      name: "Putri Salju",
      subtitle: "Manis dingin",
      image: "https://i.pinimg.com/736x/b6/52/37/b6523714356596b34d2a2c7a9c707c2c.jpg",
      category: "Putri Salju",
    },
  ];

  // Membuat daftar kategori secara dinamis dari data produk
  const categories = ["ALL", ...new Set(products.map(p => p.category))];
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  // Logika filter digabungkan: filter berdasarkan kategori DAN teks pencarian
  const filteredProducts = products.filter((item) => {
    const categoryMatch = selectedCategory === "ALL" || item.category === selectedCategory;
    const searchMatch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });

  const renderProductItem = ({ item }) => (
    <View style={styles.productCard}>
      <TouchableOpacity onPress={() => navigation.navigate('ProductDetail', { product: item })}>
        <Image source={{ uri: item.image }} style={styles.productImage} />
      </TouchableOpacity>
      <Text style={styles.productName}>{item.name}</Text>
      <TouchableOpacity
        style={styles.buyButton}
        onPress={() => handleAddToCart ? handleAddToCart(item) : Alert.alert('Fungsi tidak tersedia')} // Menggunakan handleAddToCart dari props
      >
        <Text style={styles.buyButtonText}>+ Keranjang</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Kolom Pencarian Internal */}
        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Cari di katalog ini..."
            style={styles.searchBar}
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContent}
          style={styles.categoriesScroll}
        >
          {categories.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.categoryBtn, selectedCategory === item && styles.categoryActive]}
              onPress={() => setSelectedCategory(item)}
            >
              <Text style={[styles.categoryText, selectedCategory === item && styles.categoryTextActive]}>{item}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Daftar Produk (Katalog) */}
        <FlatList
          data={filteredProducts}
          renderItem={renderProductItem}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          contentContainerStyle={styles.productList}
          ListEmptyComponent={<Text style={styles.emptyText}>Produk tidak ditemukan.</Text>}
          scrollEnabled={false} // Agar ScrollView utama yang menangani scroll
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  searchContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchBar: {
    backgroundColor: '#F0F0F0',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
  },
  categoriesScroll: {
    marginVertical: 10,
  },
  categoriesContent: {
    paddingHorizontal: 15,
  },
  categoryBtn: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 5,
  },
  categoryActive: {
    backgroundColor: '#E84A49',
  },
  categoryText: {
    color: '#333',
    fontSize: 14,
  },
  categoryTextActive: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  productList: {
    paddingHorizontal: 15,
    paddingTop: 15,
  },
  productCard: {
    flex: 1,
    margin: 5,
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    alignItems: 'center',
  },
  productImage: {
    width: '100%',
    height: 120,
    borderRadius: 10,
    resizeMode: 'cover',
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
    textAlign: 'center',
  },
  buyButton: {
    backgroundColor: '#E84A49',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginTop: 8,
    width: '90%',
    alignItems: 'center',
  },
  buyButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#888',
  },
});