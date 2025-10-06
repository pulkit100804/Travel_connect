import { Plane, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Flight } from "@/types/flight";

interface FlightCardProps {
  flight: Flight;
  featured?: boolean;
}

export const FlightCard = ({
  flight,
  featured = false,
}: FlightCardProps) => {
  const airline = flight.airline;
  const from = flight.flight_origin;
  const to = flight.flight_destination;
  const departureTime = flight.departure_time;
  const arrivalTime = flight.arrival_time;
  const duration = flight.flight_duration;
  const price = flight.flight_price;
  const stops = flight.stops;
  return (
    <div className={`bg-card rounded-lg shadow-card hover:shadow-elevated transition-all duration-300 p-6 ${featured ? "border-2 border-primary" : ""}`}>
      {featured && (
        <Badge className="mb-4 bg-primary text-primary-foreground">Best Value</Badge>
      )}
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Plane className="h-5 w-5 text-primary" />
          <span className="font-semibold text-lg">{airline}</span>
        </div>
        <span className="text-2xl font-bold text-primary">${price}</span>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div>
          <p className="text-sm text-muted-foreground">{from}</p>
          <p className="text-xl font-bold">{departureTime}</p>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{duration}</span>
          </div>
          <div className="border-t-2 border-dashed border-muted"></div>
          <p className="text-xs text-muted-foreground mt-1">
            {stops === "0" || stops.toLowerCase() === "direct" ? "Direct" : stops}
          </p>
        </div>

        <div className="text-right">
          <p className="text-sm text-muted-foreground">{to}</p>
          <p className="text-xl font-bold">{arrivalTime}</p>
        </div>
      </div>

      <Button className="w-full" variant={featured ? "hero" : "default"}>
        Select Flight
      </Button>
    </div>
  );
};
