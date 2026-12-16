import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../../redux/actions";

function ProductList() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products);

  return (
    <div>
      <h2>Products</h2>

      {products.map((product) => {
        return (
          <div key={product.id}>
            <span>{product.name}</span>
            <span>${product.price.toFixed(2)}</span>

            <button onClick={() => dispatch(addToCart(product))}>
              Add to Cart
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default ProductList;
