import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../api.js";
export default function Dashboard() {
  const { token } = useAuth();
  const [data, setData] = useState({
    byStatus: [],
    activeAssignees: [],
    recentLogs: [],
  });
  const [err, setErr] = useState("");
  useEffect(() => {
    (async () => {
      try {
        const res = await api("/dashboard", { token });
        setData(res);
      } catch (e) {
        setErr(e.message);
      }
    })();
  }, [token]);
  return (
    <div className="container">
      <h2>Dashboard Ringkas</h2>
      {err && <div className="error">{err}</div>}
      <div className="grid">
        <div className="card">
          <h3>Status Summary</h3>
          <ul>
            {data.byStatus.map((s) => (
              <li key={s.status}>
                <b>{s.status}</b>: {s.count}
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3>Top Aktif (Assignee)</h3>
          <ol>
            {data.activeAssignees.map((a) => (
              <li key={a.assignee}>
                {a.assignee} — {a.count} task
              </li>
            ))}
          </ol>
        </div>
        <div className="card">
          <h3>Log Terbaru</h3>
          <ul>
            {data.recentLogs.map((l) => (
              <li key={l.id}>
                <div>
                  <b>{l.action}</b> • {new Date(l.at).toLocaleString()} —
                  <i>{l.title}</i>
                </div>
                {l.note && <div className="muted">{l.note}</div>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
