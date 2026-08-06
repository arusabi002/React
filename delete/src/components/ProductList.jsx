import ProductItem from "./ProductItem.jsx";

function ProductList({ item, addToCart }) {
  return (
    <ProductItem
      name={item.name}
      price={item.price}
      addToCart={addToCart}
    />
  );
}

export default ProductList;