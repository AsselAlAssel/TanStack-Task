import { useDispatch, useSelector } from "react-redux";
import { toggleCart } from "../../store";

export function useCartDrawer() {
  const dispatch = useDispatch();
  const open = useSelector((s) => s.ui.cartOpen);
  const ids = useSelector((s) => s.cart.ids);

  return { open, ids, handleClose: () => dispatch(toggleCart()) };
}
