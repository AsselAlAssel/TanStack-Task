import { Link, Route, Routes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleCart } from "./store";
import CartDrawer from "./components/CartDrawer";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import LoginPage from "./pages/LoginPage";
import AdminPage from "./pages/AdminPage";

export default function App() {
  const dispatch = useDispatch();
  const count = useSelector((s) => s.cart.ids.length);
  return (
    <div className="layout">
      <nav className="nav">
        <Link to="/">Products</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/login">Login</Link>
        <button onClick={() => dispatch(toggleCart())}>Cart ({count})</button>
      </nav>
      <CartDrawer />
      <main>
        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
          <Route path="/login" element={<LoginPage />} />
          {/* TODO (depends on your TASK.md): protect this route. */}
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
    </div>
  );
}
