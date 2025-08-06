// WelcomeScreen.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FontAwesome } from '@expo/vector-icons'; // Kalp simgesi için expo-vector-icons

const WelcomeScreen = () => {
  const navigation = useNavigation();

  return (
    <ImageBackground 
      source={{
        uri:'https://media.istockphoto.com/id/822779104/tr/foto%C4%9Fraf/sahne-mor-dumanl%C4%B1.jpg?s=2048x2048&w=is&k=20&c=qPT3nufGW8MWap0j9xsQsJsNeB2qdbgLWKvD1U-o0Vk=',
       } } // Resminizin yolu
      style={styles.background}
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Şevval's Music List</Text>
        
        {/* Kalp şeklinde buton */}
        <TouchableOpacity 
          style={styles.heartButton} 
          onPress={() => navigation.navigate('Home')}
        >
          <FontAwesome name="heart" size={50} color= '#4682B4' />
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover', // Arka planın boyutlandırılması
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 192, 203, 0.6)', // Şeffaf pembe katman
  },
  title: {
    fontSize: 35,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#6A5ACD', // Yazı rengini buradan değiştiriyoruz (örneğin mavi)
    textShadowColor: 'rgba(0, 0, 0, 0.5)', // Gölge efekti
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    justifyContent: 'center',
  },
  heartButton: {
    padding: 20,
    borderRadius: 50,
    backgroundColor: '#FFC1E3', // Kalp butonu için arka plan rengi
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
});

export default WelcomeScreen;
