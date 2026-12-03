import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { addToCart } from './cart';
import { API } from './index';
import { useTheme } from './theme';

export default function FoodScreen() {
  const router = useRouter();
  const theme = useTheme();
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState<number[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch(`${API}/food.php`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setFoodItems(data.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = foodItems.filter((item: any) =>
    item.name?.toLowerCase().includes(search.toLowerCase()) ||
    item.category?.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (item: any) => {
    addToCart({ ...item, type: 'food' });
    setAdded(prev => [...prev, item.id]);
    setTimeout(() => setAdded(prev => prev.filter(id => id !== item.id)), 1000);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>🍕 Food</Text>
        <Text style={styles.headerSubtitle}>Order your food</Text>
        <TouchableOpacity style={styles.cartBtn} onPress={() => router.push('/(tabs)/cart')}>
          <Text style={styles.cartText}>🛒 Cart</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.searchContainer, { backgroundColor: theme.card }]}>
        <TextInput
          style={[styles.searchInput, { backgroundColor: theme.bg, color: theme.text, borderColor: theme.border }]}
          placeholder="🔍 Search food..."
          placeholderTextColor={theme.subtext}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <View style={styles.list}>
        {loading ? (
          <ActivityIndicator size="large" color="#ff6584" style={{ marginTop: 40 }} />
        ) : filtered.length === 0 ? (
          <Text style={[styles.empty, { color: theme.subtext }]}>No items found</Text>
        ) : (
          filtered.map((item: any) => (
            <View key={item.id} style={[styles.card, { backgroundColor: theme.card }]}>
              <View style={[styles.cardIcon, { backgroundColor: theme.bg }]}>
                <Text style={styles.iconText}>🍕</Text>
              </View>
              <View style={styles.cardContent}>
                <Text style={[styles.cardTitle, { color: theme.text }]}>{item.name}</Text>
                <Text style={styles.cardCategory}>{item.category}</Text>
                <Text style={[styles.cardPrice, { color: theme.text }]}>{item.price} EGP</Text>
                <Text style={[styles.cardQuantity, { color: theme.subtext }]}>Available: {item.available_quantity}</Text>
              </View>
              <TouchableOpacity
                style={[styles.addButton, added.includes(item.id) && styles.addedButton]}
                onPress={() => handleAdd(item)}>
                <Text style={styles.addButtonText}>
                  {added.includes(item.id) ? '✓' : '+'}
                </Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { backgroundColor: '#ff6584', padding: 30, alignItems: 'center' },
  backButton: { alignSelf: 'flex-start', marginBottom: 10 },
  backText: { color: '#fff', fontSize: 16 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  headerSubtitle: { fontSize: 14, color: '#ffffffcc' },
  cartBtn: { marginTop: 10, backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 6 },
  cartText: { color: '#ff6584', fontWeight: 'bold', fontSize: 14 },
  searchContainer: { padding: 16 },
  searchInput: { borderRadius: 12, padding: 12, fontSize: 14, borderWidth: 1 },
  list: { padding: 16 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16 },
  card: { borderRadius: 16, padding: 16, marginBottom: 16, flexDirection: 'row', alignItems: 'center', gap: 12, elevation: 3 },
  cardIcon: { width: 56, height: 56, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  iconText: { fontSize: 28 },
  cardContent: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  cardCategory: { fontSize: 13, color: '#ff6584', marginBottom: 4 },
  cardPrice: { fontSize: 14, fontWeight: 'bold' },
  cardQuantity: { fontSize: 12 },
  addButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#ff6584', alignItems: 'center', justifyContent: 'center' },
  addedButton: { backgroundColor: '#43b89c' },
  addButtonText: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
});