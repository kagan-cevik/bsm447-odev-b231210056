import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useSaved } from '../SavedContext';
import { colorFor, initials } from '../helpers';

export default function KaydedilenlerScreen({ navigation }) {
  const { saved } = useSaved();

  if (saved.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Henüz kayıt yok</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={saved}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={[styles.card, { backgroundColor: colorFor(item.house) }]}
          onPress={() => navigation.navigate('Detay', { item })}
        >
          {item.image ? (
            <Image source={{ uri: item.image }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.initialsBox]}>
              <Text style={styles.initialsText}>{initials(item.name)}</Text>
            </View>
          )}
          <Text style={styles.name}>{item.name}</Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, color: '#666' },
  card: {
    flexDirection: 'row', alignItems: 'center',
    marginHorizontal: 12, marginTop: 8, padding: 10, borderRadius: 10,
  },
  avatar: { width: 55.2, height: 75.86, borderRadius: 31, marginRight: 12 },
  initialsBox: { backgroundColor: '#888', justifyContent: 'center', alignItems: 'center' },
  initialsText: { color: '#fff', fontWeight: 'bold' },
  name: { fontSize: 16, flexShrink: 1 },
});