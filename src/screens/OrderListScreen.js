import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import {
  Swipeable,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

/* =======================
   COMPONENT ORDER ITEM
======================= */
const OrderItem = ({ order, onCancelOrder }) => {
  const statusInfo = {
    'Dikemas': { icon: 'cube-outline', color: '#FFA000' },
    'Dikirim': { icon: 'airplane-outline', color: '#1976D2' },
    'Selesai': { icon: 'checkmark-circle-outline', color: '#388E3C' },
    'Dibatalkan': { icon: 'close-circle-outline', color: '#D32F2F' },
  };

  const currentStatus = statusInfo[order.status] || { icon: 'help-circle-outline', color: '#757575' };

  return (
    <View style={styles.orderItem}>
      <View style={styles.orderHeader}>
        <Ionicons name="receipt-outline" size={20} color="#555" />
        <Text style={styles.orderId}>{order.id}</Text>
        <Text style={styles.orderDate}>{order.date}</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.customerInfo}>
        <Text style={styles.customerLabel}>Pelanggan:</Text>
        <Text style={styles.customerName}>{order.customerName}</Text>
      </View>
      <View style={styles.orderContent}>
        <Text style={styles.orderItemsTitle}>Produk:</Text>
        <Text style={styles.orderItems}>{order.items.join(', ')}</Text>
      </View>
      <View style={styles.orderFooter}>
        <View>
          <Text style={styles.totalLabel}>Total Pesanan</Text>
          <Text style={styles.orderTotal}>Rp {order.total.toLocaleString('id-ID')}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: currentStatus.color }]}>
          <Ionicons name={currentStatus.icon} size={16} color="#FFF" />
          <Text style={styles.orderStatus}>{order.status}</Text>
        </View>
      </View>
      {order.status !== 'Dibatalkan' && order.status !== 'Selesai' && (
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => onCancelOrder(order.id)}
        >
          <Ionicons name="close-circle-outline" size={18} color="#FFF" />
          <Text style={styles.cancelButtonText}>Batalkan Pesanan</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

/* =======================
   SCREEN UTAMA
======================= */
export default function OrderListScreen({ route, navigation }) {
  const [orders, setOrders] = useState([]);

  /* LOAD DATA */
  const loadOrders = async () => {
    try {
      const savedOrders = await AsyncStorage.getItem('@orders');
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      }
    } catch (err) {
      console.log(err);
    }
  };

  /* SAVE DATA */
  const saveOrders = async (data) => {
    try {
      await AsyncStorage.setItem('@orders', JSON.stringify(data));
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  /* TAMBAH ORDER BARU */
  useEffect(() => {
    if (route.params?.newOrder) {
      // Pastikan data lama sudah dimuat sebelum menambahkan yang baru
      const addNewOrder = async () => {
        const savedOrdersRaw = await AsyncStorage.getItem('@orders');
        const savedOrders = savedOrdersRaw ? JSON.parse(savedOrdersRaw) : [];
        // Tambahkan pesanan baru ke daftar yang sudah ada
        const updatedOrders = [route.params.newOrder, ...savedOrders];
        setOrders(updatedOrders);
        await saveOrders(updatedOrders);
      };
      addNewOrder();
      navigation.setParams({ newOrder: null });
    }
  }, [route.params?.newOrder]);

  /* BATALKAN PESANAN */
  const handleCancelOrder = (orderId) => {
    Alert.alert(
      'Batalkan Pesanan',
      'Apakah Anda yakin ingin membatalkan pesanan ini?',
      [
        { text: 'Tidak', style: 'cancel' },
        {
          text: 'Ya',
          style: 'destructive',
          onPress: async () => {
            const updatedOrders = orders.map((order) =>
              order.id === orderId
                ? { ...order, status: 'Dibatalkan' }
                : order
            );
            setOrders(updatedOrders);
            await saveOrders(updatedOrders);
          },
        },
      ]
    );
  };

  /* HAPUS PESANAN */
  const handleDeleteOrder = (orderId) => {
    Alert.alert(
      'Hapus Riwayat Pesanan',
      'Apakah Anda yakin ingin menghapus pesanan ini secara permanen?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            const updatedOrders = orders.filter(
              (order) => order.id !== orderId
            );
            setOrders(updatedOrders);
            await saveOrders(updatedOrders);
          },
        },
      ]
    );
  };

  // Komponen untuk tombol hapus saat digeser
  const renderRightActions = (orderId) => {
    return (
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteOrder(orderId)}
      >
        <Ionicons name="trash-outline" size={24} color="#FFF" />
      </TouchableOpacity>
    );
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.safeArea}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Daftar Pesanan</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* LIST */}
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Swipeable renderRightActions={() => renderRightActions(item.id)}>
              <OrderItem order={item} onCancelOrder={handleCancelOrder} />
            </Swipeable>
          )}
          contentContainerStyle={styles.container}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Belum ada pesanan.</Text>
          }
        />
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

/* =======================
   STYLES
======================= */
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F7F7' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#FFF',
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },

  container: { paddingVertical: 10 },

  orderItem: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    marginHorizontal: 15,
    marginBottom: 12,
    elevation: 3,
    overflow: 'hidden',
  },

  orderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#FAFAFA',
  },
  orderId: { flex: 1, marginLeft: 8, fontWeight: 'bold' },
  orderDate: { fontSize: 12, color: '#666' },

  divider: { height: 1, backgroundColor: '#EEE' },

  customerInfo: { flexDirection: 'row', padding: 15 },
  customerLabel: { color: '#666' },
  customerName: { fontWeight: '600', marginLeft: 5 },

  orderContent: { paddingHorizontal: 15 },
  orderItemsTitle: { color: '#666' },
  orderItems: { fontStyle: 'italic', marginBottom: 10 },

  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#FAFAFA',
  },

  totalLabel: { fontSize: 12, color: '#666' },
  orderTotal: { fontSize: 16, fontWeight: 'bold' },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  orderStatus: { color: '#FFF', marginLeft: 5, fontWeight: 'bold' },

  cancelButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#D32F2F',
    paddingVertical: 12,
  },
  cancelButtonText: {
    color: '#FFF',
    marginLeft: 6,
    fontWeight: 'bold',
  },

  deleteButton: {
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    width: 75,
    marginVertical: 1,
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#999',
  },
});
