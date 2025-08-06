import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { FontAwesome } from '@expo/vector-icons';

const FavoritesScreen = () => {
  // Redux store'dan favori şarkıları alıyoruz
  const favoriteSongs = useSelector((state) => 
    state.songs.songs.filter((song) => song.isFavorite) // Favori şarkıları filtreliyoruz
  );

  return (
    <View style={styles.container}>
      {/* Ekranın üst kısmında favoriler başlığı */}
      <Text style={styles.title}>Your Favorite Songs</Text>

      {/* Eğer favori şarkı yoksa kullanıcıya bir mesaj gösteriyoruz */}
      {favoriteSongs.length === 0 ? (
        <Text style={styles.noFavorites}>No favorite songs yet!</Text>
      ) : (
        // Favori şarkıları liste halinde gösteriyoruz
        <FlatList
          data={favoriteSongs} // Favori şarkıları listeye bağlıyoruz
          keyExtractor={(item) => item.id} // Her bir şarkıya benzersiz bir key veriyoruz
          renderItem={({ item }) => (
            // Şarkı kartını render ediyoruz
            <View style={styles.songCard}>
              {/* Şarkı başlığı */}
              <Text style={styles.songTitle}>{item.title}</Text>
              {/* Şarkı sanatçısı */}
              <Text style={styles.songArtist}>{item.artist}</Text>
              {/* Şarkı süresi */}
              <Text style={styles.songDuration}>{item.duration}</Text>
              {/* Favori yıldız butonu */}
              <TouchableOpacity style={styles.favoriteButton}>
                <FontAwesome name="star" size={20} color="gold" /> {/* Dolu yıldız */}
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1, // Ekranın tamamını kaplar
    backgroundColor: '#f3f3f3', // Arka plan rengini açık gri yapıyoruz
    padding: 20, // İçerideki elemanlarla kenar arasındaki boşluğu artırıyoruz
  },
  title: {
    fontSize: 30, // Başlık font büyüklüğü
    fontWeight: 'bold', // Kalın yazı tipi
    color: '#333', // Başlık rengi koyu gri
    marginBottom: 20, // Başlık altındaki boşluk
    textAlign: 'center', // Başlık ortalanmış
  },
  noFavorites: {
    fontSize: 18, // "No favorite songs yet!" mesajının font büyüklüğü
    color: '#888', // Mesaj rengi gri
    textAlign: 'center', // Mesajı ortalıyoruz
    marginTop: 50, // Mesajın üstünden biraz boşluk bırakıyoruz
  },
  songCard: {
    backgroundColor: 'white', // Kartın arka planı beyaz
    padding: 15, // Kartın içindeki boşluk
    borderRadius: 8, // Kartın köşelerini yuvarlatıyoruz
    marginBottom: 15, // Kartlar arasındaki boşluk
    shadowColor: '#000', // Kartlara gölge efekti
    shadowOffset: { width: 0, height: 2 }, // Gölgenin pozisyonu
    shadowOpacity: 0.1, // Gölgenin şeffaflık oranı
    shadowRadius: 3, // Gölgenin yayılma çapı
  },
  songTitle: {
    fontSize: 18, // Şarkı başlığının font büyüklüğü
    fontWeight: 'bold', // Başlık kalın yazı
    color: '#333', // Başlık rengi koyu gri
  },
  songArtist: {
    fontSize: 16, // Sanatçı isminin font büyüklüğü
    color: '#555', // Sanatçı ismi rengi açık gri
  },
  songDuration: {
    fontSize: 14, // Süreyi küçük yapıyoruz
    color: '#777', // Süre rengi daha açık gri
  },
  favoriteButton: {
    position: 'absolute', // Yıldız simgesini kartın sağ üst köşesine yerleştiriyoruz
    top: 10, // Üstten 10 birim boşluk
    right: 10, // Sağdan 10 birim boşluk
  },
});

export default FavoritesScreen;
