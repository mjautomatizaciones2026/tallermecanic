// Control de aforo del taller.
// Cada servicio ocupa un "puesto" (elevador/bahía) durante su duración:
//  - minutos: un hueco continuo dentro del horario del día (cambio de ruedas, diagnóstico...).
//  - días: el puesto queda reservado desde la apertura del primer día hasta el cierre del último
//    día laborable (reparaciones largas).
// Un hueco es válido si existe algún puesto libre durante todo el intervalo.

export type Service = {
  id: string;
  category: string;
  name: string;
  price: string;
  note: string;
  duration: { kind: "minutes"; minutes: number } | { kind: "days"; days: number };
  ca?: { category: string; name: string; note: string };
};

export type Booking = { bay: number; start: Date; end: Date };

export type Schedule = {
  bays: number;
  stepMinutes: number;
  // 0 = domingo ... 6 = sábado. Día ausente = cerrado.
  hours: Partial<Record<number, { open: [number, number]; close: [number, number] }>>;
};

export const schedule: Schedule = {
  bays: 2,
  stepMinutes: 30,
  hours: {
    1: { open: [8, 30], close: [19, 0] },
    2: { open: [8, 30], close: [19, 0] },
    3: { open: [8, 30], close: [19, 0] },
    4: { open: [8, 30], close: [19, 0] },
    5: { open: [8, 30], close: [19, 0] },
    6: { open: [9, 0], close: [13, 0] },
  },
};

const MIN = 60_000;

export function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function addDays(d: Date, n: number): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
}

function at(day: Date, [h, m]: [number, number]): Date {
  return new Date(day.getFullYear(), day.getMonth(), day.getDate(), h, m);
}

export function openWindow(s: Schedule, day: Date): { start: Date; end: Date } | null {
  const h = s.hours[day.getDay()];
  if (!h) return null;
  return { start: at(day, h.open), end: at(day, h.close) };
}

export function overlaps(a0: Date, a1: Date, b0: Date, b1: Date): boolean {
  return a0 < b1 && b0 < a1;
}

export function findFreeBay(s: Schedule, bookings: Booking[], start: Date, end: Date): number | null {
  for (let bay = 0; bay < s.bays; bay++) {
    const taken = bookings.some((b) => b.bay === bay && overlaps(start, end, b.start, b.end));
    if (!taken) return bay;
  }
  return null;
}

// Horas de inicio posibles en un día para un servicio de N minutos.
export function minuteSlots(s: Schedule, bookings: Booking[], minutes: number, day: Date): Date[] {
  const w = openWindow(s, day);
  if (!w) return [];
  const out: Date[] = [];
  const last = w.end.getTime() - minutes * MIN;
  for (let t = w.start.getTime(); t <= last; t += s.stepMinutes * MIN) {
    const start = new Date(t);
    const end = new Date(t + minutes * MIN);
    if (findFreeBay(s, bookings, start, end) !== null) out.push(start);
  }
  return out;
}

// Los `count` primeros días de apertura desde `day` (incluido).
export function openDaysFrom(s: Schedule, day: Date, count: number): Date[] {
  const out: Date[] = [];
  let d = startOfDay(day);
  for (let guard = 0; out.length < count && guard < 60; guard++) {
    if (openWindow(s, d)) out.push(d);
    d = addDays(d, 1);
  }
  return out;
}

// Ventana completa de un servicio por días que empieza en `day`, o null si no cabe.
export function daysWindow(
  s: Schedule,
  bookings: Booking[],
  days: number,
  day: Date,
): { start: Date; end: Date } | null {
  if (!openWindow(s, day)) return null;
  const span = openDaysFrom(s, day, days);
  if (span.length < days) return null;
  const start = openWindow(s, span[0])!.start;
  const end = openWindow(s, span[span.length - 1])!.end;
  return findFreeBay(s, bookings, start, end) !== null ? { start, end } : null;
}

export function isDayAvailable(s: Schedule, bookings: Booking[], service: Service, day: Date): boolean {
  return service.duration.kind === "minutes"
    ? minuteSlots(s, bookings, service.duration.minutes, day).length > 0
    : daysWindow(s, bookings, service.duration.days, day) !== null;
}

// Añade la reserva asignándole el primer puesto libre. Devuelve null si no hay hueco.
export function reserve(s: Schedule, bookings: Booking[], start: Date, end: Date): Booking[] | null {
  const bay = findFreeBay(s, bookings, start, end);
  if (bay === null) return null;
  return [...bookings, { bay, start, end }];
}
