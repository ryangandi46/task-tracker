import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
export default function TaskDetail() {
  const { id } = useParams();
  const { token } = useAuth();
  const nav = useNavigate();
  const [task, setTask] = useState(null);
  const [logs, setLogs] = useState([]);
  const [err, setErr] = useState("");
  const [note, setNote] = useState("");
  const [action, setAction] = useState("COMMENT");
  const load = async () => {
    try {
      const t = await api(`/tasks/${id}`, { token });
      const l = await api(`/tasks/${id}/logs`, { token });
      setTask(t);
      setLogs(l);
    } catch (e) {
      setErr(e.message);
    }
  };
  useEffect(() => {
    load();
  }, [id]);
  const addLog = async (e) => {
    e.preventDefault();
    try {
      await api(`/tasks/${id}/logs`, {
        method: "POST",
        token,
        body: {
          action,
          note,
        },
      });
      setNote("");
      await load();
    } catch (e) {
      setErr(e.message);
    }
  };
  const del = async () => {
    if (!confirm("Hapus task ini?")) return;
    try {
      await api(`/tasks/${id}`, { method: "DELETE", token });
      nav("/tasks");
    } catch (e) {
      setErr(e.message);
    }
  };
  if (!task) return <div className="container">Loading...</div>;
  return (
    <div className="container">
      <div className="row between">
        <h2>
          Task #{task.id} — {task.title}
        </h2>
        <div>
          <Link className="btn" to={`/tasks/${id}/edit`}>
            Edit
          </Link>
          <button className="btn danger" onClick={del}>
            Delete
          </button>
        </div>
      </div>
      {err && <div className="error">{err}</div>}
      <div className="grid">
        <div className="card">
          <h3>Info</h3>
          <p>
            <b>Status:</b> {task.status}
          </p>
          <p>
            <b>Assignee:</b> {task.assignee || "-"}
          </p>
          <p>
            <b>Tanggal:</b> dibuat {task.date_created} • mulai
            {task.date_start || "-"} • selesai {task.date_due || "-"}
          </p>
          {task.description && <p className="muted">{task.description}</p>}
        </div>
        <div className="card">
          <h3>Tambah Log</h3>
          <form onSubmit={addLog}>
            <label>Aksi</label>
            <select value={action} onChange={(e) => setAction(e.target.value)}>
              <option>COMMENT</option>
              <option>STARTED</option>
              <option>FINISHED</option>
              <option>STATUS_CHANGED</option>
            </select>
            <label>Catatan</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Tulis catatan progres..."
            />
            <button className="btn" type="submit">
              Tambah
            </button>
          </form>
        </div>
      </div>
      <div className="card">
        <h3>Riwayat</h3>
        <ul>
          {logs.map((l) => (
            <li key={l.id}>
              <b>{l.action}</b> • {new Date(l.at).toLocaleString()} —
              {l.note || "-"}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
