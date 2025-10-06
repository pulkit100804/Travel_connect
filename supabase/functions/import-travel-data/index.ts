import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface TravelRecord {
  id: number;
  airline: string;
  flight_origin: string;
  flight_destination: string;
  departure_time: string;
  arrival_time: string;
  flight_duration: string;
  stops: string;
  flight_price: number;
  travel_date: string;
  flight_rating: number;
  hotel_name: string;
  hotel_price_per_night: number;
  hotel_rating: number;
  hotel_amenities: string;
  package_name: string;
  package_days: number;
  package_price: number;
  package_includes: string;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    console.log('Starting CSV import...');

    // Fetch the CSV file
    const csvUrl = `${supabaseUrl.replace('.supabase.co', '')}/storage/v1/object/public/travel_combined_dataset.csv`;
    
    // Read CSV from the deployed app
    const baseUrl = req.headers.get('origin') || 'http://localhost:5173';
    const response = await fetch(`${baseUrl}/travel_combined_dataset.csv`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch CSV: ${response.statusText}`);
    }

    const csvText = await response.text();
    const lines = csvText.trim().split('\n');
    
    // Skip header row
    const dataLines = lines.slice(1);
    
    console.log(`Processing ${dataLines.length} records...`);

    // Parse CSV and prepare records
    const records: TravelRecord[] = [];
    
    for (const line of dataLines) {
      // Simple CSV parsing (handles basic cases)
      const values = line.split(',');
      
      if (values.length >= 19) {
        records.push({
          id: parseInt(values[0]),
          airline: values[1],
          flight_origin: values[2],
          flight_destination: values[3],
          departure_time: values[4],
          arrival_time: values[5],
          flight_duration: values[6],
          stops: values[7],
          flight_price: parseInt(values[8]),
          travel_date: values[9],
          flight_rating: parseFloat(values[10]),
          hotel_name: values[11],
          hotel_price_per_night: parseInt(values[12]),
          hotel_rating: parseFloat(values[13]),
          hotel_amenities: values[14],
          package_name: values[15],
          package_days: parseInt(values[16]),
          package_price: parseInt(values[17]),
          package_includes: values[18],
        });
      }
    }

    console.log(`Parsed ${records.length} records, starting batch insert...`);

    // Insert in batches of 100
    const batchSize = 100;
    let inserted = 0;
    
    for (let i = 0; i < records.length; i += batchSize) {
      const batch = records.slice(i, i + batchSize);
      
      const { error } = await supabase
        .from('travel_listings')
        .insert(batch);

      if (error) {
        console.error(`Error inserting batch at index ${i}:`, error);
        throw error;
      }
      
      inserted += batch.length;
      console.log(`Inserted ${inserted}/${records.length} records`);
    }

    console.log('Import completed successfully!');

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: `Successfully imported ${inserted} travel records`,
        total: inserted
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Import error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: errorMessage 
      }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});