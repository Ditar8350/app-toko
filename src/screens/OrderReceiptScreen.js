import React, { useEffect } from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    TouchableOpacity, 
    ScrollView 
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';   // ✔ FIXED
import { CommonActions } from '@react-navigation/native';
import { useCart } from './CartContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const OrderReceiptScreen = ({ route, navigation }) => {
    const { orderedItems, remainingItems, totalPrice, shippingFee, finalTotal, shippingAddress, paymentMethod, customerName } = route.params;
    const { setCartItems } = useCart();

    // Data statis untuk simulasi
    const orderId = 'INV-20231120-001';
    const orderDate = new Date().toLocaleDateString('id-ID', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    // Cegah pengguna kembali ke checkout
    useEffect(() => {
        const unsub = navigation.addListener('beforeRemove', (e) => {
            if (e.data.action.type === 'GO_BACK' && !e.data.action.source) {
                e.preventDefault();
            }
        });
        return unsub;
    }, [navigation]);

    const handleViewOrder = () => {
        // Buat objek pesanan baru
        const newOrderData = {
            id: `INV-${Date.now()}`, // Membuat ID unik menggunakan timestamp
            date: new Date().toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }), // Tanggal saat ini
            customerName: 'Dita Ramadani', // Nama pelanggan statis
            items: orderedItems.map(item => item.product.name), // Ambil nama produk dari item yang dipesan
            total: finalTotal, // Total akhir pesanan
            status: 'Dikemas' // Status awal pesanan
        };
        // Reset navigasi dan pergi ke OrderListScreen
        // Perbaikan: Reset ke 'Main' stack, lalu navigasi ke 'OrderList' di dalam tab
        navigation.dispatch(CommonActions.reset({
            index: 0,
            routes: [
                { 
                    name: 'Main', 
                    state: { 
                        index: 1, // Mengatur index ke 1 agar tab 'OrderList' (Pesanan) menjadi yang aktif
                        routes: [
                            { name: 'HomeTab' }, // Kembali ke tab Home
                            { name: 'OrderList', params: { newOrder: newOrderData } } // Buka tab Pesanan dengan data baru
                        ] 
                    } 
                }
            ],
        }));
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container}>

                {/* Status Berhasil */}
                <View style={styles.successContainer}>
                    <Ionicons name="checkmark-circle" size={80} color="#4CAF50" />
                    <Text style={styles.successTitle}>Pesanan Berhasil Dibuat!</Text>
                    <Text style={styles.successSubtitle}>Terima kasih telah berbelanja.</Text>
                </View>

                {/* Struk */}
                <View style={styles.receipt}>
                    <Text style={styles.receiptTitle}>Rincian Pesanan</Text>

                    <View style={styles.receiptRow}>
                        <Text>No. Pesanan</Text>
                        <Text style={styles.receiptValue}>{orderId}</Text>
                    </View>

                    <View style={styles.receiptRow}>
                        <Text>Nama </Text>
                        <Text style={styles.receiptValue}>{customerName}</Text>
                    </View>

                    <View style={styles.receiptRow}>
                        <Text>Tanggal</Text>
                        <Text style={styles.receiptValue}>{orderDate}</Text>
                    </View>

                    <View style={styles.divider} />

                    {/* Daftar Produk */}
                    {orderedItems.map(item => (
                        <View key={item.product.id} style={styles.receiptRow}>
                            <Text>{item.product.name} (x{item.quantity})</Text>
                            <Text style={styles.receiptValue}>
                                Rp {(parseInt(item.product.price.replace(/[^0-9]/g, '')) * item.quantity).toLocaleString('id-ID')}
                            </Text>
                        </View>
                    ))}

                    <View style={styles.divider} />

                    {/* Harga */}
                    <View style={styles.receiptRow}>
                        <Text>Subtotal</Text>
                        <Text style={styles.receiptValue}>Rp {totalPrice.toLocaleString('id-ID')}</Text>
                    </View>

                    <View style={styles.receiptRow}>
                        <Text>Pengiriman</Text>
                        <Text style={styles.receiptValue}>Rp {shippingFee.toLocaleString('id-ID')}</Text>
                    </View>

                    <View style={styles.receiptRow}>
                        <Text style={styles.totalText}>Total</Text>
                        <Text style={styles.totalValue}>Rp {finalTotal.toLocaleString('id-ID')}</Text>
                    </View>
                </View>

                <TouchableOpacity style={styles.homeButton} onPress={handleViewOrder}>
                    <Text style={styles.homeButtonText}>Lihat Pesanan</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#F7F7F7' },
    container: { padding: 20, alignItems: 'center' },

    successContainer: { alignItems: 'center', marginBottom: 30 },
    successTitle: { fontSize: 22, fontWeight: 'bold', marginTop: 15 },
    successSubtitle: { fontSize: 16, color: '#666', marginTop: 5 },

    receipt: { 
        backgroundColor: '#FFF', 
        borderRadius: 10, 
        padding: 20, 
        width: '100%', 
        borderWidth: 1, 
        borderColor: '#eee' 
    },

    receiptTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },

    receiptRow: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        marginBottom: 10 
    },

    receiptValue: { fontWeight: '600' },

    divider: { height: 1, backgroundColor: '#eee', marginVertical: 10 },

    totalText: { fontWeight: 'bold', fontSize: 16 },
    totalValue: { fontWeight: 'bold', fontSize: 16, color: '#E84A49' },

    homeButton: { 
        backgroundColor: '#E84A49', 
        paddingVertical: 15, 
        paddingHorizontal: 40, 
        borderRadius: 8, 
        marginTop: 30 
    },

    homeButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
});

export default OrderReceiptScreen;
