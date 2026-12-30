import CartItem from "../CartItem";
import { useCartDrawer } from "./useCartDrawer";

export default function CartDrawer() {
  const { open, items, isLoading, handleClose } = useCartDrawer();

  if (!open) return null;

  return (
    <aside className="drawer">
      <div className="drawer-head">
        <h2>Cart</h2>
        <button onClick={handleClose}>Close</button>
      </div>
      {isLoading ? (
        <p className="muted">Loading...</p>
      ) : items.length === 0 ? (
        <p className="muted">Your cart is empty.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>
      )}
    </aside>
  );
}
