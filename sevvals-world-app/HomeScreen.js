import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { addSong, removeSong, toggleFavorite } from './SongSlice'; // Şarkı ekleme, silme ve favorilere ekleme aksiyonları
import { useNavigation } from '@react-navigation/native';
import { FontAwesome } from '@expo/vector-icons';

const HomeScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const [newSongTitle, setNewSongTitle] = useState(''); // Yeni şarkı başlığı
  const [newSongArtist, setNewSongArtist] = useState(''); // Yeni şarkı sanatçısı

  // Redux store'dan şarkı verisini alıyoruz
  const songs = useSelector((state) => state.songs.songs || []);

  // Şarkı ekleme fonksiyonu
  const handleAddSong = () => {
    if (newSongTitle && newSongArtist) {
      const newSong = {
        id: String(songs.length + 1), // ID'yi şarkı sayısına göre ayarlıyoruz
        title: newSongTitle,
        artist: newSongArtist,
        duration: '3:30', 
      };
      dispatch(addSong(newSong)); // Yeni şarkıyı Redux store'a ekliyoruz
      setNewSongTitle('');
      setNewSongArtist('');
    }
  };

  // Şarkıyı silme fonksiyonu
  const handleRemoveSong = (songId) => {
    dispatch(removeSong(songId)); // Şarkıyı Redux store'dan siliyoruz
  };
  const handleToggleFavorite = (songId) => {
    dispatch(toggleFavorite(songId));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Song List:</Text>
      
      {/* Şarkı Ekleme */}
      <TextInput
        style={styles.input}
        placeholder="Song Title"
        value={newSongTitle}
        onChangeText={setNewSongTitle}
      />
      <TextInput
        style={styles.input}
        placeholder="Song Artist"
        value={newSongArtist}
        onChangeText={setNewSongArtist}
      />
      
      {/* Özel Buton Tasarımı */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={handleAddSong} // Şarkı ekleme işlemi
      >
        <Text style={styles.addButtonText}>Add Song</Text>
      </TouchableOpacity>

      {/* Şarkı Listesi */}
      <FlatList
        data={songs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.songItem}>
            <Text style={styles.songText}>{item.title} by {item.artist}</Text>
            <View style={styles.buttonContainer}>
              {/* View Details Butonu */}
              <TouchableOpacity
                style={styles.viewDetailsButton}
                onPress={() => navigation.navigate('SongDetail', { songId: item.id })}
              >
                <Text style={styles.viewDetailsButtonText}>View Details</Text>
              </TouchableOpacity>
                            
              {/* Delete Song Butonu */}
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleRemoveSong(item.id)} // Şarkıyı silme işlemi
              >
                <Text style={styles.deleteButtonText}>Delete Song</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.favoriteButton}
                onPress={() => handleToggleFavorite(item.id)}
              >
                <FontAwesome 
                  name={item.isFavorite ? "star" : "star-o"} // Eğer favori ise yıldız, değilse boş yıldız göster
                  size={20} 
                  color="gold" 
                />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  headerText: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
    color: 'pink',
    textAlign: 'center',
  },
  input: {
    height: 40,
    borderColor: 'purple',
    borderWidth: 2,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  songItem: {
    marginBottom: 15,
    backgroundColor: 'pink',
    padding: 15,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  songText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'purple', 
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  addButton: {
    backgroundColor: 'pink', 
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 5,
    marginVertical: 10,
    alignItems: 'center',
  },
   addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  viewDetailsButton: {
    backgroundColor: '#666666', 
    paddingVertical: 5,
    paddingHorizontal: 9,
    borderRadius: 4,
    marginRight: 5,
  },
  viewDetailsButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#666666', 
    paddingVertical: 5,
    paddingHorizontal: 9,
    borderRadius: 5,
  },
  deleteButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
favoriteButton: {
    backgroundColor: 'transparent',
    padding: 8,
    borderRadius: 5,
    marginTop: 5,
  },
});

export default HomeScreen;