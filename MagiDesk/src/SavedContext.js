import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SavedContext = createContext();
export const useSaved = () => useContext(SavedContext);

const KEY = 'saved';

export function SavedProvider({ children }) {
  const [saved, setSaved] = useState([]);

  // Uygulama açılınca kayıtlı listeyi telefondan oku
  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((value) => {
        if (value) setSaved(JSON.parse(value));
      })
      .catch(() => {});
  }, []);

  // Listeyi hem ekrana (state) hem telefona (AsyncStorage) yaz
  const persist = (list) => {
    setSaved(list);
    AsyncStorage.setItem(KEY, JSON.stringify(list)).catch(() => {});
  };

  const isSaved = (id) => saved.some((x) => x.id === id);

  const toggle = (item) => {
    if (isSaved(item.id)) {
      persist(saved.filter((x) => x.id !== item.id));
    } else {
      persist([...saved, item]);
    }
  };

  return (
    <SavedContext.Provider value={{ saved, isSaved, toggle }}>
      {children}
    </SavedContext.Provider>
  );
}