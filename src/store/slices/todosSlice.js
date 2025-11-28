import { createSlice } from '@reduxjs/toolkit';
import { fetchTodos, createTodo, updateTodo, deleteTodo } from '../../api/todosApi';

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    setTodos: (state, action) => {
      state.items = action.payload;
    },
    addTodo: (state, action) => {
      state.items.unshift(action.payload);
    },
    updateTodoInState: (state, action) => {
      const index = state.items.findIndex(todo => todo.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload };
      }
    },
    removeTodo: (state, action) => {
      state.items = state.items.filter(todo => todo.id !== action.payload);
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

// Thunk actions
export const loadTodos = () => async (dispatch, getState) => {
  const { search } = getState();
  try {
    dispatch(setLoading(true));
    const todos = await fetchTodos(search.searchPhrase, search.isAlphabetSorting);
    dispatch(setTodos(todos));
  } catch (error) {
    dispatch(setError(error.message));
  } finally {
    dispatch(setLoading(false));
  }
};

export const addNewTodo = (title) => async (dispatch) => {
  try {
    const newTodo = await createTodo({ title, completed: false });
    dispatch(addTodo(newTodo));
  } catch (error) {
    dispatch(setError(error.message));
  }
};

export const toggleTodo = (id, completed) => async (dispatch) => {
  try {
    await updateTodo({ id, completed });
    dispatch(updateTodoInState({ id, completed }));
  } catch (error) {
    dispatch(setError(error.message));
  }
};

export const editTodo = (id, title) => async (dispatch) => {
  try {
    await updateTodo({ id, title });
    dispatch(updateTodoInState({ id, title }));
  } catch (error) {
    dispatch(setError(error.message));
  }
};

export const removeTodo = (id) => async (dispatch) => {
  try {
    await deleteTodo(id);
    dispatch(removeTodo(id));
  } catch (error) {
    dispatch(setError(error.message));
  }
};

export const {
  setTodos,
  addTodo,
  updateTodoInState,
  removeTodo: removeTodoAction,
  setLoading,
  setError
} = todosSlice.actions;

export default todosSlice.reducer;
