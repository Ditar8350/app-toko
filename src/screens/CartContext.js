import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Load cart items from AsyncStorage on component mount
  useEffect(() => {
    loadCartItems();
  }, []);

  // Save cart items to AsyncStorage whenever cartItems state changes
  useEffect(() => {
    saveCartItems(cartItems);
  }, [cartItems]);

  const loadCartItems = async () => {
    try {
      const storedCart = await AsyncStorage.getItem('@cart_items');
      if (storedCart) {
        setCartItems(JSON.parse(storedCart));
      }
    } catch (e) {
      console.error('Failed to load cart items from storage', e);
    }
  };

  const saveCartItems = async (items) => {
    try {
      await AsyncStorage.setItem('@cart_items', JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save cart items to storage', e);
    }
  };

  const addToCart = (product, quantity = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.product.id === product.id);
      if (existingItem) {
        const updatedItems = prevItems.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
        Alert.alert("Berhasil", `${product.name} ditambahkan ke keranjang. Jumlah: ${existingItem.quantity + quantity}`);
        return updatedItems;
      } else {
        Alert.alert("Berhasil", `${product.name} ditambahkan ke keranjang.`);
        return [...prevItems, { product, quantity, selected: true }]; // Default to selected
      }
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId, amount) => {
    setCartItems(prevItems => {
      const updatedItems = prevItems.map(item => {
        if (item.product.id === productId) {
          const newQuantity = item.quantity + amount;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
        }
        return item;
      }).filter(Boolean); // Remove null items (quantity <= 0)
      return updatedItems;
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, setCartItems }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);