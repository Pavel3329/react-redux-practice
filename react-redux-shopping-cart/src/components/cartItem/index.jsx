function CartItem({ item }) {
  return (
    <div>
      <span>{item.name}</span>
      <span>${item.price.toFixed(2)}</span>

      <input type="number" value={item.quantity} min={1} readOnly />

      <button>Remove</button>
    </div>
  );
}

export default CartItem;
