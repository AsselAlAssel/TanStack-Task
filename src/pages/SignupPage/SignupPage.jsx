import { Link } from "react-router-dom";
import { useSignupPage } from "./useSignupPage";

export default function SignupPage() {
  const {
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    handleSubmit,
    isLoading,
    errorMessage,
  } = useSignupPage();

  return (
    <section className="auth">
      <h1>Sign up</h1>
      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          placeholder="Password (min 6 characters)"
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="primary" disabled={isLoading}>
          {isLoading ? "Creating account..." : "Sign up"}
        </button>
        {errorMessage && <p className="error">{errorMessage}</p>}
      </form>
      <p className="muted auth-switch">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </section>
  );
}
