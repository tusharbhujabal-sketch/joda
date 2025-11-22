import { PiggyBank, Gem, Recycle, ShieldCheck, CreditCard, Users } from 'lucide-react';
import { SectionHeading } from './section-heading';
import { Card, CardHeader, CardTitle, CardDescription } from '../ui/card';

const features = [
  {
    icon: <PiggyBank className="w-8 h-8 text-primary" />,
    title: 'Save Money',
    description: 'Save money by renting, not buying',
  },
  {
    icon: <Gem className="w-8 h-8 text-primary" />,
    title: 'Access Designer Wear',
    description: 'Access premium & designer outfits',
  },
  {
    icon: <Recycle className="w-8 h-8 text-primary" />,
    title: 'Reduce Fashion Waste',
    description: 'Reduce fashion waste (eco-friendly)',
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: 'Peer-Verified Users',
    description: 'Verified peer renters',
  },
  {
    icon: <CreditCard className="w-8 h-8 text-primary" />,
    title: 'Easy In-App Payments',
    description: 'Fast, easy in-app process',
  },
    {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: 'Community Driven',
    description: 'Join a community of fashion lovers and share your style.',
  },
];

export function WhyChooseUs() {
  return (
    <section id="features" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          title="Why Choose Vastra?"
          subtitle="Experience a smarter, more sustainable way to stay fashionable."
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="flex gap-4">
               <div className="flex-shrink-0">{feature.icon}</div>
              <div>
                <h3 className="text-lg font-bold font-headline">{feature.title}</h3>
                <p className="mt-1 text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
