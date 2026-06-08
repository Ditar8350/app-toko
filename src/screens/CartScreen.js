import React, { useState, useEffect } from "react";
import {
  Alert,
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
} from "react-native";
import { Swipeable, GestureHandlerRootView } from "react-native-gesture-handler"; // Impor sudah benar, pastikan instalasi package sesuai
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "./CartContext";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CartScreen({ route, navigation }) {
  const { cartItems, updateQuantity, removeFromCart } = useCart();
  // State lokal untuk mengelola item yang dipilih untuk checkout
  const [selectedItemsForCheckout, setSelectedItemsForCheckout] = useState(
    cartItems.map(item => ({ ...item, selected: true }))
  );

  // Sinkronkan state lokal jika state global berubah
  useEffect(() => {
    setSelectedItemsForCheckout(cartItems.map(item => ({ ...item, selected: true })));
  }, [cartItems]);

  // Hitung total harga dari item yang dipilih
  const totalPrice = selectedItemsForCheckout.reduce((sum, item) => {
    const cleanPrice = parseInt(
      item.product.price.replace(/[^0-9]/g, ""),
      10
    );
    return sum + (item.selected ? cleanPrice * item.quantity : 0);
  }, 0);

  // === NAVIGATE TO CHECKOUT (FIXED 100%) ===
  const goToCheckout = () => {
    const selectedItems = selectedItemsForCheckout.filter(item => item.selected);
    const remainingItems = cartItems.filter(item => !selectedItems.some(sel => sel.product.id === item.product.id));
    if (selectedItems.length === 0) {
      alert("Pilih setidaknya satu item untuk melanjutkan.");
      return;
    }
    navigation.navigate("CheckoutScreen", {
      orderedItems: selectedItems,
      remainingItems: remainingItems,
      totalPrice: totalPrice,
    });
  };

  const handleToggleSelect = (productId) => {
    const updatedItems = selectedItemsForCheckout.map((item) =>
      item.product.id === productId
        ? { ...item, selected: !item.selected }
        : item
    );
    setSelectedItemsForCheckout(updatedItems);
  };

  const handleUpdateQuantity = (productId, amount) => {
    updateQuantity(productId, amount);
  };

  const handleRemoveItem = (productId) => {
    removeFromCart(productId);
  };
  // ========================= UI =========================
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()} // Kembali ke layar sebelumnya
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.title}>Keranjang Saya</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.container}>
        {cartItems.length === 0 ? (
          <Text style={styles.emptyText}>Keranjang Anda kosong.</Text>
        ) : (
          selectedItemsForCheckout.map((item) => ( // Gunakan selectedItemsForCheckout untuk rendering
            <Swipeable
              key={item.product.id}
              renderRightActions={() => (
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleRemoveItem(item.product.id)}
                >
                  <Ionicons name="trash-outline" size={24} color="#FFF" />
                </TouchableOpacity>
              )}
            >
              <View style={styles.itemBox}>
                <TouchableOpacity onPress={() => handleToggleSelect(item.product.id)}>
                  <Ionicons
                    name={item.selected ? "checkbox" : "square-outline"}
                    size={24}
                    color={item.selected ? "#E84A49" : "#888"}
                    style={{ marginRight: 10 }}
                  />
                </TouchableOpacity>
                <Image source={{ uri: item.product.images ? item.product.images[0] : item.product.image }} style={styles.image} />
                <View style={styles.itemDetails}>
                  <Text style={styles.name}>{item.product.name}</Text>
                  <Text style={styles.price}>{item.product.price}</Text>
                  <View style={styles.quantityContainer}>
                    <TouchableOpacity onPress={() => handleUpdateQuantity(item.product.id, -1)} style={styles.quantityButton}><Text style={styles.quantityButtonText}>-</Text></TouchableOpacity>
                    <Text style={styles.quantityText}>{item.quantity}</Text>
                    <TouchableOpacity onPress={() => handleUpdateQuantity(item.product.id, 1)} style={styles.quantityButton}><Text style={styles.quantityButtonText}>+</Text></TouchableOpacity>
                  </View>
                </View>
              </View>
            </Swipeable>
          ))
        )}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.totalBox}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalText}>
            Rp {totalPrice.toLocaleString("id-ID")}
          </Text>
        </View>

        <TouchableOpacity onPress={goToCheckout} style={styles.checkoutBtn}>
          <Text style={styles.checkoutText}>Buat Pesanan</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
    </GestureHandlerRootView>
  );
}

// ===================== STYLE =====================
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFF" },
  container: { flex: 1, padding: 12 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
  },
  itemBox: {
    flexDirection: "row",
    backgroundColor: "#f9f9f9",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    alignItems: "center",
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginRight: 12,
  },
  itemDetails: {
    flex: 1,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  price: {
    color: "#E84A49",
    marginVertical: 4,
    fontWeight: "600",
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  quantityButton: {
    borderWidth: 1,
    borderColor: '#ddd',
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
  },
  quantityButtonText: {
    fontSize: 16,
  },
  quantityText: {
    marginHorizontal: 15,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
    color: "#888",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  totalBox: {
    flex: 1,
  },
  totalLabel: {
    fontSize: 14,
    color: "#666",
  },
  totalText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#E84A49",
  },
  checkoutBtn: {
    backgroundColor: "#E84A49",
    padding: 14,
    borderRadius: 12, // Pastikan tidak ada kode yang salah di sini
  },
  checkoutText: {
    textAlign: "center",
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  deleteButton: {
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    width: 75,
    height: '100%',
  },
});
