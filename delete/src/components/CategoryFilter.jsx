import ProductList from "./ProductList.jsx";

function Filter({ itemList, category, addToCart }) {
  return (
    <>
      {itemList.map((item) =>
        item.category === category || category === "all" ? (
          <ProductList
            key={item.id}
            item={item}
            addToCart={addToCart}
          />
        ) : null
      )}
    </>
  );
}

export default Filter;