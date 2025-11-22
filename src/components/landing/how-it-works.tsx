import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { SectionHeading } from '@/components/landing/section-heading';
import { Search, CalendarDays, Undo2 } from 'lucide-react';

const steps = [
  {
    icon: <Search className="w-8 h-8 text-primary" />,
    title: 'Step 1: Browse',
    description: 'Explore thousands of outfits shared by real people.',
  },
  {
    icon: <CalendarDays className="w-8 h-8 text-primary" />,
    title: 'Step 2: Rent',
    description: 'Book items for the dates you need.',
  },
  {
    icon: <Undo2 className="w-8 h-8 text-primary" />,
    title: 'Step 3: Return',
    description: 'Hassle-free returns with in-app tracking.',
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
              <CardHeader className="items-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  {step.icon}
                </div>
                <CardTitle className="font-headline">{step.title}</CardTitle>
                <CardDescription className="text-base">{step.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
