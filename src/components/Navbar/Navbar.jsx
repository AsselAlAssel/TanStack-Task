import { Link } from "react-router-dom";
import { useNavbar } from "./useNavbar";

export default function Navbar() {
  const { user, count, isAdmin, handleLogout, handleToggleCart } = useNavbar();

  return (
    <nav className="nav">
      <Link to="/products">Products</Link>
      {isAdmin && <Link to="/admin">Admin</Link>}
      <div className="nav-right">
        {user ? (
          <>
            <span className="muted">{user.name}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
        <button className="primary" onClick={handleToggleCart}>
          Cart ({count})
        </button>
      </div>
    </nav>
  );
}
