import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { SafeAreaView } from 'react-native-safe-area-context';

// Komponen input yang bisa digunakan kembali
const ProfileInput = ({ label, value, onChangeText, keyboardType, multiline, placeholder }) => (
  <View style={styles.inputContainer}>
    <Text style={styles.inputLabel}>{label}</Text>
    <TextInput
      style={[styles.input, multiline && styles.multilineInput]}
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
      multiline={multiline}
      placeholder={placeholder}
      placeholderTextColor="#C8A096"
    />
  </View>
);

export default function EditProfile({ route, navigation }) {
  // Mengambil data pengguna saat ini dari parameter navigasi, dan flag dari mana navigasi berasal
  const { currentUser = {}, fromCheckout = false, fromProfile = false } = route.params || {};

  // Menginisialisasi state form dengan data pengguna saat ini
  const [firstName, setFirstName] = useState(currentUser.firstName || '');
  const [lastName, setLastName] = useState(currentUser.lastName || '');
  const [username, setUsername] = useState(currentUser.username || '');
  const [email, setEmail] = useState(currentUser.email || '');
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [postalCode, setPostalCode] = useState(currentUser.postalCode || '');
  const [address, setAddress] = useState(currentUser.address || route.params?.currentAddress || '');
  const [uri, setUri] = useState(currentUser.uri || 'https://i.pinimg.com/564x/d4/320d/d4320d563e4d41f1f63510646b353b34.jpg');

  // Fungsi untuk menangani penyimpanan profil
  const handleSaveProfile = () => {
    if (fromCheckout) {
      // Jika datang dari Checkout, kembali ke Checkout dengan alamat baru
      navigation.navigate('CheckoutScreen', { 
          updatedAddress: address,
          orderedItems: route.params.orderedItems,
          totalPrice: route.params.totalPrice,
          remainingItems: route.params.remainingItems,
      });
    } else if (fromProfile) { // Hanya kembali ke Profile jika datang dari Profile
      // Jika dari Profile, kembali ke Profile dengan semua data baru
      const updatedUser = { ...currentUser, firstName, lastName, username, email, phone, postalCode, address, uri };
      navigation.navigate('Profile', { updatedUser });
    }
  };

  // Fungsi untuk memilih gambar dari galeri
  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Izin Diperlukan', 'Maaf, kami memerlukan izin untuk mengakses galeri Anda.');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setUri(result.assets[0].uri);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header dengan tombol kembali */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#5B3A29" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Avatar Section */}
        <View style={styles.avatarOuterContainer}>
          <View style={styles.avatarInnerContainer}>
            <Image
              source={{ uri: uri }}
              style={styles.avatar}
            />
            <TouchableOpacity 
              style={styles.editAvatarButton}
              onPress={handlePickImage}
            >
              <Ionicons name="pencil" size={18} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Form Card */}
        <View style={styles.formCard}>

          <ProfileInput label="First Name" value={firstName} onChangeText={setFirstName} />
          <ProfileInput label="Last Name" value={lastName} onChangeText={setLastName} />
          <ProfileInput label="Username" value={username} onChangeText={setUsername} />
          <ProfileInput label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
          <ProfileInput label="Phone Number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          <ProfileInput label="Kode Pos" value={postalCode} onChangeText={setPostalCode} keyboardType="numeric" />
          <ProfileInput label="Alamat" value={address} onChangeText={setAddress} multiline />

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitButton} onPress={handleSaveProfile}>
            <Text style={styles.submitButtonText}>Simpan Perubahan</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF5E1',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#5B3A29',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#df8a75ff',
    borderRadius: 12,
  },
  // Avatar
  avatarOuterContainer: {
    alignItems: 'center',
    marginTop: 10,
    marginTop: 25,
    marginBottom: -45, // To create the overlap effect
    zIndex: 1,
  },
  avatarInnerContainer: {
    position: 'relative',
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: '#FFF5E1',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#E85A49',
    backgroundColor: '#5B3A29',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFF5E1',
  },
  // Form Card
  formCard: {
    backgroundColor: '#FFFFFF',
    backgroundColor: '#df8a75ff',
    marginHorizontal: 20,
    borderRadius: 32,
    paddingHorizontal: 20,
    paddingTop: 65, // Extra padding for the overlapping avatar
    paddingBottom: 30,
    elevation: 4,
  },
  // Input Fields
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#5B3A29',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#FDF3DF',
    backgroundColor: '#F4CFC4',
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8B1A3',
    borderColor: '#FFFFFF',
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#5B3A29',
  },
  multilineInput: {
    height: 100,
    textAlignVertical: 'top',
    paddingTop: 14,
  },
  // Submit Button
  submitButton: {
    backgroundColor: '#E85A49',
    backgroundColor: '#5B3A29',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 24,
    elevation: 2,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    color: '#FFF5E1',
  },
});