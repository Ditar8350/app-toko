import React, { useState, useEffect } from "react";
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  ScrollView, Alert, ActivityIndicator, FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL = "http://192.168.1.63:8000/api";

export default function AdminPanel({ navigation }) {
  const [activeTab, setActiveTab] = useState("kategori");

  // ===== STATE KATEGORI =====
  const [categories, setCategories] = useState([]);
  const [namaKategori, setNamaKategori] = useState("");
  const [editKategori, setEditKategori] = useState(null);

  // ===== STATE PRODUK =====
  const [products, setProducts] = useState([]);
  const [namaProduct, setNamaProduct] = useState("");
  const [harga, setHarga] = useState("");
  const [stok, setStok] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [gambar, setGambar] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [editProduct, setEditProduct] = useState(null);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  // ===== HELPER =====
  const getHeaders = async () => {
    const token = await AsyncStorage.getItem("token");
    return {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: token ? `Bearer ${token}` : "",
    };
  };

  // ===== KATEGORI =====
  const fetchCategories = async () => {
    try {
      const headers = await getHeaders();
      const res = await fetch(`${BASE_URL}/categories`, { headers });
      const data = await res.json();
      if (data.success) setCategories(data.data);
    } catch (e) {
      console.log(e);
    }
  };

  const handleSaveKategori = async () => {
    if (!namaKategori.trim()) {
      Alert.alert("Error", "Nama kategori tidak boleh kosong");
      return;
    }
    try {
      setLoading(true);
      const headers = await getHeaders();
      const url = editKategori
        ? `${BASE_URL}/categories/${editKategori.id}`
        : `${BASE_URL}/categories`;
      const method = editKategori ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers,
        body: JSON.stringify({ nama: namaKategori }),
      });
      const data = await res.json();

      if (data.success) {
        Alert.alert("Sukses", editKategori ? "Kategori diubah" : "Kategori ditambahkan");
        setNamaKategori("");
        setEditKategori(null);
        fetchCategories();
      }
    } catch (e) {
      Alert.alert("Error", "Gagal menyimpan kategori");
    } finally {
      setLoading(false);
    }
  };

  const handleEditKategori = (item) => {
    setEditKategori(item);
    setNamaKategori(item.nama);
  };

  const handleDeleteKategori = (id) => {
    Alert.alert("Hapus", "Yakin ingin menghapus kategori ini?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: async () => {
          try {
            const headers = await getHeaders();
            await fetch(`${BASE_URL}/categories/${id}`, { method: "DELETE", headers });
            fetchCategories();
          } catch (e) {
            Alert.alert("Error", "Gagal menghapus");
          }
        },
      },
    ]);
  };

  // ===== PRODUK =====
  const fetchProducts = async () => {
    try {
      const headers = await getHeaders();
      const res = await fetch(`${BASE_URL}/products`, { headers });
      const data = await res.json();
      if (data.success) setProducts(data.data);
    } catch (e) {
      console.log(e);
    }
  };

  const handleSaveProduct = async () => {
    if (!namaProduct.trim() || !harga || !stok || !selectedCategoryId) {
      Alert.alert("Error", "Nama, harga, stok, dan kategori wajib diisi");
      return;
    }
    try {
      setLoading(true);
      const headers = await getHeaders();
      const url = editProduct
        ? `${BASE_URL}/products/${editProduct.id}`
        : `${BASE_URL}/products`;
      const method = editProduct ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers,
        body: JSON.stringify({
          category_id: selectedCategoryId,
          nama: namaProduct,
          harga: parseInt(harga),
          stok: parseInt(stok),
          deskripsi: deskripsi,
          gambar: gambar,
        }),
      });
      const data = await res.json();

      if (data.success) {
        Alert.alert("Sukses", editProduct ? "Produk diubah" : "Produk ditambahkan");
        resetFormProduct();
        fetchProducts();
      }
    } catch (e) {
      Alert.alert("Error", "Gagal menyimpan produk");
    } finally {
      setLoading(false);
    }
  };

  const handleEditProduct = (item) => {
    setEditProduct(item);
    setNamaProduct(item.nama);
    setHarga(item.harga.toString());
    setStok(item.stok.toString());
    setDeskripsi(item.deskripsi || "");
    setGambar(item.gambar || "");
    setSelectedCategoryId(item.category_id.toString());
  };

  const handleDeleteProduct = (id) => {
    Alert.alert("Hapus", "Yakin ingin menghapus produk ini?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: async () => {
          try {
            const headers = await getHeaders();
            await fetch(`${BASE_URL}/products/${id}`, { method: "DELETE", headers });
            fetchProducts();
          } catch (e) {
            Alert.alert("Error", "Gagal menghapus");
          }
        },
      },
    ]);
  };

  const resetFormProduct = () => {
    setEditProduct(null);
    setNamaProduct("");
    setHarga("");
    setStok("");
    setDeskripsi("");
    setGambar("");
    setSelectedCategoryId("");
  };

  // ===== RENDER =====
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Admin Panel</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Tab */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "kategori" && styles.tabActive]}
          onPress={() => setActiveTab("kategori")}
        >
          <Text style={[styles.tabText, activeTab === "kategori" && styles.tabTextActive]}>
            Kategori
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "produk" && styles.tabActive]}
          onPress={() => setActiveTab("produk")}
        >
          <Text style={[styles.tabText, activeTab === "produk" && styles.tabTextActive]}>
            Produk
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>

        {/* ===== TAB KATEGORI ===== */}
        {activeTab === "kategori" && (
          <View>
            <Text style={styles.sectionTitle}>
              {editKategori ? "Edit Kategori" : "Tambah Kategori"}
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Nama Kategori"
              value={namaKategori}
              onChangeText={setNamaKategori}
            />
            <View style={styles.rowBtn}>
              {editKategori && (
                <TouchableOpacity
                  style={[styles.btn, styles.btnCancel]}
                  onPress={() => { setEditKategori(null); setNamaKategori(""); }}
                >
                  <Text style={styles.btnCancelText}>Batal</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                style={[styles.btn, styles.btnSave, editKategori && { flex: 1 }]}
                onPress={handleSaveKategori}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <Text style={styles.btnSaveText}>
                    {editKategori ? "Simpan Perubahan" : "Tambah Kategori"}
                  </Text>
                )}
              </TouchableOpacity>
            </View>

            <Text style={styles.sectionTitle}>Daftar Kategori</Text>
            {categories.map((item) => (
              <View key={item.id} style={styles.listItem}>
                <Text style={styles.listItemText}>{item.nama}</Text>
                <View style={styles.listActions}>
                  <TouchableOpacity onPress={() => handleEditKategori(item)} style={styles.editBtn}>
                    <Ionicons name="pencil" size={16} color="#FFF" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleDeleteKategori(item.id)} style={styles.deleteBtn}>
                    <Ionicons name="trash" size={16} color="#FFF" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* ===== TAB PRODUK ===== */}
        {activeTab === "produk" && (
          <View>
            <Text style={styles.sectionTitle}>
              {editProduct ? "Edit Produk" : "Tambah Produk"}
            </Text>

            {/* Pilih Kategori */}
            <Text style={styles.label}>Kategori</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.categoryChip,
                    selectedCategoryId === cat.id.toString() && styles.categoryChipActive,
                  ]}
                  onPress={() => setSelectedCategoryId(cat.id.toString())}
                >
                  <Text style={[
                    styles.categoryChipText,
                    selectedCategoryId === cat.id.toString() && styles.categoryChipTextActive,
                  ]}>
                    {cat.nama}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TextInput style={styles.input} placeholder="Nama Produk" value={namaProduct} onChangeText={setNamaProduct} />
            <TextInput style={styles.input} placeholder="Harga (angka)" value={harga} onChangeText={setHarga} keyboardType="numeric" />
            <TextInput style={styles.input} placeholder="Stok (angka)" value={stok} onChangeText={setStok} keyboardType="numeric" />
            <TextInput style={styles.input} placeholder="Deskripsi (opsional)" value={deskripsi} onChangeText={setDeskripsi} multiline />
            <TextInput style={styles.input} placeholder="URL Gambar (opsional)" value={gambar} onChangeText={setGambar} />

            <View style={styles.rowBtn}>
              {editProduct && (
                <TouchableOpacity style={[styles.btn, styles.btnCancel]} onPress={resetFormProduct}>
                  <Text style={styles.btnCancelText}>Batal</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                style={[styles.btn, styles.btnSave, editProduct && { flex: 1 }]}
                onPress={handleSaveProduct}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <Text style={styles.btnSaveText}>
                    {editProduct ? "Simpan Perubahan" : "Tambah Produk"}
                  </Text>
                )}
              </TouchableOpacity>
            </View>

            <Text style={styles.sectionTitle}>Daftar Produk</Text>
            {products.map((item) => (
              <View key={item.id} style={styles.listItem}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.listItemText}>{item.nama}</Text>
                  <Text style={styles.listItemSub}>
                    Rp {Number(item.harga).toLocaleString("id-ID")} · Stok: {item.stok}
                  </Text>
                </View>
                <View style={styles.listActions}>
                  <TouchableOpacity onPress={() => handleEditProduct(item)} style={styles.editBtn}>
                    <Ionicons name="pencil" size={16} color="#FFF" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleDeleteProduct(item.id)} style={styles.deleteBtn}>
                    <Ionicons name="trash" size={16} color="#FFF" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF5E1" },
  header: {
    backgroundColor: "#E85A49",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  headerTitle: { color: "#FFF", fontSize: 18, fontWeight: "bold" },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 2,
  },
  tab: { flex: 1, paddingVertical: 12, alignItems: "center" },
  tabActive: { backgroundColor: "#E85A49" },
  tabText: { color: "#E85A49", fontWeight: "600" },
  tabTextActive: { color: "#FFF" },
  content: { padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: "bold", color: "#5B3A29", marginTop: 20, marginBottom: 10 },
  label: { fontSize: 13, color: "#666", marginBottom: 6 },
  input: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E8B1A3",
    fontSize: 14,
  },
  categoryScroll: { marginBottom: 12 },
  categoryChip: {
    backgroundColor: "#FDE4E1",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  categoryChipActive: { backgroundColor: "#E85A49" },
  categoryChipText: { color: "#E85A49", fontWeight: "600" },
  categoryChipTextActive: { color: "#FFF" },
  rowBtn: { flexDirection: "row", gap: 10, marginBottom: 10 },
  btn: { borderRadius: 10, padding: 14, alignItems: "center" },
  btnSave: { flex: 1, backgroundColor: "#5B3A29" },
  btnSaveText: { color: "#FFF", fontWeight: "bold" },
  btnCancel: { flex: 1, backgroundColor: "#FDE4E1" },
  btnCancelText: { color: "#E85A49", fontWeight: "bold" },
  listItem: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    elevation: 1,
    borderWidth: 1,
    borderColor: "#F0D5CC",
  },
  listItemText: { fontWeight: "600", color: "#333", fontSize: 14 },
  listItemSub: { color: "#888", fontSize: 12, marginTop: 2 },
  listActions: { flexDirection: "row", gap: 8 },
  editBtn: { backgroundColor: "#5B3A29", padding: 8, borderRadius: 8 },
  deleteBtn: { backgroundColor: "#E85A49", padding: 8, borderRadius: 8 },
});