'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getSuggestionsAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Wand2, Loader2 } from 'lucide-react';
import type { PersonalizedStyleSuggestionsOutput } from '@/ai/flows/personalized-style-suggestions';

const FormSchema = z.object({
  browsingHistory: z.string().min(10, 'Please provide some browsing history.'),
  preferences: z.string().min(10, 'Please provide some preferences.'),
  currentTrends: z.string().optional(),
});

export function StyleSuggestions() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PersonalizedStyleSuggestionsOutput | null>(null);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      browsingHistory: "Viewed: Ethereal Rose Gown, Classic Noir Dress, Ivory Silk Blouse. Spent time on 'Dresses' and 'Tops' categories.",
      preferences: "Loves silk and chiffon fabrics, prefers muted colors like rose and ivory. Size M. Looking for elegant evening wear.",
      currentTrends: "Puffy sleeves, sustainable fabrics, pastel colors.",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setLoading(true);
    setResult(null);
    const aiResult = await getSuggestionsAction(data);
    setResult(aiResult);
    setLoading(false);
  }

  return (
    <div className="container">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">AI-Powered Style Suggestions</h2>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          Let our AI stylist find the perfect outfits for you based on your unique taste.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Card>
          <CardContent className="p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="browsingHistory"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Browsing History (example)</FormLabel>
                      <FormControl>
                        <Textarea rows={4} placeholder="e.g., Viewed floral dresses, black tops..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="preferences"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Preferences</FormLabel>
                      <FormControl>
                        <Textarea rows={4} placeholder="e.g., Prefers cotton, size L, dislikes bright colors..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="currentTrends"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Trends (optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 90s fashion, oversized blazers..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Wand2 className="mr-2 h-4 w-4" />
                  )}
                  Get Suggestions
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        <Card className="min-h-[400px] flex flex-col">
          <CardContent className="p-6 flex-grow flex flex-col">
            <h3 className="text-xl font-semibold mb-4 font-headline">Your Personalized Suggestions</h3>
            {loading && (
              <div className="flex-grow flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            )}
            {result && (
              <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap">
                {result.suggestions}
              </div>
            )}
            {!loading && !result && (
              <div className="flex-grow flex flex-col items-center justify-center text-center text-muted-foreground">
                <Wand2 className="h-12 w-12 mb-4" />
                <p>Your style suggestions will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
