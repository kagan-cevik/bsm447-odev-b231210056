import { useEffect, useState } from 'react';
import {View, Text, FlatList, ActivityIndicator, TouchableOpacity, 
  Button, TextInput, Image, StyleSheet,} 
from 'react-native';
import { colorFor, initials } from '../helpers';

const URL = 'https://hp-api.onrender.com/api/characters/staff';

export default function ListeScreen({ navigation }) {
  const [data, setData] = useState([]); // API'den gelen tüm personel
  const [loading, setLoading] = useState(true); // veri geliyor mu?
  const [error, setError] = useState(null); // hata mesajı
  const [query, setQuery] = useState(''); // arama kutusundaki yazı


  //API'den veri çeken yer
  const load = async () => {
    //Tekrar Deneye basınca ekranı sıfırlayıp yeniden denemek için 'True' ve 'Null' değerleri ile başlatılıyor.
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(URL); //await cevap gelene kadar, bekler fetch API'ye istek atar.
      if (!res.ok) throw new Error('HTTP ' + res.status); //res.ok sunucudan dönen cevap (404, 500 gibi bir şeyse hata atar)
      setData(await res.json()); //gelen metni JavaScript dizisine çevirir, setData ile hafızaya yazılır.
    } 
    //internet bağlantısında bir problem varsa veya hata oluştuysa error mesajı ayarlar
    catch (e) {
      setError('Veri alinamadi. Baglantinizi kontrol edin.');
    } 
    //bir sonuç dönünce loading kapatılır.
    finally {
      setLoading(false);
    }
  };
  
  //sadece bir kez çalışacak '[]' burası boş olmazsa sürekli istek atar
  useEffect(() => { load(); }, []); 

  //koşulu sağlayanları yeni bir listeye alır
  const filtered = data.filter((x) =>
    //asıl liste aranan yazıyı iceriyor mu? -includes-
    //iki tarafta da toLowerCase isimleri küçük harfe ceviriyor yani buyuk de yazsa kucuk de yazsa sonuc aynı olacak
    x.name.toLowerCase().includes(query.toLowerCase())
  );

  //yükleniyorsa dönen gösterge gösterip orada biter. Hata varsa mesaj ve düğme gösterip biter. 
  //İkisi de değilse asıl liste çizilir.
  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  if (error) return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text>{error}</Text>
      <Button title="Tekrar dene" onPress={load} />
    </View>
  );

  return (
    //kutuya her yazım oldugunda query guncelleni filtered yeniden hesaplanır liste anında değişir
    <View style={{ flex: 1 }}>
      <TextInput
        style={styles.search}
        placeholder="Ara..."
        value={query}
        onChangeText={setQuery}
      />
      <FlatList
        data={filtered} //gösterilecek liste
        keyExtractor={(item) => item.id} //her satıra benzersiz anahtar verir (id) React hangi satırın değiştiğini bununla anlar
        //her kayıt için nasıl bir satır çizileceğini söyler
        renderItem={({ item }) => (
          //dokunulabilir alan
          <TouchableOpacity 
            //iki stili birleştirir (sabit kart stili ve 'house' bilgisine göre değişen kart rengi)
            style={[styles.card, { backgroundColor: colorFor(item.house) }]}
            //detay ekranını açar ve seçilen kaydı parametre olarak gönderir detay ekranı bunu route.params.item ile alır
            onPress={() => navigation.navigate('Detay', { item })}
          > 
            {// görsel adresi varsa fotoğraf yoksa baş harflerini yaz
            item.image ? (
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
    </View>
  );
}

const styles = StyleSheet.create({
  search: {
    margin: 12, padding: 10, borderWidth: 1,
    borderColor: '#ccc', borderRadius: 8, backgroundColor: '#fff',
  },
  card: {
    flexDirection: 'row', alignItems: 'center',
    marginHorizontal: 12, marginBottom: 8, padding: 10, borderRadius: 10,
  },
  avatar: { width: 55.2, height: 75.86, borderRadius: 31, marginRight: 12 },
  initialsBox: { backgroundColor: '#888', justifyContent: 'center', alignItems: 'center' },
  initialsText: { color: '#fff', fontWeight: 'bold' },
  name: { fontSize: 16, flexShrink: 1 },
});