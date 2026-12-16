import { useDispatch } from "react-redux";
import { removeFromCart, updateCartQuantity } from "../../redux/actions";

function CartItem({ item }) {
  const dispatch = useDispatch();

  const handleQuantityChange = (event) => {
    const quantity = Number(event.target.value);

    if (Number.isInteger(quantity) && quantity >= 1) {
      dispatch(updateCartQuantity(item.id, quantity));
    }
  };

  return (
    <div>
      <span>{item.name}</span>
      <span>${item.price.toFixed(2)}</span>

      <input
        type="number"
        value={item.quantity}
        min={1}
        onChange={handleQuantityChange}
      />

      <button onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
    </div>
  );
}

export default CartItem;
