function Cart({products, removeFromCart}){
    return(
        <div>
            <h1>Корзина</h1>
            {
                products.map((product)=>
                <div key={product.id}>
                    <h2>{product.name}</h2>
                    <h3>{product.price}</h3>
                    <button onClick={() => removeFromCart(product.id)}>Удалить</button>
                </div>
                )
            }
        </div>
    )
}

export default Cart;