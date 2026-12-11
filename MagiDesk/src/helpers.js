// Binaya göre kart rengi
export const houseColors = {
  Gryffindor: '#a21b06de',
  Slytherin: '#3c620b',
  Ravenclaw: '#2c4d81',
  Hufflepuff: '#eddf44',
};

// Bina boşsa ya da listede yoksa gri döner
export const colorFor = (house) => houseColors[house] || '#eeeeee';

// varsayılan değer, "name" gelmezse kod çökmez.
export const initials = (name = '') =>
  name
    .split(' ') //adı kelimelere böler.
    .filter(Boolean) //fazladan boşluktan oluşan boş parçaları atar.
    .slice(0, 2) //en fazla ilk iki kelimeyi alır.
    .map((w) => w[0].toUpperCase()) //her kelimenin ilk harfini büyütür
    .join(''); //harfleri birleştirir.


//asa tahtasının turu sozluk
const woodTr = {
  fir: 'koknar', oak: 'mese', cypress: 'selvi', cedar: 'sedir',
  birch: 'hus', alder: 'kızılagac', cherry: 'kiraz', hazel: 'findik',
};
//asa cekirdeğinin turu sözlük
const coreTr = {
  'dragon heartstring': 'ejderha kalp teli',
  'unicorn tail hair': 'tek boynuzlu at kuyruğu kılı',
  'unicorn hair': 'tek boynuzlu at saçı',
};

// {wood, core, length} "Söğüt, tek boynuzlu at kılı, 10,75 inç"
export function formatWand(wand) {
  //asa yoksa bos döner
  if (!wand) return '';

  //wand.wood &&: ağaç bilgisi boşsa işlem yapma,
  //woodTr[wand.wood.toLowerCase()]: küçük harfe çevirip sözlükteki karşılığını getir
  //|| wand.wood: sözlükte yoksa normal kalsın
  const wood = wand.wood && (woodTr[wand.wood.toLowerCase()] || wand.wood);
  const core = wand.core && (coreTr[wand.core.toLowerCase()] || wand.core);
  //asa uzunluğunu stringe cevirip sonuna inç ekler yoksa bos kalır
  const len = wand.length ? String(wand.length) + ' inç' : '';
  //üç parçayı diziye koyar boş olanları atar (filter(Boolean)) kalanları ',' ile birleştirir.
  return [wood, core, len].filter(Boolean).join(', ');
}