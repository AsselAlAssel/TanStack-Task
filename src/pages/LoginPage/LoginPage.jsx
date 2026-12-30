import { Link } from "react-router-dom";
import { useLoginPage } from "./useLoginPage";

export default function LoginPage() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    handleSubmit,
    isLoading,
    errorMessage,
  } = useLoginPage();

  return (
    <section className="auth">
      <h1>Login</h1>
      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="primary" disabled={isLoading}>
          {isLoading ? "Logging in..." : "Login"}
        </button>
        {errorMessage && <p className="error">{errorMessage}</p>}
      </form>
      <p className="muted auth-switch">
        No account? <Link to="/signup">Sign up</Link>
      </p>
    </section>
  );
}
