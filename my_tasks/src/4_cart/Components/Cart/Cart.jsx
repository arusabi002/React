import { useContext } from 'react';
import { ShopContext } from "../../Context/ShopContext";

import styles from './Cart.module.scss'

function Cart() {

    const { cart, removeFromCart } = useContext(ShopContext);
    const totalSum = cart.reduce((acc, product) => acc + product.price, 0)

    return (
        <div className={styles.cart}>
            <div className={styles.title}>
                <h1>Корзина</h1>
                <h4>{cart.length}</h4>
            </div>


            <div className={styles.cartProducts}>
                {
                    cart.map((product) =>
                        <div className={styles.cartProduct} key={product.id}>
                            <div className={styles.productInfo}>
                                <img src={product.image} alt="productImage" />
                                <div className={styles.productText}>
                                    <h2>{product.name}</h2>
                                    <h3>{product.price} ₸</h3>
                                </div>
                            </div>

                            <button onClick={() => removeFromCart(product.id)}><img src="./4_c/delete.svg" alt="delete" /></button>

                        </div>
                    )
                }
            </div>

            <div className={styles.total}>
                <div className={styles.price}>
                    <h2>Итого</h2>
                    <h3>{totalSum} ₸</h3>
                </div>
                <button>ОФОРМИТЬ ЗАКАЗ</button>
            </div>

        </div>
    )
}

export default Cart;