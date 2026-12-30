import { useCartItem } from "./useCartItem";

export default function CartItem({ item }) {
  const { product, handleRemove } = useCartItem(item);

  return (
    <li className="cart-item">
      <span>{product ? `${product.name} - $${product.price}` : "Loading..."}</span>
      <button onClick={handleRemove}>Remove</button>
    </li>
  );
}
