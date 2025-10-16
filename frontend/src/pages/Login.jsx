import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../api.js";
export default function Login() {
  const [email, setEmail] = useState("pm@example.com");
  const [password, setPassword] = useState("changeme123");
  const [error, setError] = useState("");
  const nav = useNavigate();
  const { login } = useAuth();
  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const data = await api("/auth/login", {
        method: "POST",
        body: { email, password },
      });
      login(data);
      nav("/");
    } catch (e) {
      setError(e.message);
    }
  };
  return (
    <div className="container">
      <form className="card" onSubmit={onSubmit}>
        <h2>Login Project Manager</h2>
        {error && <div className="error">{error}</div>}
        <label>Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email"
        />
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
