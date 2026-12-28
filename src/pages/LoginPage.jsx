import { useState } from "react";
import { api } from "../api/client";

// Practice login: json-server has no real auth, so we look the user up by
// email and password. Never do this in a real app; the server must check it.
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await api.get("/users", { params: { email, password } });
    setUser(res.data[0] ?? null);
    // TODO (depends on your TASK.md): keep the logged-in user somewhere.
  }

  return (
    <section>
      <h1>Login</h1>
      <form onSubmit={handleSubmit} className="form">
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Login</button>
      </form>
      {user && <p>Hello {user.name}</p>}
    </section>
  );
}
