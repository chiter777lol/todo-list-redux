import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleSorting } from '../../store/slices/searchSlice';
import { loadTodos } from '../../store/slices/todosSlice';
import { Button } from '../Button/Button';
import './Sorting.css';

export const Sorting = () => {
  const dispatch = useDispatch();
  const isAlphabetSorting = useSelector(state => state.search.isAlphabetSorting);

  const handleToggle = () => {
    dispatch(toggleSorting());
    dispatch(loadTodos());
  };

  return (
    <Button
      variant={isAlphabetSorting ? 'primary' : 'secondary'}
      onClick={handleToggle}
    >
      {isAlphabetSorting ? 'A ↓' : 'A ↑'}
    </Button>
  );
};
