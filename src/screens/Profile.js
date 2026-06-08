import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

// Komponen untuk setiap item menu
const MenuItem = ({ icon, name, onPress }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <View style={styles.menuItemContent}>
      <Ionicons name={icon} size={22} color="#444" />
      <Text style={styles.menuItemText}>{name}</Text>
    </View>
    <Ionicons name="chevron-forward-outline" size={22} color="#6B6B6B" />
  </TouchableOpacity>
);

export default function Profile({ route, navigation }) {
  // State untuk menyimpan data pengguna dengan nilai default
  const [user, setUser] = useState({
    firstName: 'Dita',
    lastName: 'Ramadani',
    username: 'ditaramadani',
    email: 'ditaramadani@example.com',
    phone: '081234567890',
    postalCode: '12345',
    address: 'Jl. Kenangan No. 10, Jakarta',
    uri: 'https://i.pinimg.com/564x/d4/32/0d/d4320d563e4d41f1f63510646b353b34.jpg',
  });

  const [hasNewOrder, setHasNewOrder] = useState(false);

  // 1. Memuat data pengguna dari AsyncStorage saat komponen pertama kali dimuat
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem('@user_profile');
        if (jsonValue != null) {
          setUser(JSON.parse(jsonValue));
        }
      } catch (e) {
        console.error('Gagal memuat data pengguna.', e);
      }
    };
    loadUserData();
  }, []);

  // 2. Memperbarui dan menyimpan data pengguna jika ada perubahan dari layar lain
  useEffect(() => {
    if (route.params?.updatedUser) {
      const newUserData = route.params.updatedUser;
      setUser(newUserData);
      // Simpan perubahan dari EditProfile ke AsyncStorage
      AsyncStorage.setItem('@user_profile', JSON.stringify(newUserData)).catch(e => console.error('Gagal menyimpan data setelah edit.', e));
    }
    if (route.params?.newOrder) {
      setHasNewOrder(true);
      navigation.setParams({ newOrder: false });
    }
  }, [route.params?.updatedUser, route.params?.newOrder]);

  // Fungsi untuk menyimpan data pengguna ke AsyncStorage
  const saveUser = async (newUserData) => {
    setUser(newUserData);
    await AsyncStorage.setItem('@user_profile', JSON.stringify(newUserData));
  };

    const handleLogout = async () => {
    await AsyncStorage.removeItem("user");
    navigation.replace("LoginPage");
  };

  const handlePickImage = async () => {
    // 1. Minta izin untuk mengakses galeri
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Izin Diperlukan', 'Maaf, kami memerlukan izin untuk mengakses galeri Anda agar fitur ini berfungsi.');
      return;
    }

    // 2. Buka galeri gambar
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1], // Menjaga gambar tetap persegi
      quality: 1,
    });

    // 3. Perbarui state jika pengguna memilih gambar
    if (!result.canceled) {
      const newUserData = { ...user, uri: result.assets[0].uri };
      // Panggil fungsi saveUser untuk memperbarui state dan menyimpan ke AsyncStorage
      saveUser(newUserData);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>

        {/* 1. HEADER TANPA IKON KANAN */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back-outline" size={28} color="#1C1C1C" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>My Profile</Text>
          <View style={{ width: 28 }} />
        </View>

        {/* 2. PROFILE SECTION */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            <Image
              source={{ uri: user.uri }}
              style={styles.profileImage}
            />
            <TouchableOpacity 
              style={styles.cameraIconContainer}
              onPress={handlePickImage}
            >
              <Ionicons name="camera-outline" size={16} color="#FFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user.firstName} {user.lastName}</Text>
            <Text style={styles.profileEmail}>{user.email}</Text>
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() => navigation.navigate('EditProfile', { currentUser: user, fromProfile: true })}
          >
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* 3. MENU LIST */}
        <View style={styles.menuContainer}>

          <MenuItem
            icon="heart-outline"
            name="Panduan pengguna"
            onPress={() => navigation.navigate('UserGuideScreen')}
          />

          <TouchableOpacity
            onPress={() => {
              setHasNewOrder(false); // Menghilangkan notifikasi badge
              navigation.navigate('OrderList'); // Mengarahkan ke tab 'Pesanan'
            }}
          >
            <View style={styles.menuItem}>
              <View style={styles.menuItemContent}>
                <Ionicons name="list-outline" size={22} color="#444" />
                <Text style={styles.menuItemText}>Pesanan</Text>
                {hasNewOrder && <View style={styles.orderBadge} />}
              </View>
              <Ionicons name="chevron-forward-outline" size={22} color="#6B6B6B" />
            </View>
          </TouchableOpacity>

          {/* SUDAH DISAMBUNGKAN KE SettingsScreen */}
          <MenuItem
            icon="help-circle-outline"
            name="Bantuan"
            onPress={() => navigation.navigate('SettingsScreen')}
          />

          <MenuItem
            icon="log-out-outline"
            name="Log Out"
            onPress={handleLogout}
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FDF3DF',
  },
  container: {
    flex: 1,
  },

  // HEADER
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1C',
    flex: 1,
    textAlign: 'center',
  },

  // PROFILE SECTION
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  profileImageContainer: {
    position: 'relative',
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  cameraIconContainer: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#3B82F6',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FDF3DF',
  },
  profileInfo: {
    marginLeft: 15,
    flex: 1,
  },
  profileName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1C1C1C',
  },
  profileEmail: {
    fontSize: 14,
    color: '#6B6B6B',
    marginTop: 2,
  },
  editButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  editButtonText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },

  // MENU LIST
  menuContainer: {
    marginTop: 40,
    paddingHorizontal: 20,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE3CB',
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemText: {
    marginLeft: 15,
    fontSize: 16,
    color: '#1C1C1C',
    fontWeight: '500',
  },

  orderBadge: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'red',
    marginLeft: 10,
  },
});
