// Datos del taller y catálogo de reparaciones.
// Los tiempos son orientativos: confírmalos con tu mecánico. Son los que usa el aforo.
import type { Service } from "./lib/capacity";

export const shop = {
  name: "Taller Mecánico", // PLACEHOLDER: nombre del taller
  whatsapp: "34600000000", // PLACEHOLDER: número con prefijo 34, sin +
  phone: "600 000 000", // PLACEHOLDER
  city: "Ripoll",
  address: "Calle y número del taller", // PLACEHOLDER: dirección real
  // Dirección para el mapa de Google. Vacío = sin mapa.
  mapQuery: "Ripoll, Girona",
  hours: {
    es: [
      ["Lunes a viernes", "8:30 – 19:00"],
      ["Sábado", "9:00 – 13:00"],
      ["Domingo", "Cerrado"],
    ],
    ca: [
      ["Dilluns a divendres", "8:30 – 19:00"],
      ["Dissabte", "9:00 – 13:00"],
      ["Diumenge", "Tancat"],
    ],
  },
};

// Opiniones reales de clientes. Añade aquí las reseñas que tengas (no inventar).
// Si la lista está vacía, la sección de opiniones no aparece.
export const reviews: { author: string; text: string; stars: 1 | 2 | 3 | 4 | 5 }[] = [];

const min = (minutes: number) => ({ kind: "minutes" as const, minutes });
const days = (n: number) => ({ kind: "days" as const, days: n });

export const services: Service[] = [
  { id: "aceite", category: "Mantenimiento", name: "Cambio de aceite y filtro", price: "Según vehículo", note: "45 min", duration: min(45),
    ca: { category: "Manteniment", name: "Canvi d’oli i filtre", note: "45 min" } },
  { id: "revision", category: "Mantenimiento", name: "Revisión completa (40 puntos)", price: "Presupuesto", note: "2 h", duration: min(120),
    ca: { category: "Manteniment", name: "Revisió completa (40 punts)", note: "2 h" } },
  { id: "filtros", category: "Mantenimiento", name: "Filtros de aire y habitáculo", price: "Presupuesto", note: "30 min", duration: min(30),
    ca: { category: "Manteniment", name: "Filtres d’aire i d’habitacle", note: "30 min" } },
  { id: "bateria", category: "Mantenimiento", name: "Cambio de batería", price: "Presupuesto", note: "20 min", duration: min(20),
    ca: { category: "Manteniment", name: "Canvi de bateria", note: "20 min" } },
  { id: "liquido-frenos", category: "Mantenimiento", name: "Cambio de líquido de frenos", price: "Presupuesto", note: "1 h", duration: min(60),
    ca: { category: "Manteniment", name: "Canvi de líquid de frens", note: "1 h" } },
  { id: "itv", category: "Mantenimiento", name: "Revisión previa a la ITV", price: "Presupuesto", note: "1 h", duration: min(60),
    ca: { category: "Manteniment", name: "Revisió prèvia a la ITV", note: "1 h" } },
  { id: "ruedas", category: "Neumáticos", name: "Cambio de ruedas (4)", price: "Presupuesto", note: "30 min", duration: min(30),
    ca: { category: "Pneumàtics", name: "Canvi de rodes (4)", note: "30 min" } },
  { id: "pinchazo", category: "Neumáticos", name: "Reparación de pinchazo", price: "Presupuesto", note: "20 min", duration: min(20),
    ca: { category: "Pneumàtics", name: "Reparació de punxada", note: "20 min" } },
  { id: "equilibrado", category: "Neumáticos", name: "Equilibrado y alineación", price: "Presupuesto", note: "1 h", duration: min(60),
    ca: { category: "Pneumàtics", name: "Equilibratge i alineació", note: "1 h" } },
  { id: "pastillas-delanteras", category: "Frenos", name: "Pastillas de freno delanteras", price: "Presupuesto", note: "1 h 30 min", duration: min(90),
    ca: { category: "Frens", name: "Pastilles de fre davanteres", note: "1 h 30 min" } },
  { id: "pastillas-discos-eje", category: "Frenos", name: "Pastillas y discos de un eje", price: "Presupuesto", note: "2 h 30 min", duration: min(150),
    ca: { category: "Frens", name: "Pastilles i discos d’un eix", note: "2 h 30 min" } },
  { id: "frenos-completos", category: "Frenos", name: "Pastillas y discos de los 4 frenos", price: "Presupuesto", note: "4 h", duration: min(240),
    ca: { category: "Frens", name: "Pastilles i discos de les 4 rodes", note: "4 h" } },
  { id: "amortiguadores", category: "Suspensión", name: "Cambio de amortiguadores (un eje)", price: "Presupuesto", note: "2 h 30 min", duration: min(150),
    ca: { category: "Suspensió", name: "Canvi d’amortidors (un eix)", note: "2 h 30 min" } },
  { id: "distribucion", category: "Motor", name: "Cambio de correa de distribución", price: "Presupuesto", note: "1 día laborable", duration: days(1),
    ca: { category: "Motor", name: "Canvi de corretja de distribució", note: "1 dia laborable" } },
  { id: "embrague", category: "Motor", name: "Cambio de embrague", price: "Presupuesto", note: "2 días laborables", duration: days(2),
    ca: { category: "Motor", name: "Canvi d’embragatge", note: "2 dies laborables" } },
  { id: "caja", category: "Motor", name: "Reparación de caja de cambios", price: "Presupuesto", note: "3 días laborables", duration: days(3),
    ca: { category: "Motor", name: "Reparació de caixa de canvis", note: "3 dies laborables" } },
  { id: "diagnostico", category: "Diagnóstico", name: "Diagnóstico electrónico", price: "Presupuesto", note: "1 h", duration: min(60),
    ca: { category: "Diagnosi", name: "Diagnosi electrònica", note: "1 h" } },
  { id: "electricidad", category: "Diagnóstico", name: "Revisión de luces y electricidad", price: "Presupuesto", note: "1 h", duration: min(60),
    ca: { category: "Diagnosi", name: "Revisió de llums i electricitat", note: "1 h" } },
  { id: "aire", category: "Climatización", name: "Recarga del aire acondicionado", price: "Presupuesto", note: "1 h", duration: min(60),
    ca: { category: "Climatització", name: "Recàrrega de l’aire condicionat", note: "1 h" } },
  { id: "chapa", category: "Chapa y pintura", name: "Reparación de chapa (abolladuras)", price: "Presupuesto", note: "2 días laborables", duration: days(2),
    ca: { category: "Xapa i pintura", name: "Reparació de xapa (abonys)", note: "2 dies laborables" } },
  { id: "pintura", category: "Chapa y pintura", name: "Pintura de una pieza", price: "Presupuesto", note: "3 días laborables", duration: days(3),
    ca: { category: "Xapa i pintura", name: "Pintura d’una peça", note: "3 dies laborables" } },
];
