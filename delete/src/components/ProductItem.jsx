function ProductItem(prop) {
  return (
    <div id="card">
      <h1>{prop.name}</h1>
      <p>{prop.price}</p>

      <button id="add"  onClick={() => prop.addToCart(prop.name, prop.price)}>
        добавить
      </button>
    </div>
  );
}

export default ProductItem;