
import { useState } from "react";
import { Header } from "./Components/Header/Header";
import { Main } from "./Components/Main/Main";
import { ShopContext } from "./Context/ShopContext";
import { Footer } from "./Components/Footer/Footer";

import 'bootstrap/dist/css/bootstrap.min.css';

import './styles/Store.scss';


function Store() {
    const productsData = [
        { id: 1, name: 'Книга', price: 500, category: 'Книги', image: './4_c/book.png'},
        { id: 2, name: 'Футболка', price: 1500, category: 'Одежда', image: './4_c/tShirt.png' },
        { id: 3, name: 'Наушники', price: 3000, category: 'Электроника', image: './4_c/headphones.png' },
        { id: 4, name: 'Штаны', price: 2000, category: 'Одежда', image: './4_c/tShirt.png' },
        { id: 5, name: 'Телефон', price: 25000, category: 'Электроника', image: './4_c/headphones.png' },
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
            <section className="body">
                <Header />
                <ShopContext.Provider value={{
                    productsData,
                    selectedCategory,
                    setSelectedCategory,
                    filteredProducts,
                    addToCart,
                    cart,
                    setCart,
                    removeFromCart,
                }}>
                    <Main />
                </ShopContext.Provider>
                <Footer />
            </section>

        </>
    )
}

export default Store;