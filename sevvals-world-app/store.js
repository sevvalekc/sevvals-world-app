// store.js
import { configureStore } from '@reduxjs/toolkit';
import songReducer from './SongSlice'; // songSlice reducer'ını import ediyoruz

export const store = configureStore({
  reducer: {
    songs: songReducer, // songs reducer'ı ekliyoruz
  },
});
