import { Navigate } from "react-router-dom";
import { useProtectedRoute } from "./useProtectedRoute";

// Not logged in -> /login (and come back after). Wrong role -> home.
export default function ProtectedRoute({ role, children }) {
  const { status, from } = useProtectedRoute(role);

  if (status === "login") return <Navigate to="/login" replace state={{ from }} />;
  if (status === "forbidden") return <Navigate to="/" replace />;
  return children;
}
