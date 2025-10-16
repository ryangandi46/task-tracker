import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <nav className="nav">
      <div className="brand">Task Manager</div>
      <div className="links">
        <Link to="/">Dashboard</Link>
        <Link to="/tasks">Tasks</Link>
      </div>
      <div className="user">
        <span>{user?.email}</span>
        <button
          onClick={() => {
            logout();
            nav("/login");
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
