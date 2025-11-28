import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTodo, editTodo, removeTodo } from '../../store/slices/todosSlice';
import { startEditing, stopEditing } from '../../store/slices/uiSlice';
import { Button } from '../Button/Button';
import './Todo.css';

export const Todo = ({ todo }) => {
  const dispatch = useDispatch();
  const [editTitle, setEditTitle] = useState(todo.title);
  const isEditing = todo.id === 'new-todo' || todo.isEditing;

  const handleToggle = () => {
    dispatch(toggleTodo(todo.id, !todo.completed));
  };

  const handleEdit = () => {
    dispatch(startEditing(todo.id));
    setEditTitle(todo.title);
  };

  const handleSave = () => {
    if (editTitle.trim()) {
      dispatch(editTodo(todo.id, editTitle.trim()));
    }
    dispatch(stopEditing());
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    dispatch(stopEditing());
  };

  const handleRemove = () => {
    dispatch(removeTodo(todo.id));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className={`todo ${todo.completed ? 'todo--completed' : ''}`}>
      <input
        type="checkbox"
        className="todo__checkbox"
        checked={todo.completed}
        onChange={handleToggle}
      />

      <div className="todo__content">
        {isEditing ? (
          <input
            type="text"
            className="todo__input"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyPress}
            autoFocus
          />
        ) : (
          <span
            className="todo__title"
            onDoubleClick={handleEdit}
          >
            {todo.title}
          </span>
        )}
      </div>

      <div className="todo__actions">
        {isEditing ? (
          <>
            <Button variant="primary" onClick={handleSave}>
              ✓
            </Button>
            <Button variant="secondary" onClick={handleCancel}>
              ✕
            </Button>
          </>
        ) : (
          <>
            <Button variant="primary" onClick={handleEdit}>
              ✎
            </Button>
            <Button variant="secondary" onClick={handleRemove}>
              🗑
            </Button>
          </>
        )}
      </div>
    </div>
  );
};
