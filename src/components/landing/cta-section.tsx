import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function CtaSection() {
  return (
    <section id="cta" className="py-16 md:py-24 bg-accent/40">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">
          Be the first to try Vastra
        </h2>
        <p className="mt-4 max-w-xl mx-auto text-lg text-muted-foreground">
          Join our waitlist to get early access and start your sustainable fashion journey.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="#">Sign Up Now</Link>
        </Button>
      </div>
    </section>
  );
}
