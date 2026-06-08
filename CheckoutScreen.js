import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CheckoutScreen = ({ route, navigation }) => {
    const { orderedItems, totalPrice } = route.params;

    // Data statis untuk simulasi
    const shippingAddress = 'Jl. Kenangan No. 10, Jakarta';
    const paymentMethod = 'Cash on Delivery (COD)';
    const shippingFee = 15000;
    const finalTotal = totalPrice + shippingFee;

    const handleConfirmOrder = () => {
        // Navigasi ke halaman struk dengan membawa semua data pesanan
        navigation.navigate('OrderReceiptScreen', {
            orderedItems,
            totalPrice,
            shippingFee,
            finalTotal,
            shippingAddress,
            paymentMethod,
        });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Checkout</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView style={styles.container}>
                {/* Alamat Pengiriman */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Alamat Pengiriman</Text>
                    <View style={styles.card}>
                        <Ionicons name="location-outline" size={24} color="#E84A49" />
                        <Text style={styles.cardText}>{shippingAddress}</Text>
                    </View>
                </View>

                {/* Ringkasan Produk */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Ringkasan Pesanan</Text>
                    {orderedItems.map(item => (
                        <View key={item.product.id} style={[styles.card, styles.itemCard]}>
                            <Image source={{ uri: item.product.image }} style={styles.itemImage} />
                            <View style={styles.itemDetails}>
                                <Text style={styles.itemName}>{item.product.name}</Text>
                                <Text style={styles.itemQuantity}>Jumlah: {item.quantity}</Text>
                            </View>
                            <Text style={styles.itemPrice}>Rp {(parseInt(item.product.price.replace(/[^0-9]/g, '')) * item.quantity).toLocaleString('id-ID')}</Text>
                        </View>
                    ))}
                </View>

                {/* Rincian Pembayaran */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Rincian Pembayaran</Text>
                    <View style={styles.card}>
                        <View style={styles.row}>
                            <Text>Subtotal Produk</Text>
                            <Text>Rp {totalPrice.toLocaleString('id-ID')}</Text>
                        </View>
                        <View style={styles.row}>
                            <Text>Biaya Pengiriman</Text>
                            <Text>Rp {shippingFee.toLocaleString('id-ID')}</Text>
                        </View>
                        <View style={[styles.row, styles.totalRow]}>
                            <Text style={styles.totalText}>Total Pesanan</Text>
                            <Text style={styles.totalText}>Rp {finalTotal.toLocaleString('id-ID')}</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Footer */}
            <View style={styles.footer}>
                <View>
                    <Text style={styles.footerTotalLabel}>Total Pesanan</Text>
                    <Text style={styles.footerTotalPrice}>Rp {finalTotal.toLocaleString('id-ID')}</Text>
                </View>
                <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmOrder}>
                    <Text style={styles.confirmButtonText}>Konfirmasi Pesanan</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#FFF' },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, borderBottomWidth: 1, borderBottomColor: '#eee' },
    headerTitle: { fontSize: 18, fontWeight: 'bold' },
    container: { flex: 1, backgroundColor: '#F7F7F7', padding: 15 },
    section: { marginBottom: 20 },
    sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
    card: { backgroundColor: '#FFF', borderRadius: 8, padding: 15, flexDirection: 'row', alignItems: 'center' },
    cardText: { marginLeft: 10, flex: 1 },
    itemCard: { justifyContent: 'space-between' },
    itemImage: { width: 40, height: 40, borderRadius: 4 },
    itemDetails: { flex: 1, marginLeft: 10 },
    itemName: { fontWeight: '600' },
    itemQuantity: { color: '#666', fontSize: 12 },
    itemPrice: { fontWeight: 'bold' },
    row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
    totalRow: { paddingTop: 8, borderTopWidth: 1, borderTopColor: '#eee', marginTop: 8 },
    totalText: { fontWeight: 'bold', fontSize: 16 },
    footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, borderTopWidth: 1, borderTopColor: '#eee' },
    footerTotalLabel: { color: '#666' },
    footerTotalPrice: { fontSize: 18, fontWeight: 'bold', color: '#E84A49' },
    confirmButton: { backgroundColor: '#E84A49', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8 },
    confirmButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
});

export default CheckoutScreen;