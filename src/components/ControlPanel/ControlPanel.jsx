import React from 'react';
import { useDispatch } from 'react-redux';
import { addNewTodo } from '../../store/slices/todosSlice';
import { Button } from '../Button/Button';
import { Search } from './Search';
import { Sorting } from './Sorting';
import './ControlPanel.css';

export const ControlPanel = () => {
  const dispatch = useDispatch();

  const handleAddTodo = () => {
    dispatch(addNewTodo('Новая задача'));
  };

  return (
    <div className="control-panel">
      <Search />
      <Sorting />
      <Button variant="primary" onClick={handleAddTodo}>
        + Добавить
      </Button>
    </div>
  );
};
