import { useRouter } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from './theme';

export default function HomeScreen() {
  const router = useRouter();
  const theme = useTheme();

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: () => router.replace('/login') },
    ]);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Enterprise System</Text>
        <Text style={styles.heroSubtitle}>Welcome back!</Text>
        <View style={styles.heroButtons}>
          <TouchableOpacity style={styles.profileBtn} onPress={() => router.push('/(tabs)/profile')}>
            <Text style={styles.profileBtnText}>👤 Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.darkModeRow}>
          <Text style={styles.darkModeText}>🌙 Dark Mode</Text>
          <Switch
            value={theme.dark}
            onValueChange={theme.toggle}
            trackColor={{ false: '#ffffff55', true: '#ffffff99' }}
            thumbColor="#fff"
          />
        </View>
      </View>

      <View style={styles.grid}>
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#6c63ff' }]}
          onPress={() => router.push('/(tabs)/educational')}>
          <Text style={styles.cardIcon}>🎓</Text>
          <Text style={styles.cardTitle}>Educational</Text>
          <Text style={styles.cardDesc}>Browse graduation projects</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#ff6584' }]}
          onPress={() => router.push('/(tabs)/food')}>
          <Text style={styles.cardIcon}>🍕</Text>
          <Text style={styles.cardTitle}>Food</Text>
          <Text style={styles.cardDesc}>Order your food</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#43b89c' }]}
          onPress={() => router.push('/(tabs)/industrial')}>
          <Text style={styles.cardIcon}>🏭</Text>
          <Text style={styles.cardTitle}>Industrial</Text>
          <Text style={styles.cardDesc}>Shop industrial products</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: { backgroundColor: '#6c63ff', padding: 40, alignItems: 'center' },
  heroTitle: { fontSize: 26, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  heroSubtitle: { fontSize: 16, color: '#ffffffcc', marginBottom: 16 },
  heroButtons: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  profileBtn: { backgroundColor: '#ffffff33', borderRadius: 20, paddingHorizontal: 20, paddingVertical: 8 },
  profileBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  logoutBtn: { backgroundColor: '#ffffff33', borderRadius: 20, paddingHorizontal: 20, paddingVertical: 8 },
  logoutText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  darkModeRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  darkModeText: { color: '#fff', fontSize: 14 },
  grid: { padding: 20 },
  card: { borderRadius: 16, padding: 24, alignItems: 'center', marginBottom: 16 },
  cardIcon: { fontSize: 40, marginBottom: 12 },
  cardTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  cardDesc: { fontSize: 14, color: '#ffffffcc' },
});