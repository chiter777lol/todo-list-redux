import React from 'react';
import './Button.css';

export const Button = ({ children, onClick, disabled = false, variant = 'primary' }) => {
  return (
    <button
      className={`button button--${variant}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
