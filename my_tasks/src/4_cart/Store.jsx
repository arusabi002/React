import ProductList from "./ProductList";
import CategoryFilter from "./CategoryFilter";
import Cart from "./Cart";
import { useState } from "react";

import 'bootstrap/dist/css/bootstrap.min.css';

function Store() {
    const productsData = [
        { id: 1, name: 'Книга', price: 500, category: 'Книги' },
        { id: 2, name: 'Футболка', price: 1500, category: 'Одежда' },
        { id: 3, name: 'Наушники', price: 3000, category: 'Электроника' },
        { id: 4, name: 'Штаны', price: 2000, category: 'Одежда' },
        { id: 5, name: 'Телефон', price: 25000, category: 'Электроника' },
    ];

    const [selectedCategory, setSelectedCategory] = useState('Все')
    const filteredProducts = selectedCategory === 'Все' ? productsData : productsData.filter(product => product.category === selectedCategory)

    const [cart, setCart] = useState([])
    const addToCart = (product) => {
        setCart((prevCart) => [...prevCart, product])
    }
    const removeFromCart = (id) => {
        setCart((prevCart) => prevCart.filter(item => item.id !== id))
    }

    return (
        <>
            <CategoryFilter setSelectedCategory={setSelectedCategory}/>
            <ProductList products={filteredProducts} addToCart={addToCart}/>
            <Cart products={cart} removeFromCart={removeFromCart}/>
        </>
    )
}

export default Store;