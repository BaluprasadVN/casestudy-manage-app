import React, { useState, useEffect } from 'react';

function ShoppingCart() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    document.title = `Cart (${items.length} items)`;
  }, [items]);

  const addItem = () => {
    setItems([...items, `Item ${items.length + 1}`]);
  };

  return (
    <div>
      <h2>Shopping Cart ({items.length} items)</h2>
      <button onClick={addItem}>Add Item</button>
      <ul>
        {items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ShoppingCart;
