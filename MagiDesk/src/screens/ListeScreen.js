import { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, Button } from 'react-native';

const URL = 'https://hp-api.onrender.com/api/characters/staff';

export default function ListeScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true); setError(null);
    try {
      const res = await fetch(URL);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      setData(await res.json());
    } catch (e) {
      setError('Veri alinamadi. Baglantinizi kontrol edin.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  if (error) return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text>{error}</Text>
      <Button title="Tekrar dene" onPress={load} />
    </View>
  );

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity onPress={() => navigation.navigate('Detay', { item })}>
          <Text style={{ padding: 16 }}>{item.name}</Text>
        </TouchableOpacity>
      )}
    />
  );
}