// Datos del taller y catálogo de reparaciones.
// Los tiempos son orientativos: confírmalos con tu mecánico. Son los que usa el aforo.
import type { Service } from "./lib/capacity";

export const shop = {
  name: "Taller Mecánico", // PLACEHOLDER: nombre del taller
  whatsapp: "34600000000", // PLACEHOLDER: número con prefijo 34, sin +
  phone: "600 000 000", // PLACEHOLDER
  address: "Calle y número del taller", // PLACEHOLDER: dirección real
  city: "Ciudad", // PLACEHOLDER
  // Dirección exacta para el mapa de Google (ej. "Calle Mayor 1, 08500 Vic"). Vacío = sin mapa.
  mapQuery: "",
  hours: [
    ["Lunes a viernes", "8:30 – 19:00"],
    ["Sábado", "9:00 – 13:00"],
    ["Domingo", "Cerrado"],
  ] as const,
};

// Opiniones reales de clientes. Añade aquí las reseñas que tengas (no inventar).
// Si la lista está vacía, la sección de opiniones no aparece.
export const reviews: { author: string; text: string; stars: 1 | 2 | 3 | 4 | 5 }[] = [];

const min = (minutes: number) => ({ kind: "minutes" as const, minutes });
const days = (n: number) => ({ kind: "days" as const, days: n });

export const services: Service[] = [
  // Mantenimiento
  { id: "aceite", category: "Mantenimiento", name: "Cambio de aceite y filtro", price: "Según vehículo", note: "45 min", duration: min(45) },
  { id: "revision", category: "Mantenimiento", name: "Revisión completa (40 puntos)", price: "Presupuesto", note: "2 h", duration: min(120) },
  { id: "filtros", category: "Mantenimiento", name: "Filtros de aire y habitáculo", price: "Presupuesto", note: "30 min", duration: min(30) },
  { id: "bateria", category: "Mantenimiento", name: "Cambio de batería", price: "Presupuesto", note: "20 min", duration: min(20) },
  { id: "liquido-frenos", category: "Mantenimiento", name: "Cambio de líquido de frenos", price: "Presupuesto", note: "1 h", duration: min(60) },
  { id: "itv", category: "Mantenimiento", name: "Revisión previa a la ITV", price: "Presupuesto", note: "1 h", duration: min(60) },
  // Neumáticos
  { id: "ruedas", category: "Neumáticos", name: "Cambio de ruedas (4)", price: "Presupuesto", note: "30 min", duration: min(30) },
  { id: "pinchazo", category: "Neumáticos", name: "Reparación de pinchazo", price: "Presupuesto", note: "20 min", duration: min(20) },
  { id: "equilibrado", category: "Neumáticos", name: "Equilibrado y alineación", price: "Presupuesto", note: "1 h", duration: min(60) },
  // Frenos
  { id: "pastillas-delanteras", category: "Frenos", name: "Pastillas de freno delanteras", price: "Presupuesto", note: "1 h 30 min", duration: min(90) },
  { id: "pastillas-discos-eje", category: "Frenos", name: "Pastillas y discos de un eje", price: "Presupuesto", note: "2 h 30 min", duration: min(150) },
  { id: "frenos-completos", category: "Frenos", name: "Pastillas y discos de los 4 frenos", price: "Presupuesto", note: "4 h", duration: min(240) },
  // Suspensión y motor
  { id: "amortiguadores", category: "Suspensión", name: "Cambio de amortiguadores (un eje)", price: "Presupuesto", note: "2 h 30 min", duration: min(150) },
  { id: "distribucion", category: "Motor", name: "Cambio de correa de distribución", price: "Presupuesto", note: "1 día laborable", duration: days(1) },
  { id: "embrague", category: "Motor", name: "Cambio de embrague", price: "Presupuesto", note: "2 días laborables", duration: days(2) },
  { id: "caja", category: "Motor", name: "Reparación de caja de cambios", price: "Presupuesto", note: "3 días laborables", duration: days(3) },
  // Diagnóstico y electricidad
  { id: "diagnostico", category: "Diagnóstico", name: "Diagnóstico electrónico", price: "Presupuesto", note: "1 h", duration: min(60) },
  { id: "electricidad", category: "Diagnóstico", name: "Revisión de luces y electricidad", price: "Presupuesto", note: "1 h", duration: min(60) },
  // Climatización
  { id: "aire", category: "Climatización", name: "Recarga del aire acondicionado", price: "Presupuesto", note: "1 h", duration: min(60) },
  // Chapa y pintura
  { id: "chapa", category: "Chapa y pintura", name: "Reparación de chapa (abolladuras)", price: "Presupuesto", note: "2 días laborables", duration: days(2) },
  { id: "pintura", category: "Chapa y pintura", name: "Pintura de una pieza", price: "Presupuesto", note: "3 días laborables", duration: days(3) },
];
