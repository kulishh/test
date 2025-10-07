import { FlatList, StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import { useAppData } from '@/context/AppDataContext';

export default function NewsScreen() {
  const { news } = useAppData();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Лента новостей</Text>
      <FlatList
        data={[...news].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSummary}>{item.summary}</Text>
            <Text style={styles.cardDate}>{new Date(item.publishedAt).toLocaleString()}</Text>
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
  card: { backgroundColor: '#1d1d1d14', padding: 12, borderRadius: 8 },
  cardTitle: { fontSize: 16, fontWeight: '600', marginBottom: 6 },
  cardSummary: { fontSize: 14, marginBottom: 6 },
  cardDate: { fontSize: 12, opacity: 0.7 },
  separator: { height: 12 },
});
