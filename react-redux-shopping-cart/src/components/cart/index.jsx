import { useSelector } from "react-redux";
import CartItem from "../cartItem";
import styles from "./styles.module.css";

function Cart() {
  const cart = useSelector((state) => state.cart);

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Cart</h2>

      {cart.length === 0 ? (
        <p className={styles.empty}>Your cart is empty</p>
      ) : (
        <div className={styles.items}>
          {cart.map((item) => {
            return <CartItem key={item.id} item={item} />;
          })}

          <div className={styles.total}>Total: ${totalPrice.toFixed(2)}</div>
        </div>
      )}
    </div>
  );
}

export default Cart;

// Cart	Получает содержимое корзины
