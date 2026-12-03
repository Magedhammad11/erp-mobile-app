import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from './theme';

const orderHistory = [
  { id: 1, date: '2026-04-20', items: 'Beef Burger x2, Orange Juice x1', total: 58, status: 'Delivered' },
  { id: 2, date: '2026-04-21', items: 'CNC Lathe Machine x1', total: 50000, status: 'Processing' },
  { id: 3, date: '2026-04-22', items: 'Large Pizza x1, Cheesecake x2', total: 65, status: 'Delivered' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState('profile');

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: () => router.replace('/(tabs)/index') },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>👤</Text>
        </View>
        <Text style={styles.name}>Ahmed Mohamed</Text>
        <Text style={styles.email}>ahmed@example.com</Text>
      </View>

      <View style={[styles.tabs, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'profile' && styles.tabActive]}
          onPress={() => setActiveTab('profile')}>
          <Text style={[styles.tabText, { color: activeTab === 'profile' ? '#6c63ff' : theme.subtext }]}>Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'orders' && styles.tabActive]}
          onPress={() => setActiveTab('orders')}>
          <Text style={[styles.tabText, { color: activeTab === 'orders' ? '#6c63ff' : theme.subtext }]}>Order History</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {activeTab === 'profile' ? (
          <View style={styles.profileInfo}>
            <View style={[styles.infoCard, { backgroundColor: theme.card }]}>
              <Text style={[styles.infoLabel, { color: theme.subtext }]}>Username</Text>
              <Text style={[styles.infoValue, { color: theme.text }]}>ahmed</Text>
            </View>
            <View style={[styles.infoCard, { backgroundColor: theme.card }]}>
              <Text style={[styles.infoLabel, { color: theme.subtext }]}>Email</Text>
              <Text style={[styles.infoValue, { color: theme.text }]}>ahmed@example.com</Text>
            </View>
            <View style={[styles.infoCard, { backgroundColor: theme.card }]}>
              <Text style={[styles.infoLabel, { color: theme.subtext }]}>Member Since</Text>
              <Text style={[styles.infoValue, { color: theme.text }]}>April 2026</Text>
            </View>
            <View style={[styles.infoCard, { backgroundColor: theme.card }]}>
              <Text style={[styles.infoLabel, { color: theme.subtext }]}>Total Orders</Text>
              <Text style={[styles.infoValue, { color: theme.text }]}>{orderHistory.length} Orders</Text>
            </View>
            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.orderList}>
            {orderHistory.map(order => (
              <View key={order.id} style={[styles.orderCard, { backgroundColor: theme.card }]}>
                <View style={styles.orderHeader}>
                  <Text style={[styles.orderId, { color: theme.text }]}>Order #{order.id}</Text>
                  <View style={[styles.statusBadge, order.status === 'Delivered' ? styles.delivered : styles.processing]}>
                    <Text style={styles.statusText}>{order.status}</Text>
                  </View>
                </View>
                <Text style={[styles.orderDate, { color: theme.subtext }]}>📅 {order.date}</Text>
                <Text style={[styles.orderItems, { color: theme.subtext }]}>🛒 {order.items}</Text>
                <Text style={styles.orderTotal}>💰 Total: {order.total} EGP</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { backgroundColor: '#6c63ff', padding: 30, alignItems: 'center' },
  backButton: { alignSelf: 'flex-start', marginBottom: 10 },
  backText: { color: '#fff', fontSize: 16 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#ffffff33', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { fontSize: 40 },
  name: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
  email: { fontSize: 14, color: '#ffffffcc' },
  tabs: { flexDirection: 'row', borderBottomWidth: 1 },
  tab: { flex: 1, padding: 16, alignItems: 'center' },
  tabActive: { borderBottomWidth: 2, borderBottomColor: '#6c63ff' },
  tabText: { fontSize: 14, fontWeight: 'bold' },
  content: { flex: 1 },
  profileInfo: { padding: 16 },
  infoCard: { borderRadius: 12, padding: 16, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', elevation: 2 },
  infoLabel: { fontSize: 14 },
  infoValue: { fontSize: 14, fontWeight: 'bold' },
  logoutBtn: { backgroundColor: '#ff6584', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 8 },
  logoutText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  orderList: { padding: 16 },
  orderCard: { borderRadius: 16, padding: 16, marginBottom: 16, elevation: 3 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  orderId: { fontSize: 16, fontWeight: 'bold' },
  statusBadge: { borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4 },
  delivered: { backgroundColor: '#e8f8f4' },
  processing: { backgroundColor: '#fff0f3' },
  statusText: { fontSize: 12, fontWeight: 'bold', color: '#333' },
  orderDate: { fontSize: 13, marginBottom: 4 },
  orderItems: { fontSize: 13, marginBottom: 4 },
  orderTotal: { fontSize: 14, fontWeight: 'bold', color: '#6c63ff' },
});