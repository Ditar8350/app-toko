import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, Modal, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Swipeable, GestureHandlerRootView } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCart } from './CartContext';

const initialReviews = [
  {
    id: 1,
    user: 'Aisyah',
    uri: 'https://i.pinimg.com/736x/2a/50/a8/2a50a8ac695740b2fd5ca59c584229d4.jpg',
    rating: 5,
    comment: 'Kuenya enak banget, lembut dan manisnya pas! Pengiriman juga cepat. Recommended!',
  },
  {
    id: 2,
    user: 'Budi Santoso',
    uri: 'https://i.pinimg.com/736x/17/2c/f2/172cf25448858da4dfadfa9f0e244899.jpg',
    rating: 4,
    comment: 'Rasanya otentik, seperti buatan rumah. Hanya saja ukurannya sedikit lebih kecil dari ekspektasi.',
  },
];

const StarRating = ({ rating, onRatingChange, isInteractive = false }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <TouchableOpacity key={i} onPress={() => isInteractive && onRatingChange && onRatingChange(i)} disabled={!isInteractive}>
        <Ionicons
          name={i <= rating ? 'star' : 'star-outline'}
          size={isInteractive ? 30 : 16}
          color="#FFC700"
        />
      </TouchableOpacity>
    );
  }
  return <View style={[styles.starContainer, onRatingChange && styles.starContainerInteractive]}>{stars}</View>;
};

export default function ProductDetail({ route, navigation }) {
  const { product } = route.params;
  const [reviews, setReviews] = useState(initialReviews);
  const [isReviewModalVisible, setReviewModalVisible] = useState(false);
  const [newRating, setNewRating] = useState(0);
  const [newComment, setNewComment] = useState('');
  const [currentUserUri, setCurrentUserUri] = useState('https://i.pinimg.com/564x/d4/320d/d4320d563e4d41f1f63510646b353b34.jpg');
  const { addToCart } = useCart();

  useEffect(() => {
    const loadReviews = async () => {
      try {
        const savedReviews = await AsyncStorage.getItem(`@reviews_product_${product.id}`);
        if (savedReviews !== null) {
          setReviews(JSON.parse(savedReviews));
        } else {
          setReviews(initialReviews);
        }
      } catch (e) {
        console.error('Gagal memuat ulasan.', e);
        setReviews(initialReviews);
      }
    };
    loadReviews();

    const loadUserUri = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem('@user_profile');
        if (jsonValue != null) {
          const userProfile = JSON.parse(jsonValue);
          setCurrentUserUri(userProfile.uri || 'https://i.pinimg.com/564x/d4/320d/d4320d563e4d41f1f63510646b353b34.jpg');
        }
      } catch (e) {
        console.error('Gagal memuat uri pengguna.', e);
      }
    };
    loadUserUri();
  }, [product.id]);

  const handleAddToCartPress = () => {
    addToCart(product);
  };

  const handleSubmitReview = async () => {
    if (newRating === 0 || newComment.trim() === '') {
      Alert.alert('Input Tidak Lengkap', 'Harap berikan rating bintang dan isi komentar Anda.');
      return;
    }
    const newReview = {
      id: Date.now(),
      user: 'Dita Ramadani',
      uri: currentUserUri,
      rating: newRating,
      comment: newComment
    };
    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);

    try {
      await AsyncStorage.setItem(`@reviews_product_${product.id}`, JSON.stringify(updatedReviews));
    } catch (e) {
      console.error('Gagal menyimpan ulasan.', e);
    }

    setReviewModalVisible(false);
    setNewRating(0);
    setNewComment('');
  };

  const handleDeleteReview = async (reviewId) => {
    const updatedReviews = reviews.filter(review => review.id !== reviewId);
    setReviews(updatedReviews);
    try {
      await AsyncStorage.setItem(`@reviews_product_${product.id}`, JSON.stringify(updatedReviews));
    } catch (e) {
      console.error('Gagal menghapus ulasan.', e);
    }
  };

  const renderRightActions = (reviewId) => (
    <TouchableOpacity
      style={styles.deleteButton}
      onPress={() => handleDeleteReview(reviewId)}
    >
      <Ionicons name="trash-outline" size={24} color="#FFF" />
    </TouchableOpacity>
  );

  // ✅ Ambil field dari Laravel (nama, harga, gambar, deskripsi)
  const productName = product.nama || product.name || '-';
  const productPrice = product.harga
    ? `Rp ${Number(product.harga).toLocaleString('id-ID')}`
    : product.price || '-';
  const productImage = product.gambar || product.image || null;
  const productDescription = product.deskripsi || product.description || 'Tidak ada deskripsi.';
  const productCategory = product.category?.nama || product.category || '-';
  const productStok = product.stok !== undefined ? product.stok : '-';

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#5B3A29" />
        </TouchableOpacity>

        <ScrollView>
          {/* Gambar Produk */}
          {productImage ? (
            <Image source={{ uri: productImage }} style={styles.productImage} />
          ) : (
            <View style={[styles.productImage, { backgroundColor: '#eee', justifyContent: 'center', alignItems: 'center' }]}>
              <Ionicons name="image-outline" size={60} color="#ccc" />
            </View>
          )}

          <View style={styles.detailsContainer}>
            {/* Nama & Harga */}
            <View style={styles.titleContainer}>
              <Text style={styles.productName}>{productName}</Text>
              <Text style={styles.productPrice}>{productPrice}</Text>
            </View>

            {/* Kategori & Stok */}
            <View style={styles.badgeRow}>
              <View style={styles.badge}>
                <Ionicons name="pricetag-outline" size={12} color="#E85A49" />
                <Text style={styles.badgeText}>{productCategory}</Text>
              </View>
              <View style={styles.badge}>
                <Ionicons name="archive-outline" size={12} color="#E85A49" />
                <Text style={styles.badgeText}>Stok: {productStok}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            {/* Deskripsi */}
            <Text style={styles.sectionTitle}>Deskripsi Produk</Text>
            <Text style={styles.productDescription}>{productDescription}</Text>

            {/* Ulasan */}
            <View style={styles.reviewHeader}>
              <Text style={styles.sectionTitle}>Ulasan Produk</Text>
              <TouchableOpacity onPress={() => setReviewModalVisible(true)}>
                <Text style={styles.writeReviewButton}>Tulis Ulasan</Text>
              </TouchableOpacity>
            </View>

            {reviews.map((review) => (
              <Swipeable key={review.id} renderRightActions={() => renderRightActions(review.id)}>
                <View style={styles.reviewItem}>
                  <Image source={{ uri: review.uri }} style={styles.reviewAvatar} />
                  <View style={styles.reviewContent}>
                    <Text style={styles.reviewUser}>{review.user}</Text>
                    <StarRating rating={review.rating} isInteractive={false} />
                    <Text style={styles.reviewComment}>{review.comment}</Text>
                  </View>
                </View>
              </Swipeable>
            ))}
          </View>
        </ScrollView>

        {/* Tombol Tambah ke Keranjang */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCartPress}>
            <Ionicons name="cart" size={22} color="#FFF5E1" />
            <Text style={styles.addToCartText}>Tambah ke Keranjang</Text>
          </TouchableOpacity>
        </View>

        {/* Modal Ulasan */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={isReviewModalVisible}
          onRequestClose={() => setReviewModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Beri Ulasan</Text>
              <StarRating rating={newRating} onRatingChange={setNewRating} isInteractive={true} />
              <TextInput
                style={styles.commentInput}
                placeholder="Bagikan pendapatmu tentang produk ini..."
                multiline
                value={newComment}
                onChangeText={setNewComment}
              />
              <View style={styles.modalButtons}>
                <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={() => setReviewModalVisible(false)}>
                  <Text style={styles.cancelButtonText}>Batal</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.modalButton, styles.submitButton]} onPress={handleSubmitReview}>
                  <Text style={styles.submitButtonText}>Kirim</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF5E1' },
  backButton: {
    position: 'absolute',
    top: 45,
    left: 15,
    zIndex: 10,
    backgroundColor: 'rgba(255, 245, 225, 0.8)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productImage: { width: '100%', height: 350, resizeMode: 'cover' },
  detailsContainer: {
    backgroundColor: '#FFF5E1',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    padding: 20,
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#5B3A29',
    flex: 1,
    marginRight: 10,
  },
  productPrice: { fontSize: 22, fontWeight: 'bold', color: '#E85A49' },
  badgeRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FDE4E1',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 4,
  },
  badgeText: {
    fontSize: 12,
    color: '#E85A49',
    fontWeight: '600',
  },
  divider: { height: 1, backgroundColor: '#E8B1A3', marginVertical: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#5B3A29' },
  productDescription: { fontSize: 15, color: '#6B4F43', lineHeight: 22 },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },
  writeReviewButton: { color: '#E85A49', fontWeight: 'bold', fontSize: 14 },
  reviewItem: {
    flexDirection: 'row',
    marginTop: 15,
    padding: 15,
    backgroundColor: '#FDF3DF',
    borderRadius: 15,
  },
  reviewAvatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  reviewContent: { flex: 1 },
  reviewUser: { fontWeight: 'bold', marginBottom: 4, color: '#5B3A29' },
  starContainer: { flexDirection: 'row' },
  starContainerInteractive: { justifyContent: 'center', marginVertical: 20, gap: 10 },
  reviewComment: { color: '#6B4F43', marginTop: 6, lineHeight: 20 },
  deleteButton: {
    backgroundColor: '#E85A49',
    justifyContent: 'center',
    alignItems: 'center',
    width: 75,
    marginTop: 15,
    borderRadius: 15,
  },
  footer: {
    padding: 15,
    backgroundColor: '#FFF5E1',
    borderTopWidth: 1,
    borderTopColor: '#E8B1A3',
  },
  addToCartButton: {
    backgroundColor: '#5B3A29',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  addToCartText: { color: '#FFF5E1', fontSize: 16, fontWeight: 'bold', marginLeft: 8 },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  commentInput: {
    width: '100%',
    height: 100,
    borderWidth: 1,
    borderColor: '#E8B1A3',
    borderRadius: 8,
    padding: 10,
    textAlignVertical: 'top',
    marginTop: 10,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  cancelButton: { backgroundColor: '#FDF3DF' },
  cancelButtonText: { color: '#5B3A29', fontWeight: 'bold' },
  submitButton: { backgroundColor: '#5B3A29' },
  submitButtonText: { color: '#FFF5E1', fontWeight: 'bold' },
});