import { useContext } from 'react';
import { ShopContext } from "../../Context/ShopContext";

import styles from './CategoryFilter.module.scss';

function CategoryFilter() {

    const { selectedCategory, setSelectedCategory } = useContext(ShopContext);

    return (
        <div className={styles.nav}>
            <button className={selectedCategory === 'Все' ? styles.active : ''} onClick={() => setSelectedCategory('Все')}>Все</button>
            <button className={selectedCategory === 'Книги' ? styles.active : ''} onClick={() => setSelectedCategory('Книги')}>Книги</button>
            <button className={selectedCategory === 'Одежда' ? styles.active : ''} onClick={() => setSelectedCategory('Одежда')}>Одежда</button>
            <button className={selectedCategory === 'Электроника' ? styles.active : ''} onClick={() => setSelectedCategory('Электроника')}>Электроника</button>
        </div>
    )
}

export default CategoryFilter;