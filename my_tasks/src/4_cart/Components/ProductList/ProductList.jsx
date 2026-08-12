import ProductItem from "../ProductItem/ProductItem";

import {useContext} from 'react';
import { ShopContext } from "../../Context/ShopContext";

import styles from './ProductList.module.scss'

function ProductList() {

    const {filteredProducts, addToCart} = useContext(ShopContext);

    return (
        <div className={styles.products}>
            {
                filteredProducts.map((product) => 
                    <ProductItem key={product.id} product={product} addToCart={addToCart}/>
                )
            }
        </div>

    )
}

export default ProductList;