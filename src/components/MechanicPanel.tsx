import { useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../supabase";
import { openWindow, schedule, startOfDay } from "../lib/capacity";
import type { BookingRow } from "../lib/remote";

const STATUS = ["pendiente", "confirmada", "lista", "cancelada"] as const;
const dayFmt = new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long" });
const timeFmt = new Intl.DateTimeFormat("es-ES", { hour: "2-digit", minute: "2-digit" });

export function MechanicPanel() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  if (!ready) return <section className="section"><p className="muted">Cargando…</p></section>;
  if (!session) return <Login />;
  return <Board />;
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setError("Email o contraseña incorrectos.");
  }

  return (
    <section className="section panel-login">
      <h2>Área del mecánico</h2>
      <p className="section-lead">Acceso privado para el taller.</p>
      <form className="login-form" onSubmit={submit}>
        <input type="email" placeholder="Email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Contraseña" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button className="btn-primary" type="submit" disabled={busy}>{busy ? "Entrando…" : "Entrar"}</button>
        {error && <p className="notice warn">{error}</p>}
      </form>
    </section>
  );
}

function Board() {
  const [rows, setRows] = useState<BookingRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"activas" | "todas">("activas");

  async function load() {
    const from = startOfDay(new Date()).toISOString();
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .gte("ends_at", from)
      .order("starts_at", { ascending: true });
    if (error) setError("No se pudieron cargar las reservas.");
    else {
      setError(null);
      setRows((data ?? []) as BookingRow[]);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function setStatus(id: string, status: BookingRow["status"]) {
    const { error } = await supabase.from("bookings").update({ status }).eq("id", id);
    if (error) setError("No se pudo actualizar el estado.");
    else setRows((r) => r.map((x) => (x.id === id ? { ...x, status } : x)));
  }

  async function openFicha(path: string) {
    const { data, error } = await supabase.storage.from("fichas").createSignedUrl(path, 300);
    if (error || !data) setError("No se pudo abrir la ficha técnica.");
    else window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  }

  const visible = filter === "activas" ? rows.filter((r) => r.status !== "cancelada") : rows;

  // Aforo por día: horas reservadas frente a las horas disponibles (horario × puestos).
  const occupancy = useMemo(() => {
    const byDay = new Map<string, { used: number; avail: number; count: number; date: Date }>();
    for (const r of rows) {
      if (r.status === "cancelada") continue;
      const start = new Date(r.starts_at);
      const end = new Date(r.ends_at);
      const key = startOfDay(start).toDateString();
      const entry = byDay.get(key) ?? { used: 0, avail: 0, count: 0, date: startOfDay(start) };
      entry.used += (end.getTime() - start.getTime()) / 3_600_000;
      entry.count += 1;
      byDay.set(key, entry);
    }
    for (const entry of byDay.values()) {
      const w = openWindow(schedule, entry.date);
      entry.avail = w ? ((w.end.getTime() - w.start.getTime()) / 3_600_000) * schedule.bays : 0;
    }
    return Array.from(byDay.values()).sort((a, b) => a.date.getTime() - b.date.getTime());
  }, [rows]);

  // Agrupa las reservas por día.
  const groups = useMemo(() => {
    const map = new Map<string, { label: string; items: BookingRow[] }>();
    for (const r of visible) {
      const d = startOfDay(new Date(r.starts_at));
      const key = d.toDateString();
      if (!map.has(key)) map.set(key, { label: dayFmt.format(d), items: [] });
      map.get(key)!.items.push(r);
    }
    return Array.from(map.values());
  }, [visible]);

  return (
    <section className="section panel">
      <div className="panel-head">
        <h2>Reservas</h2>
        <div className="panel-tools">
          <select value={filter} onChange={(e) => setFilter(e.target.value as "activas" | "todas")}>
            <option value="activas">Activas</option>
            <option value="todas">Todas</option>
          </select>
          <button type="button" className="btn-ghost dark" onClick={load}>Actualizar</button>
          <button type="button" className="btn-ghost dark" onClick={() => supabase.auth.signOut()}>Salir</button>
        </div>
      </div>

      {error && <p className="notice warn">{error}</p>}

      <div className="occupancy">
        {occupancy.length === 0 && <p className="muted">Sin reservas próximas.</p>}
        {occupancy.map((o) => (
          <div className="occ-card" key={o.date.toDateString()}>
            <strong>{dayFmt.format(o.date)}</strong>
            <span>{o.count} reservas · {o.used.toFixed(1)} h de {o.avail.toFixed(0)} h</span>
            <div className="bar"><i style={{ width: `${Math.min(100, (o.used / Math.max(o.avail, 1)) * 100)}%` }} /></div>
          </div>
        ))}
      </div>

      {groups.map((g) => (
        <div key={g.label} className="day-group">
          <h3>{g.label}</h3>
          {g.items.map((r) => (
            <article className={`booking-row status-${r.status}`} key={r.id}>
              <div className="time">
                <strong>{timeFmt.format(new Date(r.starts_at))}</strong>
                <span>→ {timeFmt.format(new Date(r.ends_at))}</span>
                <small>Puesto {r.bay + 1}</small>
              </div>
              <div className="info">
                <strong>{r.service_name}</strong>
                <span>{r.customer_name} · <a href={`tel:${r.customer_phone.replace(/\s/g, "")}`}>{r.customer_phone}</a></span>
                <span>{r.vehicle_brand} {r.vehicle_model} · <b>{r.plate}</b></span>
              </div>
              <div className="actions">
                <button type="button" className="btn-ghost dark small" onClick={() => openFicha(r.ficha_path)}>Ver ficha</button>
                <select value={r.status} onChange={(e) => setStatus(r.id, e.target.value as BookingRow["status"])}>
                  {STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </article>
          ))}
        </div>
      ))}
    </section>
  );
}
