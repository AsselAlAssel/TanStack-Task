import { useDispatch, useSelector } from "react-redux";
import { logout, toggleCart } from "../../store";

export function useNavbar() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);
  const count = useSelector((s) => s.cart.ids.length);

  return {
    user,
    count,
    isAdmin: user?.role === "admin",
    handleLogout: () => dispatch(logout()),
    handleToggleCart: () => dispatch(toggleCart()),
  };
}
