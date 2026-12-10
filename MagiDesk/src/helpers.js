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