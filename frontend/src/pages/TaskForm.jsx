import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
const STATUSES = ["BELUM_DIMULAI", "SEDANG_DIKERJAKAN", "SELESAI"];
export default function TaskForm({ editMode }) {
  const { id } = useParams();
  const { token } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    assignee: "",
    status: "BELUM_DIMULAI",
    date_created: new Date().toISOString().slice(0, 10),
    date_start: "",
    date_due: "",
  });
  const [err, setErr] = useState("");
  useEffect(() => {
    if (editMode && id) {
      (async () => {
        try {
          const data = await api(`/tasks/${id}`, { token });
          setForm({
            title: data.title || "",
            description: data.description || "",
            assignee: data.assignee || "",
            status: data.status,
            date_created: data.date_created,
            date_start: data.date_start || "",
            date_due: data.date_due || "",
          });
        } catch (e) {
          setErr(e.message);
        }
      })();
    }
  }, [editMode, id, token]);
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editMode) {
        await api(`/tasks/${id}`, { method: "PUT", token, body: form });
      } else {
        await api("/tasks", { method: "POST", token, body: form });
      }
      nav("/tasks");
    } catch (e) {
      setErr(e.message);
    }
  };
  return (
    <div className="container">
      <form className="card" onSubmit={onSubmit}>
        <h2>{editMode ? "Edit Task" : "New Task"}</h2>
        {err && <div className="error">{err}</div>}
        <label>Judul</label>
        <input name="title" value={form.title} onChange={onChange} required />
        <label>Deskripsi</label>
        <textarea
          name="description"
          value={form.description}
          onChange={onChange}
        />
        <label>Assignee</label>
        <input name="assignee" value={form.assignee} onChange={onChange} />
        <label>Status</label>
        <select name="status" value={form.status} onChange={onChange}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <div className="grid-3">
          <div>
            <label>Tanggal Dibuat</label>
            <input
              type="date"
              name="date_created"
              value={form.date_created}
              onChange={onChange}
              required
            />
          </div>
          <div>
            <label>Tanggal Mulai</label>
            <input
              type="date"
              name="date_start"
              value={form.date_start}
              onChange={onChange}
            />
          </div>
          <div>
            <label>Tanggal Selesai</label>
            <input
              type="date"
              name="date_due"
              value={form.date_due}
              onChange={onChange}
            />
          </div>
        </div>
        <button type="submit">Simpan</button>
      </form>
    </div>
  );
}
