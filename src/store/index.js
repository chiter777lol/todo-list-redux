import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './slices/todosSlice';
import uiReducer from './slices/uiSlice';
import searchReducer from './slices/searchSlice';

export const store = configureStore({
  reducer: {
    todos: todosReducer,
    ui: uiReducer,
    search: searchReducer,
  },
  devTools: process.env.NODE_ENV !== 'production',
});

export default store;
