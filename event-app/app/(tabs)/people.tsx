import { FlatList, Pressable, StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import { useAppData } from '@/context/AppDataContext';

export default function PeopleScreen() {
  const { participants, currentUserId, requestMeeting, meetings } = useAppData();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Участники</Text>
      <FlatList
        data={participants}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isMe = item.id === currentUserId;
          const pending = meetings.find(
            (m) => m.fromUserId === currentUserId && m.toUserId === item.id && m.status === 'pending'
          );
          return (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardMeta}>{item.role} · {item.company}</Text>
              <Text style={styles.cardTags}>{item.interests.join(', ')}</Text>
              <View style={{ height: 8 }} />
              <Pressable
                disabled={isMe || !!pending}
                onPress={() => requestMeeting(item.id)}
                style={[styles.button, (isMe || !!pending) && styles.buttonDisabled]}
              >
                <Text style={styles.buttonText}>{isMe ? 'Это вы' : pending ? 'Запрос отправлен' : 'Назначить встречу'}</Text>
              </Pressable>
            </View>
          );
        }}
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
  cardTitle: { fontSize: 16, fontWeight: '600' },
  cardMeta: { fontSize: 12, opacity: 0.8, marginTop: 4 },
  cardTags: { fontSize: 12, opacity: 0.9, marginTop: 6 },
  separator: { height: 12 },
  button: { backgroundColor: '#2563eb', paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  buttonDisabled: { backgroundColor: '#94a3b8' },
  buttonText: { color: 'white', fontWeight: '600' },
});
