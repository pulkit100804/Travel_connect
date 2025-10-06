import { supabase } from "@/integrations/supabase/client";
import type { Flight } from "@/types/flight";

function normalizeDate(value: string | null | undefined): string {
  if (!value) return "";
  const v = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v; // yyyy-mm-dd
  const m = v.match(/^(\d{2})[\/-](\d{2})[\/-](\d{4})$/); // dd-mm-yyyy or dd/mm/yyyy
  if (m) return `${m[3]}-${m[2]}-${m[1]}`;
  const d = new Date(v);
  if (!isNaN(d.getTime())) {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }
  return v;
}

function normalizeStops(value: string | null | undefined): string {
  const raw = String(value ?? "").trim();
  if (raw === "" || raw === "0" || /direct/i.test(raw)) return "Direct";
  if (raw === "1" || /1\s*stop/i.test(raw)) return "1 Stop";
  if (/2|3|\+/.test(raw) || /stops/i.test(raw)) return /1\s*stop/i.test(raw) ? "1 Stop" : "2+ Stops";
  return raw;
}

function normalizeFlight(row: any): Flight {
  return {
    id: Number(row.id ?? 0),
    airline: row.airline ?? "",
    flight_origin: String(row.flight_origin ?? "").trim(),
    flight_destination: String(row.flight_destination ?? "").trim(),
    departure_time: String(row.departure_time ?? "").trim(),
    arrival_time: String(row.arrival_time ?? "").trim(),
    flight_duration: String(row.flight_duration ?? "").trim(),
    stops: normalizeStops(row.stops),
    flight_price: Number(row.flight_price ?? 0),
    travel_date: normalizeDate(row.travel_date ?? ""),
    flight_rating: Number(row.flight_rating ?? 0),
    hotel_name: String(row.hotel_name ?? "").trim(),
    hotel_price_per_night: Number(row.hotel_price_per_night ?? 0),
    hotel_rating: Number(row.hotel_rating ?? 0),
    hotel_amenities: String(row.hotel_amenities ?? "").trim(),
    package_name: String(row.package_name ?? "").trim(),
    package_days: Number(row.package_days ?? 0),
    package_price: Number(row.package_price ?? 0),
    package_includes: String(row.package_includes ?? "").trim(),
    date: normalizeDate(row.date ?? ""),
  };
}

export async function fetchFlights(): Promise<Flight[]> {
  const { data, error } = await supabase.from("Flight").select("*");
  if (error) {
    console.error("Error fetching flights:", error);
    throw error;
  }
  const rows = (data as unknown as any[]) ?? [];
  const normalized = rows.map(normalizeFlight);
  // eslint-disable-next-line no-console
  console.log(`Fetched ${rows.length} flights, normalized to ${normalized.length}`);
  return normalized;
}


