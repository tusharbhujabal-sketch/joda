import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { SectionHeading } from '@/components/landing/section-heading';
import { Search, CalendarDays, Undo2 } from 'lucide-react';

const steps = [
  {
    icon: <Search className="w-8 h-8 text-primary" />,
    title: '1. Browse',
    description: 'Discover unique outfits shared by people near you.',
  },
  {
    icon: <CalendarDays className="w-8 h-8 text-primary" />,
    title: '2. Rent & Wear',
    description: 'Book for the dates you need—easy, secure, and affordable.',
  },
  {
    icon: <Undo2 className="w-8 h-8 text-primary" />,
    title: '3. Return',
    description: 'Simple returns with reminders and in-app tracking.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          title="How It Works"
          subtitle="Renting your next favorite outfit is as easy as 1, 2, 3."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="items-center p-6">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  {step.icon}
                </div>
                <CardTitle className="font-headline">{step.title}</CardTitle>
                <CardDescription className="text-base mt-2">{step.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
