import { useState } from 'react';

function useStorage<T>(key: string, initValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) {
        return JSON.parse(saved);
      } else {
        return initValue;
      }
    } catch (err) {
      return initValue;
    }
  });

  function saveToStorage(value: T) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.log(err);
    }
    setStoredValue(value);
  }

  return { storedValue, saveToStorage };
}

export { useStorage };
