import { useSelector } from "react-redux";
import CartItem from "../cartItem";

function Cart() {
  const cart = useSelector((state) => state.cart);

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  return (
    <div>
      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item) => {
            return <CartItem key={item.id} item={item} />;
          })}

          <div>Total: ${totalPrice.toFixed(2)}</div>
        </>
      )}
    </div>
  );
}

export default Cart;
