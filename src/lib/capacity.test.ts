import { describe, expect, it } from "vitest";
import {
  daysWindow,
  findFreeBay,
  isDayAvailable,
  minuteSlots,
  reserve,
  schedule,
  type Booking,
  type Schedule,
} from "./capacity";

const monday = new Date(2026, 11, 21); // lunes 21 dic 2026
const sunday = new Date(2026, 11, 20);
const tuesday = new Date(2026, 11, 22);
const at = (d: Date, h: number, m = 0) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m);

describe("minuteSlots", () => {
  it("no ofrece huecos los domingos", () => {
    expect(minuteSlots(schedule, [], 30, sunday)).toEqual([]);
  });

  it("un cambio de ruedas de 30 min tiene 21 huecos en un día libre (8:30 a 19:00)", () => {
    const slots = minuteSlots(schedule, [], 30, monday);
    expect(slots).toHaveLength(21);
    expect(slots[0]).toEqual(at(monday, 8, 30));
    expect(slots[slots.length - 1]).toEqual(at(monday, 18, 30));
  });

  it("con dos puestos ocupados a las 8:30, ese hueco desaparece y 9:00 sigue libre", () => {
    const bookings: Booking[] = [
      { bay: 0, start: at(monday, 8, 30), end: at(monday, 9, 0) },
      { bay: 1, start: at(monday, 8, 30), end: at(monday, 9, 0) },
    ];
    const slots = minuteSlots(schedule, bookings, 30, monday);
    expect(slots[0]).toEqual(at(monday, 9, 0));
  });

  it("una reserva de 2 horas no deja hueco que cruce el cierre", () => {
    const slots = minuteSlots(schedule, [], 120, monday);
    expect(slots[slots.length - 1]).toEqual(at(monday, 17, 0));
  });
});

describe("reparaciones de varios días", () => {
  const oneBay: Schedule = { ...schedule, bays: 1 };

  it("una reparación de 3 días ocupa el puesto desde el lunes a apertura hasta el miércoles al cierre", () => {
    const w = daysWindow(oneBay, [], 3, monday);
    expect(w).toEqual({ start: at(monday, 8, 30), end: at(new Date(2026, 11, 23), 19, 0) });
  });

  it("no se puede empezar el lunes si el martes el único puesto ya está reservado", () => {
    const bookings: Booking[] = [{ bay: 0, start: at(tuesday, 8, 30), end: at(tuesday, 19, 0) }];
    expect(daysWindow(oneBay, bookings, 3, monday)).toBeNull();
    expect(isDayAvailable(oneBay, bookings, { id: "r", category: "x", name: "", price: "", note: "", duration: { kind: "days", days: 3 } }, monday)).toBe(false);
  });

  it("el sábado cuenta como día laborable con su horario corto", () => {
    const saturday = new Date(2026, 11, 26);
    const w = daysWindow(oneBay, [], 2, saturday);
    expect(w).toEqual({ start: at(saturday, 9, 0), end: at(new Date(2026, 11, 28), 19, 0) });
  });
});

describe("reserve", () => {
  it("asigna el primer puesto libre y rechaza cuando no queda ninguno", () => {
    const start = at(monday, 10, 0);
    const end = at(monday, 11, 0);
    const first = reserve(schedule, [], start, end);
    expect(first).not.toBeNull();
    expect(first![0].bay).toBe(0);
    const second = reserve(schedule, first!, start, end);
    expect(second![1].bay).toBe(1);
    expect(reserve(schedule, second!, start, end)).toBeNull();
    expect(findFreeBay(schedule, second!, start, end)).toBeNull();
  });
});
