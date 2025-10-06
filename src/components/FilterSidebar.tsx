import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface FilterSidebarProps {
  priceRange: [number, number];
  onChangePriceRange: (v: [number, number]) => void;
  selectedStops: string[];
  onToggleStop: (stop: string) => void;
  selectedAirlines: string[];
  onToggleAirline: (airline: string) => void;
}

export const FilterSidebar = ({
  priceRange,
  onChangePriceRange,
  selectedStops,
  onToggleStop,
  selectedAirlines,
  onToggleAirline,
}: FilterSidebarProps) => {
  return (
    <div className="bg-card rounded-lg shadow-card p-6 space-y-6">
      <div>
        <h3 className="font-semibold text-lg mb-4">Filters</h3>
      </div>

      <Separator />

      <div>
        <Label className="text-base font-semibold mb-3 block">Price Range</Label>
        <div className="space-y-4">
          <Slider
            value={priceRange}
            onValueChange={(v) => onChangePriceRange([v[0] as number, v[1] as number])}
            max={2000}
            step={50}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <Label className="text-base font-semibold mb-3 block">Stops</Label>
        <div className="space-y-3">
          {["Direct", "1 Stop", "2+ Stops"].map((stop) => (
            <div key={stop} className="flex items-center space-x-2">
              <Checkbox id={stop} checked={selectedStops.includes(stop)} onCheckedChange={() => onToggleStop(stop)} />
              <Label htmlFor={stop} className="cursor-pointer">{stop}</Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <Label className="text-base font-semibold mb-3 block">Airlines</Label>
        <div className="space-y-3">
          {["Delta Airlines", "United Airlines", "American Airlines", "Southwest"].map((airline) => (
            <div key={airline} className="flex items-center space-x-2">
              <Checkbox id={airline} checked={selectedAirlines.includes(airline)} onCheckedChange={() => onToggleAirline(airline)} />
              <Label htmlFor={airline} className="cursor-pointer">{airline}</Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
