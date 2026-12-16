import { useDispatch } from "react-redux";
import { removeFromCart, updateCartQuantity } from "../../redux/actions";
import styles from "./styles.module.css";

function CartItem({ item }) {
  const dispatch = useDispatch();

  const handleQuantityChange = (event) => {
    const quantity = Number(event.target.value);

    if (Number.isInteger(quantity) && quantity >= 1) {
      dispatch(updateCartQuantity(item.id, quantity));
    }
  };

  return (
    <div className={styles.item}>
      <div className={styles.info}>
        <span className={styles.name}>{item.name}</span>
        <span className={styles.price}>${item.price.toFixed(2)}</span>
      </div>
      <input
        className={styles.quantity}
        type="number"
        value={item.quantity}
        min={1}
        onChange={handleQuantityChange}
      />

      <button
        className={styles.remove}
        onClick={() => dispatch(removeFromCart(item.id))}
      >
        Remove
      </button>
    </div>
  );
}

export default CartItem;

// CartItem	Отображает отдельную позицию
