import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MoodContext = createContext();

export function MoodProvider({ children }) {
  const [moodEntries, setMoodEntries] = useState([]);

  useEffect(() => {
    const loadMoods = async () => {
      const stored = await AsyncStorage.getItem('moodEntries');
      if (stored) setMoodEntries(JSON.parse(stored));
    };
    loadMoods();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('moodEntries', JSON.stringify(moodEntries));
  }, [moodEntries]);

  const addMood = (mood, note) => {
    const today = new Date().toISOString().split('T')[0];
    if (!moodEntries.find(entry => entry.date === today)) {
      setMoodEntries([{ date: today, mood, note }, ...moodEntries]);
    }
  };

  return (
    <MoodContext.Provider value={{ moodEntries, addMood }}>
      {children}
    </MoodContext.Provider>
  );
}

export const useMood = () => useContext(MoodContext);
