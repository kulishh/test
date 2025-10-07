import { FlatList, Pressable, StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import { useAppData } from '@/context/AppDataContext';

export default function MeetingsScreen() {
  const { meetings, currentUserId, acceptMeeting, declineMeeting, participants } = useAppData();
  const pendingToMe = meetings.filter((m) => m.toUserId === currentUserId && m.status === 'pending');
  const myOutgoing = meetings.filter((m) => m.fromUserId === currentUserId);

  function nameOf(userId: string) {
    return participants.find((p) => p.id === userId)?.name ?? userId;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Входящие запросы</Text>
      <FlatList
        data={pendingToMe}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>От: {nameOf(item.fromUserId)}</Text>
            <View style={styles.row}>
              <Pressable onPress={() => acceptMeeting(item.id)} style={[styles.button, styles.accept]}>
                <Text style={styles.buttonText}>Принять</Text>
              </Pressable>
              <View style={{ width: 8 }} />
              <Pressable onPress={() => declineMeeting(item.id)} style={[styles.button, styles.decline]}>
                <Text style={styles.buttonText}>Отклонить</Text>
              </Pressable>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<Text style={{ opacity: 0.7 }}>Нет входящих запросов</Text>}
        contentContainerStyle={{ paddingBottom: 24 }}
      />

      <View style={{ height: 24 }} />
      <Text style={styles.title}>Мои запросы</Text>
      <FlatList
        data={myOutgoing}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Кому: {nameOf(item.toUserId)}</Text>
            <Text style={styles.cardMeta}>Статус: {item.status === 'pending' ? 'ожидание' : item.status === 'accepted' ? 'принято' : 'отклонено'}</Text>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<Text style={{ opacity: 0.7 }}>Вы ещё не отправляли запросы</Text>}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  row: { flexDirection: 'row' },
  card: { backgroundColor: '#1d1d1d14', padding: 12, borderRadius: 8 },
  cardTitle: { fontSize: 16, fontWeight: '600' },
  cardMeta: { fontSize: 12, opacity: 0.8, marginTop: 4 },
  separator: { height: 12 },
  button: { flex: 1, paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  accept: { backgroundColor: '#16a34a' },
  decline: { backgroundColor: '#ef4444' },
  buttonText: { color: 'white', fontWeight: '600' },
});
