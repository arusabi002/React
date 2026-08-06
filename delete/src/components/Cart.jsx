function Cart({ cart }) {
  return (
    <div id="cart">
      <h2>Корзина</h2>

      {cart.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <ul>
          {cart.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Cart;