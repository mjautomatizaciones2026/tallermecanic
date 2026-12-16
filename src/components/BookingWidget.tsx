import { useMemo, useState } from "react";
import {
  addDays,
  daysWindow,
  isDayAvailable,
  minuteSlots,
  openWindow,
  reserve,
  schedule,
  startOfDay,
  type Booking,
  type Service,
} from "../lib/capacity";
import { services, shop } from "../config";

// Demo: las reservas se guardan en este navegador. En producción deben vivir en un
// servidor compartido, porque si no cada cliente vería un aforo distinto.
const KEY = "taller-demo-bookings";

function loadBookings(): Booking[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]") as { bay: number; start: string; end: string }[];
    return raw.map((b) => ({ bay: b.bay, start: new Date(b.start), end: new Date(b.end) }));
  } catch {
    return [];
  }
}

function saveBookings(list: Booking[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

const dayFmt = new Intl.DateTimeFormat("es-ES", { weekday: "short", day: "numeric", month: "short" });
const timeFmt = new Intl.DateTimeFormat("es-ES", { hour: "2-digit", minute: "2-digit" });

export function BookingWidget() {
  const [bookings, setBookings] = useState<Booking[]>(loadBookings);
  const [serviceId, setServiceId] = useState<string>(services[0].id);
  const [dayIndex, setDayIndex] = useState<number>(0);
  const [slot, setSlot] = useState<Date | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState<string | null>(null);

  const service = services.find((s) => s.id === serviceId)!;
  const categories = Array.from(new Set(services.map((s) => s.category)));
  const today = startOfDay(new Date());
  const days = useMemo(() => Array.from({ length: 14 }, (_, i) => addDays(today, i)), [today.getTime()]);

  const dayStates = useMemo(
    () => days.map((d) => isDayAvailable(schedule, bookings, service, d)),
    [days, bookings, service],
  );

  const selectedDay = days[dayIndex];
  const dayOpen = openWindow(schedule, selectedDay) !== null;

  // Huecos para servicios de minutos; ventana completa para reparaciones de varios días.
  const slots = useMemo(
    () => (service.duration.kind === "minutes" ? minuteSlots(schedule, bookings, service.duration.minutes, selectedDay) : []),
    [bookings, service, selectedDay],
  );
  const win =
    service.duration.kind === "days" ? daysWindow(schedule, bookings, service.duration.days, selectedDay) : null;

  const canConfirm =
    name.trim().length > 1 &&
    phone.trim().length >= 6 &&
    (service.duration.kind === "days" ? win !== null : slot !== null);

  function pickService(id: string) {
    setServiceId(id);
    setSlot(null);
    setDone(null);
  }

  function pickDay(i: number) {
    setDayIndex(i);
    setSlot(null);
  }

  function confirm() {
    if (!canConfirm) return;
    const start = service.duration.kind === "days" ? win!.start : slot!;
    const end =
      service.duration.kind === "days"
        ? win!.end
        : new Date(slot!.getTime() + service.duration.minutes * 60_000);
    const next = reserve(schedule, bookings, start, end);
    if (!next) {
      setDone("Ese hueco acaba de ocuparse. Elige otro.");
      return;
    }
    saveBookings(next);
    setBookings(next);

    const when =
      service.duration.kind === "days"
        ? `entrega ${dayFmt.format(start)} a las ${timeFmt.format(start)} y recogida aprox. ${dayFmt.format(end)}`
        : `${dayFmt.format(start)} a las ${timeFmt.format(start)}`;
    const text = `Hola, quiero reservar: ${service.name} (${when}). Nombre: ${name.trim()}. Teléfono: ${phone.trim()}.`;
    window_open(`https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(text)}`);
    setDone(`Reserva enviada: ${service.name}, ${when}.`);
    setSlot(null);
  }

  return (
    <div className="booking">
      <div className="booking-step">
        <h3>1. Elige la reparación</h3>
        <select className="select" value={serviceId} onChange={(e) => pickService(e.target.value)}>
          {categories.map((cat) => (
            <optgroup key={cat} label={cat}>
              {services
                .filter((s) => s.category === cat)
                .map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} · {s.note}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
        <p className="muted">
          Tiempo orientativo: <strong>{service.note}</strong>. {service.price}
        </p>
      </div>

      <div className="booking-step">
        <h3>2. Elige el día</h3>
        <div className="day-row">
          {days.map((d, i) => (
            <button
              key={i}
              type="button"
              disabled={!dayStates[i]}
              className={`day-chip ${i === dayIndex ? "is-active" : ""}`}
              onClick={() => pickDay(i)}
            >
              {dayFmt.format(d)}
              <small>{dayStates[i] ? "Hay hueco" : openWindow(schedule, d) ? "Completo" : "Cerrado"}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="booking-step">
        <h3>3. {service.duration.kind === "minutes" ? "Elige la hora" : "Confirma la entrada del coche"}</h3>
        {!dayOpen && <p className="muted">El taller está cerrado este día. Elige otro.</p>}
        {dayOpen && service.duration.kind === "minutes" && (
          <div className="slot-row">
            {slots.length === 0 && <p className="muted">Sin huecos para este servicio este día.</p>}
            {slots.map((t) => (
              <button
                key={t.getTime()}
                type="button"
                className={`slot-chip ${slot?.getTime() === t.getTime() ? "is-active" : ""}`}
                onClick={() => setSlot(t)}
              >
                {timeFmt.format(t)}
              </button>
            ))}
          </div>
        )}
        {dayOpen && service.duration.kind === "days" && (
          <p className="muted">
            {win
              ? `Dejas el coche el ${dayFmt.format(win.start)} a las ${timeFmt.format(win.start)} y lo recoges aprox. el ${dayFmt.format(win.end)}.`
              : "No queda un puesto libre para una reparación de este tipo a partir de este día. Prueba otro día."}
          </p>
        )}
      </div>

      <div className="booking-step">
        <h3>4. Tus datos</h3>
        <div className="form-row">
          <input placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} />
          <input placeholder="Teléfono" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <button type="button" className="btn-primary" disabled={!canConfirm} onClick={confirm}>
            Reservar por WhatsApp
          </button>
        </div>
        {done && <p className="notice">{done}</p>}
      </div>
    </div>
  );
}

function window_open(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}
