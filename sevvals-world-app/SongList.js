// SongList.js
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { View, Text, Button, TextInput, FlatList, StyleSheet } from 'react-native';
import { addSong } from './SongSlice'; // addSong action'ını içeri aktarıyoruz

const SongList = () => {
  const [songName, setSongName] = useState('');
  const dispatch = useDispatch(); // Redux dispatch fonksiyonunu kullanıyoruz
  const songs = useSelector((state) => state.songs.songs); // Redux store'dan şarkı listesine erişiyoruz

  const handleAddSong = () => {
    if (songName.trim()) {
      dispatch(addSong({ name: songName })); // Yeni şarkıyı Redux store'a ekliyoruz
      setSongName(''); // Şarkı ekledikten sonra inputu sıfırlıyoruz
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Müzik Listesi</Text>

      {/* Şarkı adı girişi */}
      <TextInput
        style={styles.input}
        placeholder="Şarkı adı girin"
        value={songName}
        onChangeText={setSongName} // Inputtaki değişiklikleri state'e yansıtıyoruz
      />

      {/* Şarkı ekleme butonu */}
      <Button title="Şarkı Ekle" onPress={handleAddSong} color="#1DB954" />

      {/* Şarkıların Listesi */}
      <FlatList
        data={songs}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={styles.song}>{item.name}</Text>} // Şarkı isimlerini listeliyoruz
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212',
    padding: 20,
  },
  header: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 8,
    marginBottom: 20,
    width: '100%',
    color: '#fff',
  },
  song: {
    color: '#fff',
    fontSize: 18,
    padding: 5,
  },
});

export default SongList;
