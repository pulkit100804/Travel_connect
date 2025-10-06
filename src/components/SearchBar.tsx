import { useState } from "react";
import { Search, Calendar, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface SearchBarProps {
  from: string;
  to: string;
  date: string;
  onChangeFrom: (v: string) => void;
  onChangeTo: (v: string) => void;
  onChangeDate: (v: string) => void;
  onSearch?: () => void;
}

export const SearchBar = ({ from, to, date, onChangeFrom, onChangeTo, onChangeDate, onSearch }: SearchBarProps) => {
  const [searchType, setSearchType] = useState("flights");

  return (
    <div className="w-full max-w-5xl mx-auto">
      <Tabs value={searchType} onValueChange={setSearchType} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value="flights">Flights</TabsTrigger>
          <TabsTrigger value="hotels">Hotels</TabsTrigger>
          <TabsTrigger value="packages">Packages</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="bg-card rounded-lg shadow-card p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative">
            <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="From"
              className="pl-10"
              value={from}
              onChange={(e) => onChangeFrom(e.target.value)}
            />
          </div>

          <div className="relative">
            <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="To"
              className="pl-10"
              value={to}
              onChange={(e) => onChangeTo(e.target.value)}
            />
          </div>

          <div className="relative">
            <Calendar className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input
              type="date"
              className="pl-10"
              value={date}
              onChange={(e) => onChangeDate(e.target.value)}
            />
          </div>

          <div className="relative">
            <Users className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Passengers"
              className="pl-10"
              defaultValue="1"
            />
          </div>
        </div>

        <Button variant="hero" size="lg" className="w-full mt-6" onClick={() => onSearch && onSearch()}>
          <Search className="mr-2 h-5 w-5" />
          Search {searchType}
        </Button>
      </div>
    </div>
  );
};
