-- Create travel_listings table
CREATE TABLE public.travel_listings (
  id INTEGER PRIMARY KEY,
  airline TEXT NOT NULL,
  flight_origin TEXT NOT NULL,
  flight_destination TEXT NOT NULL,
  departure_time TEXT NOT NULL,
  arrival_time TEXT NOT NULL,
  flight_duration TEXT NOT NULL,
  stops TEXT NOT NULL,
  flight_price INTEGER NOT NULL,
  travel_date DATE NOT NULL,
  flight_rating DECIMAL(2,1),
  hotel_name TEXT NOT NULL,
  hotel_price_per_night INTEGER NOT NULL,
  hotel_rating DECIMAL(2,1),
  hotel_amenities TEXT,
  package_name TEXT NOT NULL,
  package_days INTEGER NOT NULL,
  package_price INTEGER NOT NULL,
  package_includes TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.travel_listings ENABLE ROW LEVEL SECURITY;

-- Allow public read access for travel listings
CREATE POLICY "Allow public read access"
  ON public.travel_listings
  FOR SELECT
  TO public
  USING (true);

-- Create index for better search performance
CREATE INDEX idx_travel_listings_origin ON public.travel_listings(flight_origin);
CREATE INDEX idx_travel_listings_destination ON public.travel_listings(flight_destination);
CREATE INDEX idx_travel_listings_date ON public.travel_listings(travel_date);