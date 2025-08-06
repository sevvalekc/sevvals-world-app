// SongDetailScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useSelector } from 'react-redux';

const SongDetailScreen = () => {
  const route = useRoute();
  const { songId } = route.params;

  // Redux store'dan şarkı verisini alıyoruz
  const songs = useSelector((state) => state.songs.songs || []);
  const song = songs.find((song) => song.id === songId);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Song Detail</Text>
      {song ? (
        <View style={styles.detailContainer}>
          <Text style={styles.label}>Title:</Text>
          <Text style={styles.value}>{song.title}</Text>

          <Text style={styles.label}>Artist:</Text>
          <Text style={styles.value}>{song.artist}</Text>

          <Text style={styles.label}>Duration:</Text>
          <Text style={styles.value}>{song.duration}</Text>
        </View>
      ) : (
        <Text style={styles.notFoundText}>Song not found</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#4a90e2', // Başlık rengi (mavi tonlarında)
  },
  detailContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5, // Android'de gölge etkisi
    width: '90%',
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 10,
  },
  value: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  notFoundText: {
    fontSize: 18,
    color: 'red',
    fontWeight: 'bold',
  },
});

export default SongDetailScreen;
