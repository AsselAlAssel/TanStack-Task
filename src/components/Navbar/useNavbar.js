import { useDispatch, useSelector } from "react-redux";
import { logout, toggleCart } from "../../store";
import { useCartItems } from "../../hooks/useCart";

export function useNavbar() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);
  const { items } = useCartItems();

  return {
    user,
    count: items.length,
    isAdmin: user?.role === "admin",
    handleLogout: () => dispatch(logout()),
    handleToggleCart: () => dispatch(toggleCart()),
  };
}
