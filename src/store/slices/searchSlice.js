import { createSlice } from '@reduxjs/toolkit';

const searchSlice = createSlice({
  name: 'search',
  initialState: {
    searchPhrase: '',
    isAlphabetSorting: false,
  },
  reducers: {
    setSearchPhrase: (state, action) => {
      state.searchPhrase = action.payload;
    },
    toggleSorting: (state) => {
      state.isAlphabetSorting = !state.isAlphabetSorting;
    },
    setSorting: (state, action) => {
      state.isAlphabetSorting = action.payload;
    },
  },
});

export const { setSearchPhrase, toggleSorting, setSorting } = searchSlice.actions;
export default searchSlice.reducer;
