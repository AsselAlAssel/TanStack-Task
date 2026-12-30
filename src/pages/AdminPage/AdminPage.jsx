import { useAdminPage } from "./useAdminPage";

// Access is enforced by <ProtectedRoute role="admin"> in App.jsx.
export default function AdminPage() {
  const { user } = useAdminPage();

  return (
    <section>
      <h1>Admin</h1>
      <p>Welcome, {user.name}.</p>
    </section>
  );
}
