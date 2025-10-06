import { useEffect, useMemo, useRef, useState } from "react";
import { SearchBar } from "@/components/SearchBar";
import { FlightCard } from "@/components/FlightCard";
import { FilterSidebar } from "@/components/FilterSidebar";
import { Plane } from "lucide-react";
import heroImage from "@/assets/hero-travel.jpg";
import type { Flight } from "@/types/flight";
import { fetchFlights } from "@/lib/flights";

const Index = () => {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Search state
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  // Filter state
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [selectedStops, setSelectedStops] = useState<string[]>([]);
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchFlights();
        setFlights(data);
      } catch (e: any) {
        setError(e.message ?? "Failed to load flights");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filteredFlights = useMemo(() => {
    const normalizeToYMD = (value: string | undefined | null): string => {
      if (!value) return "";
      const v = value.trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
      const m = v.match(/^(\d{2})[\/-](\d{2})[\/-](\d{4})$/);
      if (m) return `${m[3]}-${m[2]}-${m[1]}`;
      const d = new Date(v);
      if (!isNaN(d.getTime())) {
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const dd = String(d.getDate()).padStart(2, "0");
        return `${yyyy}-${mm}-${dd}`;
      }
      return v;
    };
    const selectedYMD = normalizeToYMD(date);
    const selectedDMYDash = selectedYMD ? `${selectedYMD.slice(8,10)}-${selectedYMD.slice(5,7)}-${selectedYMD.slice(0,4)}` : "";
    const selectedDMYSlash = selectedYMD ? `${selectedYMD.slice(8,10)}/${selectedYMD.slice(5,7)}/${selectedYMD.slice(0,4)}` : "";
    const isFiniteNum = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n);

    const result = flights.filter((f) => {
      const priceOk = !isFiniteNum(f.flight_price) ? true : (f.flight_price >= priceRange[0] && f.flight_price <= priceRange[1]);
      const stopsOk = selectedStops.length === 0 || selectedStops.some((s) => String(f.stops || "").toLowerCase() === s.toLowerCase());
      const airlineOk = selectedAirlines.length === 0 || selectedAirlines.includes(f.airline);
      const fromQuery = from.trim().toUpperCase();
      const toQuery = to.trim().toUpperCase();
      const origin = f.flight_origin.trim().toUpperCase();
      const dest = f.flight_destination.trim().toUpperCase();
      const fromOk = fromQuery ? (fromQuery.length === 3 ? origin === fromQuery : origin.includes(fromQuery)) : true;
      const toOk = toQuery ? (toQuery.length === 3 ? dest === toQuery : dest.includes(toQuery)) : true;
      // Prefer canonical `date` column for filtering; fall back to `travel_date` if missing
      const fRaw = (f.date || f.travel_date || "").trim();
      const fDate = normalizeToYMD(fRaw);
      const dateOk = selectedYMD ? (
        fDate === selectedYMD ||
        fRaw === selectedDMYDash ||
        fRaw === selectedDMYSlash ||
        fRaw.startsWith(selectedYMD)
      ) : true;
      return priceOk && stopsOk && airlineOk && fromOk && toOk && dateOk;
    });

    // eslint-disable-next-line no-console
    console.log("Filter inputs:", { from, to, date: selectedYMD, priceRange, selectedStops, selectedAirlines, before: flights.length, after: result.length });
    return result;
  }, [flights, priceRange, selectedStops, selectedAirlines, from, to, date]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${heroImage})`,
          }}
        />
        <div className="relative z-10 text-center px-4 mb-8">
          <div className="flex items-center justify-center mb-4">
            <Plane className="h-12 w-12 text-white mr-3" />
            <h1 className="text-5xl md:text-6xl font-bold text-white">TravelCompare</h1>
          </div>
          <p className="text-xl text-white/90 mb-8">Find the best deals on flights, hotels, and packages</p>
        </div>
      </section>

      {/* Search Bar */}
      <section className="relative -mt-24 z-20 px-4">
        <SearchBar 
          from={from}
          to={to}
          date={date}
          onChangeFrom={setFrom}
          onChangeTo={setTo}
          onChangeDate={setDate}
          onSearch={() => {
            // filters are live; clicking just scrolls to results for feedback
            resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        />
      </section>

      {/* Results Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="mb-6">
          <h2 className="text-3xl font-bold">Available Flights</h2>
          <p className="text-muted-foreground">{loading ? "Fetching flights..." : `Showing ${filteredFlights.length} results`}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters */}
          <aside className="lg:col-span-1">
            <FilterSidebar 
              priceRange={priceRange}
              onChangePriceRange={setPriceRange}
              selectedStops={selectedStops}
              onToggleStop={(s) => setSelectedStops((prev) => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])}
              selectedAirlines={selectedAirlines}
              onToggleAirline={(a) => setSelectedAirlines((prev) => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a])}
            />
          </aside>

          {/* Flight Results */}
          <div className="lg:col-span-3 space-y-4" ref={resultsRef}>
            {error && <div className="text-destructive">{error}</div>}
            {loading && <div className="text-muted-foreground">Fetching flights...</div>}
            {!loading && filteredFlights.length === 0 && (
              <div className="text-muted-foreground bg-muted/30 border border-border rounded-md p-6">
                No flights found. Check your filters, From/To/Date, or data import.
              </div>
            )}
            {!loading && filteredFlights.length > 0 && filteredFlights.map((flight) => (
              <FlightCard key={flight.id} flight={flight} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground">
            <p className="mb-2">© 2024 TravelCompare. All rights reserved.</p>
            <p className="text-sm">Compare prices from top airlines and hotels worldwide</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
