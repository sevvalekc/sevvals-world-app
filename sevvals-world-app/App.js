import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Provider } from 'react-redux';
import { store } from './store';
import HomeScreen from './HomeScreen'; // Ana ekran bileşeni
import SongDetailScreen from './SongDetailScreen'; // Şarkı detay ekranı
import WelcomeScreen from './WelcomeScreen';
import FavoritesScreen from './FavoritesScreen'; // Favoriler ekranı

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

// Stack Navigator (Home ekranından SongDetail ekranına geçiş için)
function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="SongDetail" component={SongDetailScreen} />
    </Stack.Navigator>
  );
}

// Drawer Navigator (Home ve Favorites arasında geçiş için)
function DrawerNavigator() {
  return (
    <Drawer.Navigator initialRouteName="Welcome"> 
      <Drawer.Screen name="Welcome" component={WelcomeScreen} />
      <Drawer.Screen name="Home" component={HomeStack} />
      <Drawer.Screen name="Favorites" component={FavoritesScreen} />
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <DrawerNavigator />
      </NavigationContainer>
    </Provider>
  );
}
