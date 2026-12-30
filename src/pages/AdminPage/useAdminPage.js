import { useSelector } from "react-redux";

export function useAdminPage() {
  const user = useSelector((s) => s.auth.user);
  return { user };
}
