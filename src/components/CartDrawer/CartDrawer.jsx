import CartItem from "../CartItem";
import { useCartDrawer } from "./useCartDrawer";

export default function CartDrawer() {
  const { open, ids, handleClose } = useCartDrawer();

  if (!open) return null;

  return (
    <aside className="drawer">
      <div className="drawer-head">
        <h2>Cart</h2>
        <button onClick={handleClose}>Close</button>
      </div>
      {ids.length === 0 ? (
        <p className="muted">Your cart is empty.</p>
      ) : (
        <ul>
          {ids.map((id) => (
            <CartItem key={id} id={id} />
          ))}
        </ul>
      )}
    </aside>
  );
}
