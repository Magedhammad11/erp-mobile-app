import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from './theme';

export let cartItems: any[] = [];

export function addToCart(item: any) {
  const existing = cartItems.find(i => i.id === item.id && i.type === item.type);
  if (existing) {
    existing.quantity += 1;
  } else {
    cartItems.push({ ...item, quantity: 1 });
  }
}

export function getCartCount() {
  return cartItems.reduce((sum, i) => sum + i.quantity, 0);
}

export default function CartScreen() {
  const router = useRouter();
  const theme = useTheme();
  const [items, setItems] = useState([...cartItems]);
  const [step, setStep] = useState<'cart' | 'address'>('cart');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [address2, setAddress2] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');

  const removeItem = (id: number, type: string) => {
    const index = cartItems.findIndex(i => i.id === id && i.type === type);
    if (index !== -1) {
      cartItems.splice(index, 1);
      setItems([...cartItems]);
    }
  };

  const updateQty = (id: number, type: string, delta: number) => {
    const item = cartItems.find(i => i.id === id && i.type === type);
    if (item) {
      item.quantity += delta;
      if (item.quantity <= 0) {
        removeItem(id, type);
        return;
      }
      setItems([...cartItems]);
    }
  };

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handleCheckout = () => {
    if (items.length === 0) {
      Alert.alert('Error', 'Cart is empty');
      return;
    }
    setStep('address');
  };

  const handleOrder = () => {
    if (!fullName || !phone || !address || !city) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    Alert.alert('Success', `Order placed successfully!\n\nDelivery to: ${fullName}\n${address}, ${city}\n${country}\nPhone: ${phone}`, [
      { text: 'OK', onPress: () => { cartItems.length = 0; setItems([]); setStep('cart'); router.back(); } }
    ]);
  };

  if (step === 'address') {
    return (
      <ScrollView style={[styles.container, { backgroundColor: theme.bg }]}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => setStep('cart')}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>📦 Delivery Address</Text>
          <Text style={styles.headerSubtitle}>Fill in your details</Text>
        </View>

        <View style={styles.form}>
          <Text style={[styles.label, { color: theme.text }]}>Full Name *</Text>
          <TextInput
            style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
            placeholder="Enter your full name"
            placeholderTextColor={theme.subtext}
            value={fullName}
            onChangeText={setFullName}
          />

          <Text style={[styles.label, { color: theme.text }]}>Phone *</Text>
          <TextInput
            style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
            placeholder="Enter your phone number"
            placeholderTextColor={theme.subtext}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <Text style={[styles.label, { color: theme.text }]}>Address *</Text>
          <TextInput
            style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
            placeholder="Enter your address"
            placeholderTextColor={theme.subtext}
            value={address}
            onChangeText={setAddress}
          />

          <Text style={[styles.label, { color: theme.text }]}>Address Line 2 (Optional)</Text>
          <TextInput
            style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
            placeholder="Apartment, suite, etc."
            placeholderTextColor={theme.subtext}
            value={address2}
            onChangeText={setAddress2}
          />

          <Text style={[styles.label, { color: theme.text }]}>City *</Text>
          <TextInput
            style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
            placeholder="Enter your city"
            placeholderTextColor={theme.subtext}
            value={city}
            onChangeText={setCity}
          />

          <Text style={[styles.label, { color: theme.text }]}>Postal Code (Optional)</Text>
          <TextInput
            style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
            placeholder="Enter postal code"
            placeholderTextColor={theme.subtext}
            value={postalCode}
            onChangeText={setPostalCode}
            keyboardType="numeric"
          />

          <Text style={[styles.label, { color: theme.text }]}>Country (Optional)</Text>
          <TextInput
            style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
            placeholder="Enter your country"
            placeholderTextColor={theme.subtext}
            value={country}
            onChangeText={setCountry}
          />

          <Text style={[styles.totalText, { color: theme.text }]}>Total: {total.toFixed(2)} EGP</Text>

          <TouchableOpacity style={styles.orderBtn} onPress={handleOrder}>
            <Text style={styles.orderText}>Place Order</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>🛒 Cart</Text>
        <Text style={styles.headerSubtitle}>{items.length} items</Text>
      </View>

      <ScrollView style={styles.list}>
        {items.length === 0 ? (
          <Text style={[styles.empty, { color: theme.subtext }]}>Cart is empty</Text>
        ) : (
          items.map((item) => (
            <View key={`${item.type}-${item.id}`} style={[styles.card, { backgroundColor: theme.card }]}>
              <View style={styles.cardContent}>
                <Text style={[styles.cardTitle, { color: theme.text }]}>{item.name}</Text>
                <Text style={styles.cardPrice}>{item.price} EGP</Text>
              </View>
              <View style={styles.qtyRow}>
                <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQty(item.id, item.type, -1)}>
                  <Text style={styles.qtyText}>-</Text>
                </TouchableOpacity>
                <Text style={[styles.qtyNum, { color: theme.text }]}>{item.quantity}</Text>
                <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQty(item.id, item.type, 1)}>
                  <Text style={styles.qtyText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: theme.card, borderTopColor: theme.border }]}>
        <Text style={[styles.total, { color: theme.text }]}>Total: {total.toFixed(2)} EGP</Text>
        <TouchableOpacity style={styles.orderBtn} onPress={handleCheckout}>
          <Text style={styles.orderText}>Checkout →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { backgroundColor: '#6c63ff', padding: 30, alignItems: 'center' },
  backButton: { alignSelf: 'flex-start', marginBottom: 10 },
  backText: { color: '#fff', fontSize: 16 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  headerSubtitle: { fontSize: 14, color: '#ffffffcc' },
  list: { flex: 1, padding: 16 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16 },
  card: { borderRadius: 16, padding: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', elevation: 3 },
  cardContent: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  cardPrice: { fontSize: 14, color: '#6c63ff', fontWeight: 'bold' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qtyBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#6c63ff', alignItems: 'center', justifyContent: 'center' },
  qtyText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  qtyNum: { fontSize: 16, fontWeight: 'bold', minWidth: 24, textAlign: 'center' },
  footer: { padding: 16, borderTopWidth: 1 },
  total: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
  orderBtn: { backgroundColor: '#6c63ff', borderRadius: 12, padding: 16, alignItems: 'center' },
  orderText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  form: { padding: 24 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 6, marginTop: 12 },
  input: { borderRadius: 12, padding: 16, fontSize: 16, borderWidth: 1, marginBottom: 8 },
  totalText: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginTop: 16, marginBottom: 8 },
});