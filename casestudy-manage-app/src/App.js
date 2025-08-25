import React from 'react';
import LoginForm from './components/LoginForm';
import ShoppingCart from './components/ShoppingCart';
import { ThemeProvider } from './components/ThemeContext';
import ThemedButton from './components/ThemedButton';

function App() {
  return (
    <ThemeProvider>
      <div style={{ padding: '20px' }}>
        <h1>React Hooks Demo</h1>
        <section>
          <h2>Login Form (useState)</h2>
          <LoginForm />
        </section>
        <section>
          <h2>Shopping Cart (useEffect)</h2>
          <ShoppingCart />
        </section>
        <section>
          <h2>Theme Switcher (useContext)</h2>
          <ThemedButton />
        </section>
      </div>
    </ThemeProvider>
  );
}

export default App;
