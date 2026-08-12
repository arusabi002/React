import styles from './Main.module.scss'


import ProductList from '../ProductList/ProductList';
import CategoryFilter from "../CategoryFilter/CategoryFilter";
import Cart from "../Cart/Cart";


export function Main() {
    return (
        <div className={styles.main}>
            <div className={styles.section}>
                <CategoryFilter />
                <ProductList />
            </div>
            <Cart />
        </div>

    )
}