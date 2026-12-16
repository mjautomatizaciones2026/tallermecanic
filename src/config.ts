// Datos del taller y servicios. Sustituir los valores marcados como PLACEHOLDER.
// La duración de cada servicio es la que usa el control de aforo (src/lib/capacity.ts).
import type { Service } from "./lib/capacity";

export const shop = {
  name: "Taller Mecánico", // PLACEHOLDER: nombre del taller
  whatsapp: "34600000000", // PLACEHOLDER: número con prefijo 34, sin +
  phone: "600 000 000", // PLACEHOLDER
  address: "Polígono Industrial, nave 0", // PLACEHOLDER
  hours: "Lun–Vie 8:30–19:00 · Sáb 9:00–13:00 · Dom cerrado", // mantener igual que schedule
};

export const services: Service[] = [
  { id: "ruedas", name: "Cambio de ruedas", price: "Desde 45 €", note: "Unos 30 min", duration: { kind: "minutes", minutes: 30 } },
  { id: "diagnostico", name: "Diagnóstico electrónico", price: "35 €", note: "Unos 60 min", duration: { kind: "minutes", minutes: 60 } },
  { id: "revision", name: "Revisión completa", price: "89 €", note: "Unas 2 horas", duration: { kind: "minutes", minutes: 120 } },
  { id: "reparacion", name: "Reparación con piezas", price: "Presupuesto", note: "Varios días laborables", duration: { kind: "days", days: 3 } },
];
