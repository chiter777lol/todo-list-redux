import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ControlPanel } from './components/ControlPanel/ControlPanel';
import { Todo } from './components/Todo/Todo';
import { loadTodos } from './store/slices/todosSlice';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const { items: todos, loading, error } = useSelector(state => state.todos);
  const { searchPhrase, isAlphabetSorting } = useSelector(state => state.search);

  useEffect(() => {
    dispatch(loadTodos());
  }, [dispatch, searchPhrase, isAlphabetSorting]);

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Загрузка...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">Ошибка: {error}</div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="app__container">
        <h1 className="app__title">📝 Список Дел</h1>
        <ControlPanel />

        <div className="todos-list">
          {todos.length === 0 ? (
            <div className="empty-state">
              {searchPhrase ? 'Задачи не найдены' : 'Нет задач'}
            </div>
          ) : (
            todos.map(todo => (
              <Todo key={todo.id} todo={todo} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
