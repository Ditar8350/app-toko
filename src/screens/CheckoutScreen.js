import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from './CartContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const CheckoutScreen = ({ route, navigation }) => {
    const { orderedItems = [], totalPrice = 0, remainingItems = [] } = route.params || {};

    // Menggunakan state untuk alamat agar bisa diubah
    const [shippingAddress, setShippingAddress] = useState(route.params?.currentUser?.address || 'Jl. Kenangan No. 10, Jakarta');
    
    // Simpan data user untuk dikirim ke EditProfile
    const [user, setUser] = useState({
        firstName: 'Dita',
        lastName: 'Ramadani',
        username: 'ditaramadani',
        email: 'ditaramadani@example.com',
        phone: '081234567890',
        postalCode: '12345',
        address: shippingAddress,
    });
    const { clearCart, setCartItems } = useCart();

    const paymentMethod = 'Cash on Delivery';
    const shippingFee = 15000;
    const finalTotal = totalPrice + shippingFee;

    // useEffect untuk memperbarui alamat jika ada perubahan dari halaman EditProfile
    useEffect(() => {
        if (route.params?.updatedAddress) {
            setShippingAddress(route.params.updatedAddress);
            setUser(prevUser => ({ ...prevUser, address: route.params.updatedAddress }));
        }
    }, [route.params?.updatedAddress]);

    const handleConfirmOrder = () => {
        // Navigasi ke halaman struk dengan membawa semua data pesanan
        navigation.navigate('OrderReceiptScreen', {
            orderedItems,
            remainingItems,
            totalPrice,
            shippingFee,
            finalTotal,
            shippingAddress,
            paymentMethod,
            customerName: `${user.firstName} ${user.lastName}`,
        });
        // Setelah pesanan dikonfirmasi, perbarui keranjang global
        setCartItems(remainingItems); // Hanya sisakan item yang tidak di-checkout
        // Atau jika ingin benar-benar kosongkan keranjang: clearCart(); // Hapus baris ini jika ingin mengosongkan keranjang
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
                        <View style={styles.addressDetails}>
                            <Text style={styles.addressName}>{user.firstName} {user.lastName}</Text>
                            <Text style={styles.addressContact}>{user.phone}</Text>
                            <Text style={styles.addressText}>{shippingAddress}</Text>
                        </View>
                        <TouchableOpacity onPress={() => navigation.navigate('EditProfile', { 
                            fromCheckout: true, 
                            currentUser: user, // Kirim data user lengkap
                            // Kirim juga data keranjang agar tidak hilang saat kembali
                            orderedItems: orderedItems,
                            totalPrice: totalPrice,
                            remainingItems: remainingItems,
                         })}>
                            <Text style={styles.changeButton}>Ubah</Text>
                        </TouchableOpacity>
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

                {/* Metode Pembayaran */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Metode Pembayaran</Text>
                    <View style={styles.card}>
                        <Ionicons name="cash-outline" size={24} color="#E84A49" />
                        <Text style={styles.cardText}>{paymentMethod}</Text>
                    </View>
                </View>

                {/* Rincian Pembayaran */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Rincian Pembayaran</Text>
                    <View style={[styles.card, { flexDirection: 'column', alignItems: 'stretch' }]}>
                        <View style={styles.paymentRow}>
                            <Text style={styles.paymentLabel}>Subtotal Produk</Text>
                            <Text style={styles.paymentValue}>Rp {totalPrice.toLocaleString('id-ID')}</Text>
                        </View>
                        <View style={styles.paymentRow}>
                            <Text style={styles.paymentLabel}>Biaya Pengiriman</Text>
                            <Text style={styles.paymentValue}>Rp {shippingFee.toLocaleString('id-ID')}</Text>
                        </View>
                        <View style={[styles.paymentRow, styles.totalRow]}>
                            <Text style={styles.totalText}>Total Pesanan</Text>
                            <Text style={styles.totalText}>Rp {finalTotal.toLocaleString('id-ID')}</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Footer */}
            <View style={styles.footer}>
                <View style={styles.footerTotalContainer}>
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
    sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10, color: '#333' },
    card: { 
        backgroundColor: '#FFF', 
        borderRadius: 8, 
        padding: 15, 
        flexDirection: 'row', 
        alignItems: 'flex-start' 
    },
    addressDetails: {
        flex: 1,
        marginLeft: 10,
    },
    addressName: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    addressContact: {
        color: '#555',
        marginVertical: 2,
    },
    addressText: { color: '#555' },
    changeButton: { color: '#E84A49', fontWeight: 'bold', marginLeft: 10 },
    itemCard: { justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center' },
    itemImage: { width: 40, height: 40, borderRadius: 4 },
    itemDetails: { flex: 1, marginLeft: 10 },
    itemName: { fontWeight: '600' },
    itemQuantity: { color: '#666', fontSize: 12 },
    itemPrice: { fontWeight: 'bold' },
    paymentRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    paymentLabel: { color: '#555', fontSize: 15 },
    paymentValue: { color: '#333', fontSize: 15 },
    totalRow: { paddingTop: 10, borderTopWidth: 1, borderTopColor: '#eee', marginTop: 5 },
    totalText: { fontWeight: 'bold', fontSize: 16, color: '#333' },
    footer: { 
        flexDirection: 'row', 
        justifyContent: 'flex-end', 
        alignItems: 'center', 
        padding: 15, 
        borderTopWidth: 1, 
        borderTopColor: '#eee',
        backgroundColor: '#FFF',
    },
    footerTotalContainer: {
        flex: 1,
        alignItems: 'flex-start',
    },
    footerTotalLabel: { color: '#666', fontSize: 14 },
    footerTotalPrice: { fontSize: 18, fontWeight: 'bold', color: '#E84A49' },
    confirmButton: { 
        backgroundColor: '#E84A49', 
        paddingVertical: 12, 
        paddingHorizontal: 20, 
        borderRadius: 8 
    },
    confirmButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
});

export default CheckoutScreen;