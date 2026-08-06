import { useState } from 'react'
import './App.css'
import Filter from './components/CategoryFilter.jsx'
import Cart from './components/Cart.jsx'

const productsData = [
  { id: 1, name: 'Книга', price: 500, category: 'Книги' },
  { id: 2, name: 'Футболка', price: 1500, category: 'Одежда' },
  { id: 3, name: 'Наушники', price: 3000, category: 'Электроника' },
  { id: 4, name: 'Штаны', price: 2000, category: 'Одежда' },
  { id: 5, name: 'Телефон', price: 25000, category: 'Электроника' },
];

function App() {
  const [total, settotal] = useState(0);
  const [cat, setcat] = useState("all");
  const [cart, setCart] = useState([]);

  function addToCart(name, cost) {
    settotal((prev) => prev + cost);
    setCart((prev) => [...prev, name]);
  }

  return (
    <>
      <select
        id="cat"
        onChange={(e) => setcat(e.target.value)}
      >
        <option value="all">Всё</option>
        <option value="Книги">Книги</option>
        <option value="Одежда">Одежда</option>
        <option value="Электроника">Электроника</option>
      </select>

      <h1 id="total">{total}</h1>

      <Filter
        itemList={productsData}
        category={cat}
        addToCart={addToCart}
      />

      <Cart cart={cart} />
    </>
  );
}

export default App;