import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Loader2, Upload, CheckCircle2 } from 'lucide-react';

const ImportData = () => {
  const [isImporting, setIsImporting] = useState(false);
  const [importComplete, setImportComplete] = useState(false);
  const { toast } = useToast();

  const handleImport = async () => {
    setIsImporting(true);
    setImportComplete(false);

    try {
      const { data, error } = await supabase.functions.invoke('import-travel-data');

      if (error) throw error;

      console.log('Import response:', data);

      setImportComplete(true);
      toast({
        title: 'Import Successful!',
        description: `${data.total} travel listings have been imported to the database.`,
      });
    } catch (error: any) {
      console.error('Import error:', error);
      toast({
        title: 'Import Failed',
        description: error.message || 'Failed to import data. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted p-8">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Import Travel Data</CardTitle>
            <CardDescription>
              Import 1,500 travel listings from CSV into the database
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-muted p-4 rounded-lg">
              <h3 className="font-semibold mb-2">What will be imported:</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li>Flight information (airlines, routes, prices)</li>
                <li>Hotel details (names, prices, ratings)</li>
                <li>Package information (types, durations, prices)</li>
                <li>1,500 total records</li>
              </ul>
            </div>

            <Button
              onClick={handleImport}
              disabled={isImporting || importComplete}
              className="w-full"
              size="lg"
            >
              {isImporting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Importing...
                </>
              ) : importComplete ? (
                <>
                  <CheckCircle2 className="mr-2 h-5 w-5" />
                  Import Complete
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-5 w-5" />
                  Start Import
                </>
              )}
            </Button>

            {importComplete && (
              <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 p-4 rounded-lg">
                <p className="text-green-800 dark:text-green-200 text-center font-medium">
                  ✓ All data has been successfully imported to the database
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ImportData;