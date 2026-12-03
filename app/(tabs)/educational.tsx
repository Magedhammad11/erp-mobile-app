import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { API } from './index';
import { useTheme } from './theme';

const departments = ['All', 'Software Engineering', 'Computer Engineering', 'Electrical Engineering', 'Civil Engineering', 'Mechanical Engineering'];

export default function EducationalScreen() {
  const router = useRouter();
  const theme = useTheme();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch(`${API}/educational.php`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setProjects(data.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = projects.filter((p: any) => {
    const matchDept = selected === 'All' || p.department === selected;
    const matchSearch = p.title?.toLowerCase().includes(search.toLowerCase()) ||
      p.student_names?.toLowerCase().includes(search.toLowerCase()) ||
      p.supervisor?.toLowerCase().includes(search.toLowerCase());
    return matchDept && matchSearch;
  });

  const openFile = async (url: string) => {
    await WebBrowser.openBrowserAsync(url);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>🎓 Educational</Text>
        <Text style={styles.headerSubtitle}>Graduation Projects</Text>
      </View>

      <View style={[styles.searchContainer, { backgroundColor: theme.card }]}>
        <TextInput
          style={[styles.searchInput, { backgroundColor: theme.bg, color: theme.text, borderColor: theme.border }]}
          placeholder="🔍 Search projects..."
          placeholderTextColor={theme.subtext}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={[styles.filterRow, { backgroundColor: theme.card }]}>
        {departments.map(dept => (
          <TouchableOpacity
            key={dept}
            style={[styles.filterBtn, { backgroundColor: selected === dept ? '#6c63ff' : theme.bg }]}
            onPress={() => setSelected(dept)}>
            <Text style={[styles.filterText, { color: selected === dept ? '#fff' : '#6c63ff' }]}>
              {dept}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.list}>
        {loading ? (
          <ActivityIndicator size="large" color="#6c63ff" style={{ marginTop: 40 }} />
        ) : filtered.length === 0 ? (
          <Text style={[styles.empty, { color: theme.subtext }]}>No projects found</Text>
        ) : (
          filtered.map((project: any) => (
            <View key={project.id} style={[styles.card, { backgroundColor: theme.card }]}>
              <View style={[styles.cardIcon, { backgroundColor: theme.bg }]}>
                <Text style={styles.iconText}>🎓</Text>
              </View>
              <View style={styles.cardContent}>
                <Text style={[styles.cardTitle, { color: theme.text }]}>{project.title}</Text>
                <Text style={styles.cardDept}>{project.department}</Text>
                {project.student_names ? <Text style={[styles.cardInfo, { color: theme.subtext }]}>👨‍🎓 {project.student_names}</Text> : null}
                {project.supervisor ? <Text style={[styles.cardInfo, { color: theme.subtext }]}>👨‍🏫 {project.supervisor}</Text> : null}
                {project.file ? (
                  <TouchableOpacity style={styles.fileBtn} onPress={() => openFile(project.file)}>
                    <Text style={styles.fileBtnText}>📄 View File</Text>
                  </TouchableOpacity>
                ) : null}
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { backgroundColor: '#6c63ff', padding: 30, alignItems: 'center' },
  backButton: { alignSelf: 'flex-start', marginBottom: 10 },
  backText: { color: '#fff', fontSize: 16 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  headerSubtitle: { fontSize: 14, color: '#ffffffcc' },
  searchContainer: { padding: 16 },
  searchInput: { borderRadius: 12, padding: 12, fontSize: 14, borderWidth: 1 },
  filterRow: { paddingHorizontal: 16, paddingVertical: 12 },
  filterBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 8 },
  filterText: { fontSize: 13, fontWeight: '500' },
  list: { padding: 16 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16 },
  card: { borderRadius: 16, padding: 16, marginBottom: 16, flexDirection: 'row', gap: 12, elevation: 3 },
  cardIcon: { width: 56, height: 56, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  iconText: { fontSize: 28 },
  cardContent: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  cardDept: { fontSize: 13, color: '#6c63ff', marginBottom: 6 },
  cardInfo: { fontSize: 12, marginBottom: 2 },
  fileBtn: { backgroundColor: '#6c63ff', borderRadius: 8, padding: 8, marginTop: 8, alignItems: 'center' },
  fileBtnText: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
});