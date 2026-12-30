import { useDispatch, useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { api } from "../api/client";
import { removeFromCart, toggleCart } from "../store";

function CartItem({ id }) {
  const dispatch = useDispatch();
  // Same key as the details page, so it reuses the cache.
  const { data: product } = useQuery({
    queryKey: ["product", String(id)],
    queryFn: () => api.get(`/products/${id}`).then((res) => res.data),
  });

  return (
    <li className="cart-item">
      <span>{product ? `${product.name} - $${product.price}` : "Loading..."}</span>
      <button onClick={() => dispatch(removeFromCart(id))}>Remove</button>
    </li>
  );
}

export default function CartDrawer() {
  const dispatch = useDispatch();
  const open = useSelector((s) => s.ui.cartOpen);
  const ids = useSelector((s) => s.cart.ids);

  if (!open) return null;

  return (
    <aside className="drawer">
      <div className="drawer-head">
        <h2>Cart</h2>
        <button onClick={() => dispatch(toggleCart())}>Close</button>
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
