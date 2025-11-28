import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    editingTodoId: null,
    newTodoId: 'new-todo',
  },
  reducers: {
    startEditing: (state, action) => {
      state.editingTodoId = action.payload;
    },
    stopEditing: (state) => {
      state.editingTodoId = null;
    },
    setNewTodoId: (state, action) => {
      state.newTodoId = action.payload;
    },
  },
});

export const { startEditing, stopEditing, setNewTodoId } = uiSlice.actions;
export default uiSlice.reducer;
