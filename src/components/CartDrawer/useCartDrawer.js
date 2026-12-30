import { useDispatch, useSelector } from "react-redux";
import { toggleCart } from "../../store";
import { useCartItems } from "../../hooks/useCart";

export function useCartDrawer() {
  const dispatch = useDispatch();
  const open = useSelector((s) => s.ui.cartOpen);
  const { items, isLoading } = useCartItems();

  return { open, items, isLoading, handleClose: () => dispatch(toggleCart()) };
}
