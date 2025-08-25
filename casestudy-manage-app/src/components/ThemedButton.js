import React, { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

function ThemedButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const style = {
    backgroundColor: theme === 'light' ? '#fff' : '#333',
    color: theme === 'light' ? '#333' : '#fff',
    padding: '10px 20px',
    border: 'none',
    cursor: 'pointer',
  };

  return <button style={style} onClick={toggleTheme}>Toggle Theme</button>;
}

export default ThemedButton;
