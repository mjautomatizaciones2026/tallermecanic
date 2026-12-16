import { useEffect, useMemo, useState } from "react";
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
import { services } from "../config";
import { useLang } from "../lang";
import { createBooking, fetchBusy, uploadFicha } from "../lib/remote";

const svcName = (s: Service, ca: boolean) => (ca && s.ca ? s.ca.name : s.name);
const svcNote = (s: Service, ca: boolean) => (ca && s.ca ? s.ca.note : s.note);
const svcCat = (s: Service, ca: boolean) => (ca && s.ca ? s.ca.category : s.category);

export function BookingWidget() {
  const { t, lang, locale } = useLang();
  const isCa = lang === "ca";
  const dayFmt = useMemo(() => new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short" }), [locale]);
  const timeFmt = useMemo(() => new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit" }), [locale]);

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loadError, setLoadError] = useState(false);
  const [serviceId, setServiceId] = useState<string>(services[0].id);
  const [dayIndex, setDayIndex] = useState<number>(0);
  const [slot, setSlot] = useState<Date | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [plate, setPlate] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [privacy, setPrivacy] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    fetchBusy()
      .then((list) => {
        setBookings(list);
        setLoadError(false);
      })
      .catch(() => setLoadError(true));
  }, []);

  const service = services.find((s) => s.id === serviceId)!;
  const categories = Array.from(new Set(services.map((s) => s.category)));
  const today = startOfDay(new Date());
  const days = useMemo(() => Array.from({ length: 14 }, (_, i) => addDays(today, i)), [today.getTime()]);

  const dayStates = useMemo(() => days.map((d) => isDayAvailable(schedule, bookings, service, d)), [days, bookings, service]);

  const selectedDay = days[dayIndex];
  const dayOpen = openWindow(schedule, selectedDay) !== null;

  const slots = useMemo(
    () => (service.duration.kind === "minutes" ? minuteSlots(schedule, bookings, service.duration.minutes, selectedDay) : []),
    [bookings, service, selectedDay],
  );
  const win = service.duration.kind === "days" ? daysWindow(schedule, bookings, service.duration.days, selectedDay) : null;

  const vehicleOk = brand.trim().length > 1 && model.trim().length > 0 && plate.trim().length >= 4;
  const canConfirm =
    !busy &&
    name.trim().length > 1 &&
    phone.trim().length >= 6 &&
    vehicleOk &&
    file !== null &&
    privacy &&
    (service.duration.kind === "days" ? win !== null : slot !== null);

  function pickService(id: string) {
    setServiceId(id);
    setSlot(null);
    setNotice(null);
  }

  function pickDay(i: number) {
    setDayIndex(i);
    setSlot(null);
  }

  async function confirm() {
    if (!canConfirm || !file) return;
    const start = service.duration.kind === "days" ? win!.start : slot!;
    const end = service.duration.kind === "days" ? win!.end : new Date(slot!.getTime() + service.duration.minutes * 60_000);
    const next = reserve(schedule, bookings, start, end);
    if (!next) {
      setNotice(t("b_taken"));
      return;
    }
    const bay = next[next.length - 1].bay;
    setBusy(true);
    try {
      const id = crypto.randomUUID();
      const ficha_path = await uploadFicha(id, file);
      await createBooking({
        id,
        service_id: service.id,
        service_name: svcName(service, false),
        starts_at: start.toISOString(),
        ends_at: end.toISOString(),
        bay,
        customer_name: name.trim(),
        customer_phone: phone.trim(),
        vehicle_brand: brand.trim(),
        vehicle_model: model.trim(),
        plate: plate.trim().toUpperCase(),
        ficha_path,
        privacy_accepted: true,
      });
      setBookings(next);
      setSlot(null);
      setFile(null);
      setPrivacy(false);
      setNotice(t("b_saved"));
    } catch {
      setNotice(t("b_error"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="booking">
      <div className="booking-step">
        <h3>{t("b_step1")}</h3>
        <select className="select" value={serviceId} onChange={(e) => pickService(e.target.value)}>
          {categories.map((cat) => (
            <optgroup key={cat} label={svcCat(services.find((s) => s.category === cat)!, isCa)}>
              {services
                .filter((s) => s.category === cat)
                .map((s) => (
                  <option key={s.id} value={s.id}>
                    {svcName(s, isCa)} · {svcNote(s, isCa)}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
        <p className="muted">
          {t("b_est")} <strong>{svcNote(service, isCa)}</strong>. {service.price}
        </p>
      </div>

      <div className="booking-step">
        <h3>{t("b_step2")}</h3>
        {loadError && <p className="muted">{t("b_load_error")}</p>}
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
              <small>{dayStates[i] ? t("b_free") : openWindow(schedule, d) ? t("b_full") : t("b_closed")}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="booking-step">
        <h3>{service.duration.kind === "minutes" ? t("b_step3_time") : t("b_step3_car")}</h3>
        {!dayOpen && <p className="muted">{t("b_closed_day")}</p>}
        {dayOpen && service.duration.kind === "minutes" && (
          <div className="slot-row">
            {slots.length === 0 && <p className="muted">{t("b_no_slots")}</p>}
            {slots.map((tm) => (
              <button
                key={tm.getTime()}
                type="button"
                className={`slot-chip ${slot?.getTime() === tm.getTime() ? "is-active" : ""}`}
                onClick={() => setSlot(tm)}
              >
                {timeFmt.format(tm)}
              </button>
            ))}
          </div>
        )}
        {dayOpen && service.duration.kind === "days" && (
          <p className="muted">
            {win
              ? t("b_days_text", { a: dayFmt.format(win.start), b: timeFmt.format(win.start), c: dayFmt.format(win.end) })
              : t("b_days_none")}
          </p>
        )}
      </div>

      <div className="booking-step">
        <h3>{t("b_step4")}</h3>
        <div className="form-grid">
          <input placeholder={t("b_name")} value={name} onChange={(e) => setName(e.target.value)} />
          <input placeholder={t("b_phone")} inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <input placeholder={t("b_brand")} value={brand} onChange={(e) => setBrand(e.target.value)} />
          <input placeholder={t("b_model")} value={model} onChange={(e) => setModel(e.target.value)} />
          <input placeholder={t("b_plate")} value={plate} onChange={(e) => setPlate(e.target.value)} />
        </div>
      </div>

      <div className="booking-step">
        <h3>{t("b_step5")}</h3>
        <p className="muted">{t("b_ficha_help")}</p>
        <label className="ficha-btn">
          <input
            type="file"
            accept="image/*"
            capture="environment"
            className="visually-hidden"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
          {file ? t("b_ficha_done", { name: file.name }) : t("b_ficha_take")}
        </label>
        <label className="privacy">
          <input type="checkbox" checked={privacy} onChange={(e) => setPrivacy(e.target.checked)} />
          <span>{t("b_privacy")}</span>
        </label>
        <div className="form-row">
          <button type="button" className="btn-primary" disabled={!canConfirm} onClick={confirm}>
            {busy ? t("b_sending") : t("b_confirm")}
          </button>
        </div>
        {notice && <p className="notice">{notice}</p>}
      </div>
    </div>
  );
}

