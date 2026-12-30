import { Navigate, Route, Routes } from "react-router-dom";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import LoginPage from "./pages/LoginPage";
import AdminPage from "./pages/AdminPage";
import SignupPage from "./pages/SignupPage";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import LoginPromptDialog from "./components/LoginPromptDialog";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <div className="layout">
      <Navbar />
      <CartDrawer />
      <LoginPromptDialog />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
    </div>
  );
}
