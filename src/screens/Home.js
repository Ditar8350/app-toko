import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useState, useEffect } from "react";
import {
  View, Text, StyleSheet, TextInput, Image,
  TouchableOpacity, ScrollView, FlatList,
  Alert, ActivityIndicator,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCart } from "./CartContext";

const BASE_URL = "http://192.168.1.63:8000/api";

export default function Home({ navigation }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(["Semua"]);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState("Pengguna");
  const { cartItems, addToCart } = useCart();
  const [cartItemCount, setCartItemCount] = useState(0);
  const [fabOpen, setFabOpen] = useState(false);

  useEffect(() => {
    const loadUser = async () => {
      const user = await AsyncStorage.getItem("user");
      if (user) {
        const parsed = JSON.parse(user);
        setUserName(parsed.name);
      }
    };
    loadUser();
  }, []);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem("token");
      const headers = {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: token ? `Bearer ${token}` : "",
      };

      const [productRes, categoryRes] = await Promise.all([
        fetch(`${BASE_URL}/products`, { headers }),
        fetch(`${BASE_URL}/categories`, { headers }),
      ]);

      const productData = await productRes.json();
      const categoryData = await categoryRes.json();

      if (productData.success) setProducts(productData.data);
      if (categoryData.success) {
        const cats = ["Semua", ...categoryData.data.map((c) => c.nama)];
        setCategories(cats);
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Gagal memuat data dari server");
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
      setCartItemCount(totalCount);
    }, [cartItems])
  );

  const filteredProducts = products.filter((item) => {
    const byCategory =
      selectedCategory === "Semua" || item.category?.nama === selectedCategory;
    const bySearch = item.nama.toLowerCase().includes(search.toLowerCase());
    return byCategory && bySearch;
  });

  const renderProductItem = ({ item }) => (
    <View style={styles.productCard}>
      {item.gambar ? (
        <Image source={{ uri: item.gambar }} style={styles.productImage} />
      ) : (
        <View style={[styles.productImage, { backgroundColor: "#eee", justifyContent: "center", alignItems: "center" }]}>
          <Ionicons name="image-outline" size={40} color="#ccc" />
        </View>
      )}
      <Text style={styles.productName}>{item.nama}</Text>
      <Text style={styles.productPrice}>
        Rp {Number(item.harga).toLocaleString("id-ID")}
      </Text>
      <Text style={styles.productDetailText}>Stok: {item.stok}</Text>
      <View style={styles.productActions}>
        <TouchableOpacity
          style={styles.detailBtn}
          onPress={() => navigation.navigate("ProductDetail", { product: item })}
        >
          <Text style={styles.detailText}>Detail</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.addToCartIcon}
          onPress={() => addToCart(item)}
        >
          <Ionicons name="cart" size={18} color="#FFF" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>

      {/* ===== HEADER ===== */}
      <View style={styles.headerContainer}>
        <View style={styles.topHeaderRow}>
          <View>
            <Text style={styles.welcomeMessage}>Selamat Datang 👋</Text>
            <Text style={styles.userName}>{userName}</Text>
          </View>
        </View>

        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Cari kue favoritmu..."
            value={search}
            onChangeText={setSearch}
            style={styles.searchBox}
          />
          <TouchableOpacity
            onPress={() => navigation.navigate("CartScreen")}
            style={styles.cartButton}
          >
            <Ionicons name="cart" size={28} color="#FFF" />
            {cartItemCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartItemCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContainer}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryButton,
                selectedCategory === cat && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === cat && styles.categoryTextActive,
              ]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* ===== PRODUK ===== */}
      {loading ? (
        <ActivityIndicator size="large" color="#E85A49" style={{ marginTop: 40 }} />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Produk Pilihan</Text>
          <FlatList
            data={filteredProducts}
            renderItem={renderProductItem}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={styles.productRow}
            contentContainerStyle={styles.productWrapper}
            scrollEnabled={false}
          />
          {filteredProducts.length === 0 && (
            <Text style={styles.emptyText}>Produk tidak ditemukan</Text>
          )}
        </ScrollView>
      )}

      {/* ===== FLOATING ACTION BUTTON (FAB) ===== */}

      {/* Overlay gelap saat FAB terbuka */}
      {fabOpen && (
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setFabOpen(false)}
        />
      )}

      {/* Mini button: Tambah Kategori */}
      {fabOpen && (
        <TouchableOpacity
          style={[styles.fabMini, { bottom: 180 }]}
          onPress={() => {
            setFabOpen(false);
            navigation.navigate("AdminPanel", { tab: "kategori" });
          }}
        >
          <View style={styles.fabMiniContent}>
            <Text style={styles.fabMiniLabel}>Kategori</Text>
            <View style={styles.fabMiniIcon}>
              <Ionicons name="pricetag" size={18} color="#FFF" />
            </View>
          </View>
        </TouchableOpacity>
      )}

      {/* Mini button: Tambah Produk */}
      {fabOpen && (
        <TouchableOpacity
          style={[styles.fabMini, { bottom: 120 }]}
          onPress={() => {
            setFabOpen(false);
            navigation.navigate("AdminPanel", { tab: "produk" });
          }}
        >
          <View style={styles.fabMiniContent}>
            <Text style={styles.fabMiniLabel}>Produk</Text>
            <View style={styles.fabMiniIcon}>
              <Ionicons name="cube" size={18} color="#FFF" />
            </View>
          </View>
        </TouchableOpacity>
      )}

      {/* Tombol FAB utama */}
      <TouchableOpacity
        style={[styles.fab, fabOpen && styles.fabActive]}
        onPress={() => setFabOpen(!fabOpen)}
        activeOpacity={0.85}
      >
        <Ionicons
          name={fabOpen ? "close" : "add"}
          size={30}
          color="#FFF"
        />
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF5E1" },

  headerContainer: {
    backgroundColor: "#E85A49",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  topHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  welcomeMessage: { fontSize: 14, color: '#FDE4E1' },
  userName: { fontSize: 18, fontWeight: 'bold', color: '#FFF' },

  searchContainer: { flexDirection: 'row', alignItems: 'center' },
  searchBox: {
    flex: 1,
    height: 42,
    backgroundColor: "#FFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FDE4E1',
    paddingHorizontal: 16,
    color: '#333',
  },
  cartButton: { marginLeft: 10, position: 'relative' },

  categoryContainer: { paddingVertical: 12, gap: 10 },
  categoryButton: {
    backgroundColor: "#FDE4E1",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
  },
  categoryButtonActive: { backgroundColor: "#FFF" },
  categoryText: { color: "#E85A49", fontWeight: "600" },
  categoryTextActive: { color: "#E84A3A" },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#5B3A29",
    marginHorizontal: 16,
    marginTop: 20,
  },
  productWrapper: { paddingHorizontal: 10, paddingTop: 10, paddingBottom: 100 },
  productRow: { justifyContent: "space-between", marginBottom: 16 },
  productCard: {
    flex: 1,
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 12,
    marginHorizontal: 6,
    alignItems: "center",
    elevation: 3,
    shadowColor: '#9D5C51',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  productImage: { width: "100%", height: 130, borderRadius: 12 },
  productName: {
    fontWeight: "600",
    fontSize: 15,
    marginTop: 8,
    textAlign: "center",
    color: '#333',
  },
  productPrice: { color: "#E85A49", fontWeight: '700', marginBottom: 6 },
  productDetailText: { fontSize: 11, color: '#666', marginBottom: 8 },
  productActions: {
    flexDirection: "row",
    width: "100%",
    borderRadius: 10,
    overflow: "hidden",
  },
  detailBtn: {
    flex: 1,
    backgroundColor: "#5B3A29",
    alignItems: "center",
    paddingVertical: 8,
  },
  detailText: { color: "#FFF", fontWeight: "600" },
  addToCartIcon: {
    backgroundColor: "#4A2F21",
    paddingHorizontal: 12,
    justifyContent: "center",
  },
  emptyText: { color: "#888", textAlign: "center", marginTop: 30 },
  cartBadge: {
    position: 'absolute',
    right: -6,
    top: -4,
    backgroundColor: '#FFC107',
    borderRadius: 9,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: { color: '#5B3A29', fontSize: 10, fontWeight: 'bold' },

  // ===== FAB STYLES =====
  overlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E85A49',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#E85A49',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  fabActive: {
    backgroundColor: '#5B3A29',
  },
  fabMini: {
    position: 'absolute',
    right: 24,
  },
  fabMiniContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  fabMiniLabel: {
    backgroundColor: '#5B3A29',
    color: '#FFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    fontWeight: '700',
    fontSize: 14,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  fabMiniIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E85A49',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#E85A49',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
});