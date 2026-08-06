function ProductItem({ product, addToCart }) {
    return (
        <div key={product.id}>
            <h2>{product.name}</h2>
            <h3>{product.price}</h3>
            <p>{product.category}</p>
            <button onClick={() => addToCart(product)}>В Корзину</button>
        </div>
    )
}

export default ProductItem;