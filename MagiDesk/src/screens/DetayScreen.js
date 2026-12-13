import { View, Text, Image, ScrollView, Button, Share, StyleSheet } from 'react-native';
import { colorFor, initials, formatWand } from '../helpers';
import { useSaved } from '../SavedContext';

export default function DetayScreen({ route }) {
  //liste ekranında navigation.navigate('Detay', { item }) demiştik gönderilen kayıt burada route.params.item olarak gelir
  const { item } = route.params;

  //ortak kutudan kayıt kontrolü ve ekle/çıkar fonksiyonlarını alıyoruz
  const { isSaved, toggle } = useSaved();

  //gösterilecek bilgileri [etiket, değer] çiftleri olarak bir diziye koyuyoruz
  const rows = [
    ['Oyuncu', item.actor],
    ['Tür', item.species],
    ['Doğum tarihi', item.dateOfBirth],
    ['Patronus', item.patronus],
    ['Asa', formatWand(item.wand)],
  ].filter(([, value]) => value);

  //paylaşılacak kısa özeti hazırlar, boş alanlar özete girmez
  const paylas = async () => {
    const ozet = [
      `${item.name} - Hogwarts personeli`,
      item.actor && `Oyuncu: ${item.actor}`,
      item.house && `Bina: ${item.house}`,
      item.patronus && `Patronus: ${item.patronus}`,
      formatWand(item.wand) && `Asa: ${formatWand(item.wand)}`,
    ]
      .filter(Boolean) //boş olanları atar
      .join('\n'); //satırları alt alta birleştirir

    try {
      //telefonun kendi paylaşım menüsünü açar
      await Share.share({ message: ozet });
    } catch (e) {
      //paylaşım açılamazsa uygulama çökmesin
    }
  };

  return (
    <ScrollView
      //sayfanın arka planı listedeki gibi binaya göre renkleniyor
      style={{ backgroundColor: colorFor(item.house) }}
      contentContainerStyle={styles.container}
    >
      {item.image ? (
        //fotoğraf varsa fotoğraf, yoksa baş harf dairesi
        <Image source={{ uri: item.image }} style={styles.photo} />
      ) : (
        <View style={[styles.photo, styles.initialsBox]}>
          <Text style={styles.initialsText}>{initials(item.name)}</Text>
        </View>
      )}

      <Text style={styles.name}>{item.name}</Text>

      <View style={styles.card}>
        {rows.map(([label, value]) => (
          <View key={label} style={styles.row}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{value}</Text>
          </View>
        ))}
      </View>

      <View style={styles.buttonBox}>
        <Button
          //kayıtlıysa yazı "Kaydedilenlerden çıkar", değilse "Kaydet"
          title={isSaved(item.id) ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
          color="#000000"
          onPress={() => toggle(item)}
        />
      </View>

      <View style={styles.buttonBox}>
        <Button title="Paylaş" color="#25104a" onPress={paylas} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: 'center' },
  photo: { width: 140, height: 190, borderRadius: 60, marginBottom: 12 },
  initialsBox: { backgroundColor: '#888', justifyContent: 'center', alignItems: 'center' },
  initialsText: { color: '#ffffff', fontSize: 48, fontWeight: 'bold' },
  name: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  //'stretch' ögeyi kendi maks genisliğine atar
  card: { alignSelf: 'stretch', backgroundColor: '#cdcdcd', borderRadius: 12, padding: 12 },
  row: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: '#100202',
  },
  label: { fontWeight: '600', marginRight: 12 },
  value: { flexShrink: 1, textAlign: 'right' },
  buttonBox: { alignSelf: 'stretch', marginTop: 16 },
});