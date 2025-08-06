// songSlice.js
import { createSlice } from '@reduxjs/toolkit';

// Başlangıçtaki şarkı listesi
const initialState = {
  songs: [
    { id: '1', title: 'Song 1', artist: 'Artist 1', duration: '3:15' },
    { id: '2', title: 'Song 2', artist: 'Artist 2', duration: '2:45' },
    { id: '3', title: 'Song 3', artist: 'Artist 3', duration: '4:00' },
  ],
};

// Redux slice'ı oluşturuyoruz
const songSlice = createSlice({
  name: 'songs',
  initialState,
  reducers: {
    addSong: (state, action) => {
      state.songs.push(action.payload); // Yeni şarkı ekleme
    },
    toggleFavorite: (state, action) => {
      const song = state.songs.find(song => song.id === action.payload);
      if (song) {
        song.isFavorite = !song.isFavorite; // Favori durumunu değiştir
      }
    },

    removeSong: (state, action) => {
      state.songs = state.songs.filter((song) => song.id !== action.payload); // Şarkıyı silme
    },
  },
});

export const { addSong, removeSong, toggleFavorite } = songSlice.actions;
export default songSlice.reducer;
