import React, { useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { setSearchPhrase } from '../../store/slices/searchSlice';
import { loadTodos } from '../../store/slices/todosSlice';
import './Search.css';

export const Search = () => {
  const dispatch = useDispatch();
  const [value, setValue] = useState('');

  const debouncedSearch = useCallback(
    (searchValue) => {
      dispatch(setSearchPhrase(searchValue));
      dispatch(loadTodos());
    },
    [dispatch]
  );

  const handleChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);

    // Debounce search
    setTimeout(() => {
      debouncedSearch(newValue);
    }, 300);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    debouncedSearch(value);
  };

  return (
    <form className="search" onSubmit={handleSubmit}>
      <input
        type="text"
        className="search__input"
        placeholder="Поиск задач..."
        value={value}
        onChange={handleChange}
      />
    </form>
  );
};
