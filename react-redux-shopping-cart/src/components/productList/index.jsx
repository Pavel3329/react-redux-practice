import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../../redux/actions";
import styles from "./styles.module.css";

function ProductList() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Products</h2>

      <div className={styles.products}>
        {products.map((product) => (
          <div className={styles.product} key={product.id}>
            <span className={styles.name}>{product.name}</span>
            <span className={styles.price}>${product.price.toFixed(2)}</span>

            <button
              className={styles.button}
              onClick={() => dispatch(addToCart(product))}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;

// ProductList	Получает товары и инициирует добавление
