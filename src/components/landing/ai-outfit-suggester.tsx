"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getPersonalizedOutfitSuggestions } from '@/ai/flows/personalized-outfit-suggestions';
import type { PersonalizedOutfitSuggestionsOutput } from '@/ai/flows/personalized-outfit-suggestions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { SectionHeading } from './section-heading';
import { Loader2, Wand2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  occasion: z.string().min(2, { message: 'Occasion must be at least 2 characters.' }),
  userStylePreferences: z.string().min(2, { message: 'Style preference must be at least 2 characters.' }),
  weather: z.string({ required_error: 'Please select a weather type.' }),
  availableClothingItems: z.string().min(10, { message: 'Please list some clothing items.' }),
});

export function AiOutfitSuggester() {
  const [suggestion, setSuggestion] = useState<PersonalizedOutfitSuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      occasion: '',
      userStylePreferences: '',
      availableClothingItems: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSuggestion(null);
    try {
      const result = await getPersonalizedOutfitSuggestions(values);
      setSuggestion(result);
    } catch (error) {
      console.error('Error getting outfit suggestion:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate an outfit suggestion. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="ai-suggester" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          title="Personalized AI Stylist"
          subtitle="Let our AI help you craft the perfect look for any situation."
        />
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <Wand2 className="w-6 h-6" />
                <span>Describe Your Needs</span>
              </CardTitle>
              <CardDescription>Fill out the details below to get a custom outfit suggestion.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="occasion"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Occasion</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Wedding, Casual brunch" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="userStylePreferences"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Style</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Minimalist, Bohemian" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                   <FormField
                      control={form.control}
                      name="weather"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Weather</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select weather conditions" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Sunny">Sunny</SelectItem>
                              <SelectItem value="Cloudy">Cloudy</SelectItem>
                              <SelectItem value="Rainy">Rainy</SelectItem>
                              <SelectItem value="Cold">Cold</SelectItem>
                              <SelectItem value="Warm">Warm</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  <FormField
                    control={form.control}
                    name="availableClothingItems"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>What's in your Vastra rental list?</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="e.g., black dress, white sneakers, denim jacket, gold hoops..."
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? (
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                    ) : (
                       <><Wand2 className="mr-2 h-4 w-4" /> Get Suggestion</>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <div className="min-h-[300px] flex items-center justify-center">
            {isLoading && (
               <div className="text-center text-muted-foreground">
                 <Loader2 className="w-12 h-12 animate-spin mx-auto text-primary" />
                 <p className="mt-4 text-lg">Our AI is styling your look...</p>
               </div>
            )}
            {suggestion && (
              <Card className="w-full bg-accent/30 border-primary/50 shadow-lg animate-fade-in">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-headline">
                    <Sparkles className="w-6 h-6 text-primary" />
                    <span>Your Personalized Outfit</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-lg">Suggestion:</h4>
                    <p>{suggestion.outfitSuggestion}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Reasoning:</h4>
                    <p className="text-muted-foreground">{suggestion.reasoning}</p>
                  </div>
                </CardContent>
              </Card>
            )}
             {!isLoading && !suggestion && (
                <div className="text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
                  <Wand2 className="w-12 h-12 mx-auto" />
                  <p className="mt-4 text-lg">Your outfit suggestion will appear here.</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
