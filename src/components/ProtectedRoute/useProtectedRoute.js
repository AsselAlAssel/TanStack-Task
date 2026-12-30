import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

// Returns "ok", "login" (not logged in) or "forbidden" (wrong role).
export function useProtectedRoute(role) {
  const user = useSelector((s) => s.auth.user);
  const from = useLocation().pathname;

  let status = "ok";
  if (!user) status = "login";
  else if (role && user.role !== role) status = "forbidden";

  return { status, from };
}
