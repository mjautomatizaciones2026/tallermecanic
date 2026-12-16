import { supabase } from "../supabase";
import type { Booking } from "./capacity";

export type BookingRow = {
  id: string;
  service_id: string;
  service_name: string;
  starts_at: string;
  ends_at: string;
  bay: number;
  customer_name: string;
  customer_phone: string;
  vehicle_brand: string;
  vehicle_model: string;
  plate: string;
  ficha_path: string;
  status: "pendiente" | "confirmada" | "lista" | "cancelada";
};

// Huecos ocupados (sin datos personales), para calcular el aforo en la web pública.
export async function fetchBusy(): Promise<Booking[]> {
  const { data, error } = await supabase
    .from("busy_slots")
    .select("bay, starts_at, ends_at")
    .gte("ends_at", new Date().toISOString());
  if (error) throw error;
  return (data ?? []).map((r) => ({ bay: r.bay, start: new Date(r.starts_at), end: new Date(r.ends_at) }));
}

export async function uploadFicha(id: string, file: File): Promise<string> {
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const path = `${id}.${ext}`;
  const { error } = await supabase.storage.from("fichas").upload(path, file, {
    contentType: file.type || "image/jpeg",
    upsert: false,
  });
  if (error) throw error;
  return path;
}

export async function createBooking(row: Omit<BookingRow, "status"> & { privacy_accepted: true }) {
  const { error } = await supabase.from("bookings").insert({ ...row, status: "pendiente" });
  if (error) throw error;
}
