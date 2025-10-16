import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
const STATUSES = ["BELUM_DIMULAI", "SEDANG_DIKERJAKAN", "SELESAI"];
export default function Tasks() {
  const { token } = useAuth();
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("");
  const [err, setErr] = useState("");
  const load = async () => {
    try {
      const qs = status ? `?status=${status}` : "";
      const res = await api(`/tasks${qs}`, { token });
      setItems(res);
    } catch (e) {
      setErr(e.message);
    }
  };
  useEffect(() => {
    load();
  }, [status]);
  return (
    <div className="container">
      <div className="row between">
        <h2>Tasks</h2>
        <Link className="btn" to="/tasks/new">
          + New Task
        </Link>
      </div>
      <div className="row">
        <label>Status Filter:&nbsp;</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">(All)</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <button className="btn" onClick={load}>
          Refresh
        </button>
      </div>
      {err && <div className="error">{err}</div>}
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Judul</th>
            <th>Assignee</th>
            <th>Status</th>
            <th>Tgl Dibuat</th>
            <th>Tgl Mulai</th>
            <th>Tgl Selesai</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {items.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.title}</td>
              <td>{t.assignee || "-"}</td>
              <td>{t.status}</td>
              <td>{t.date_created}</td>
              <td>{t.date_start || "-"}</td>
              <td>{t.date_due || "-"}</td>
              <td>
                <Link className="btn" to={`/tasks/${t.id}`}>
                  View
                </Link>
                <Link className="btn" to={`/tasks/${t.id}/edit`}>
                  Edit
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
