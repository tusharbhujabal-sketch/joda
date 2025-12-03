"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { SectionHeading } from './section-heading';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { useFirestore } from '@/firebase';
import { collection } from 'firebase/firestore';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  willingToPay: z.enum(['yes', 'no'], {
    required_error: 'You need to select an option.',
  }),
});

export function EarlyAccessForm() {
  const { toast } = useToast();
  const firestore = useFirestore();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (firestore) {
      const waitlistCollection = collection(firestore, 'waitlist_entries');
      addDocumentNonBlocking(waitlistCollection, {
        ...values,
        timestamp: new Date(),
      });
    }
    
    console.log(values);
    window.open('https://forms.gle/5b1RDdDCAnhaPZtV6', '_blank');
    toast({
      title: 'Thank you for signing up!',
      description: "Your spot on the waitlist is saved. We're redirecting you to a quick survey.",
    });
    form.reset();
  }

  return (
    <section id="early-access" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          title="Get Early Access"
          subtitle="Be the first to experience Joda. Join our waitlist for exclusive updates."
        />
        <div className="flex justify-center">
          <Card className="w-full max-w-lg shadow-lg bg-card/80 backdrop-blur-md border border-white/20">
            <CardHeader>
              <CardTitle className="font-headline text-center">Join the Waitlist</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your Name" {...field} className="bg-white/10 border-white/20 placeholder:text-white/60"/>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="your.email@example.com" {...field} className="bg-white/10 border-white/20 placeholder:text-white/60" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="willingToPay"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>
                          Would you be willing to pay ₹500 to join the waitlist and get 30% OFF on launch?
                        </FormLabel>
                        <p className="text-sm text-muted-foreground">
                          💡 You don't have to pay now - this helps us understand serious buyers.
                        </p>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="grid grid-cols-1 gap-4 pt-2"
                          >
                            <FormItem>
                              <FormControl>
                                <RadioGroupItem value="yes" id="willing-yes" className="sr-only" />
                              </FormControl>
                              <FormLabel
                                htmlFor="willing-yes"
                                className={cn(
                                  "flex flex-col p-4 rounded-lg border-2 cursor-pointer transition-colors",
                                  "hover:border-accent",
                                  field.value === 'yes' ? "border-accent bg-accent/10" : "border-border"
                                )}
                              >
                                <span className="font-semibold">Yes, I'm willing to pay ₹500</span>
                                <span className="text-sm text-muted-foreground mt-1">Get 30% OFF (Save ₹4,500) + Priority Access</span>
                              </FormLabel>
                            </FormItem>
                            <FormItem>
                              <FormControl>
                                <RadioGroupItem value="no" id="willing-no" className="sr-only" />
                              </FormControl>
                              <FormLabel
                                htmlFor="willing-no"
                                className={cn(
                                  "flex flex-col p-4 rounded-lg border-2 cursor-pointer transition-colors",
                                  "hover:border-accent",
                                  field.value === 'no' ? "border-accent bg-accent/10" : "border-border"
                                )}
                              >
                                <span className="font-semibold">No, I prefer to wait</span>
                                <span className="text-sm text-muted-foreground mt-1">Join free waitlist (Regular pricing on launch)</span>
                              </FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" size="lg">
                    Join Waitlist
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    By joining, you agree to receive updates about Joda. Unsubscribe anytime.
                  </p>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
