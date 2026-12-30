import { useCartItem } from "./useCartItem";

export default function CartItem({ id }) {
  const { product, handleRemove } = useCartItem(id);

  return (
    <li className="cart-item">
      <span>{product ? `${product.name} - $${product.price}` : "Loading..."}</span>
      <button onClick={handleRemove}>Remove</button>
    </li>
  );
}
