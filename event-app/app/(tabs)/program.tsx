import { FlatList, SectionList, StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import { useAppData } from '@/context/AppDataContext';

function groupSessionsByDay(sessions: { id: string; startTime: string }[]) {
  const map = new Map<string, string[]>();
  for (const s of sessions) {
    const d = new Date(s.startTime);
    const key = d.toDateString();
    if (!map.has(key)) map.set(key, []);
  }
  return Array.from(map.keys());
}

export default function ProgramScreen() {
  const { sessions } = useAppData();
  const sections = sessions
    .slice()
    .sort((a, b) => a.startTime.localeCompare(b.startTime))
    .reduce<Record<string, typeof sessions>>((acc, s) => {
      const key = new Date(s.startTime).toDateString();
      if (!acc[key]) acc[key] = [] as any;
      (acc[key] as any).push(s);
      return acc;
    }, {});

  const data = Object.entries(sections).map(([title, data]) => ({ title, data }));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Деловая программа</Text>
      <SectionList
        sections={data as any}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.sectionTitle}>{title}</Text>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardMeta}>
              {new Date(item.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              {`  ·  ${item.room}`}
            </Text>
            <Text style={styles.cardSpeakers}>{item.speakers.join(', ')}</Text>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginTop: 12, marginBottom: 8 },
  card: { backgroundColor: '#1d1d1d14', padding: 12, borderRadius: 8 },
  cardTitle: { fontSize: 16, fontWeight: '600', marginBottom: 6 },
  cardMeta: { fontSize: 12, opacity: 0.8, marginBottom: 6 },
  cardSpeakers: { fontSize: 12, opacity: 0.9 },
  separator: { height: 12 },
});
