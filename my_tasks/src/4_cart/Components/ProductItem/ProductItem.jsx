import styles from './ProductItem.module.scss'

function ProductItem({ product, addToCart }) {
    return (
        <div key={product.id} className={styles.card}>
            <img src={product.image} alt="Product Image" />
            <div className={styles.cardContent}>
                <div className={styles.text}>
                    <h2>{product.name}</h2>
                    <p>{product.category}</p>
                </div>

                <div className={styles.price}>
                    <h3>{product.price} ₸</h3>
                    <button onClick={() => addToCart(product)}><img src="./4_c/Container.svg" alt="Cart" /></button>
                </div>
            </div>

        </div>
    )
}

export default ProductItem;