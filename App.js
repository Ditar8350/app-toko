import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import SplashScreen from "./src/screens/SplashScreen";
import LoginPage from "./src/screens/LoginPage";
import Home from "./src/screens/Home"; // Nama diubah menjadi HomeScreen untuk konsistensi
import ForgotPassword from "./src/screens/ForgotPassword";
import Otp from "./src/screens/Otp";
import Facebook from "./src/screens/Facebook";
import Google from "./src/screens/Google";
import Register from "./src/screens/Register";
import KueKering from "./src/screens/KueKering";
import ProductDetail from "./src/screens/ProductDetail";
// import Placeholder from "./src/screens/Placeholder"; // Tidak digunakan
import Profile from "./src/screens/Profile";
import EditProfile from "./src/screens/EditProfile";
import CartScreen from "./src/screens/CartScreen";
import CheckoutScreen from "./src/screens/CheckoutScreen";
import OrderReceiptScreen from "./src/screens/OrderReceiptScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import SettingsDetailScreen from "./src/screens/SettingsDetailScreen";
import OrderListScreen from "./src/screens/OrderListScreen";
import UserGuideScreen from "./src/screens/UserGuideScreen";
import { CartProvider } from "./src/screens/CartContext";
import ResetPassword from "./src/screens/ResetPassword";
import AdminPanel from "./src/screens/AdminPanel";


const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Komponen ini khusus untuk mengatur navigasi tab bawah
function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#E84A3A",
        tabBarInactiveTintColor: "gray",
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === "HomeTab") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "OrderList") {
            iconName = focused ? "list" : "list-outline";
          } else if (route.name === "ProfileTab") {
            iconName = focused ? "person" : "person-outline";
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStackNavigator} options={{ title: "Home" }} />
      <Tab.Screen name="OrderList" component={OrderListScreen} options={{ title: "Pesanan" }} />
      <Tab.Screen name="ProfileTab" component={Profile} options={{ title: "Profil" }} />
    </Tab.Navigator>
  );
}

// Stack untuk halaman-halaman yang berasal dari tab Home
const HomeStack = createStackNavigator(); // Pastikan ini didefinisikan
function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="Home" component={Home} />
      <HomeStack.Screen name="ProductDetail" component={ProductDetail} />
    </HomeStack.Navigator>
  );
}

export default function App() {
  return (
    <CartProvider> {/* Pembungkus CartProvider agar state keranjang tersedia di seluruh aplikasi */}
      <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="LoginPage" component={LoginPage} />
        
        {/* Grup halaman yang memiliki tab bawah */}
        <Stack.Screen name="Main" component={MainTabNavigator} />

        <Stack.Screen name="AdminPanel" component={AdminPanel} />

        {/* Halaman lain yang bisa diakses dari dalam tab */}
        <Stack.Screen name="Otp" component={Otp} />
        <Stack.Screen name="Facebook" component={Facebook} />
        <Stack.Screen name="Google" component={Google} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="KueKering" component={KueKering} />
        <Stack.Screen name="EditProfile" component={EditProfile} />
        <Stack.Screen name="CartScreen" component={CartScreen} />
        <Stack.Screen name="CheckoutScreen" component={CheckoutScreen} />
        <Stack.Screen name="OrderReceiptScreen" component={OrderReceiptScreen} />
        <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
        <Stack.Screen name="SettingsDetailScreen" component={SettingsDetailScreen} />
        <Stack.Screen name="UserGuideScreen" component={UserGuideScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
        <Stack.Screen name="ResetPassword" component={ResetPassword} />
      </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}
