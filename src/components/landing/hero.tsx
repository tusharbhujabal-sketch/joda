import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { PlayCircle } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero');

  return (
    <section className="relative h-[90vh] min-h-[700px] max-h-[900px] w-full flex flex-col items-center justify-center text-center text-white -mt-20">
      <div className="absolute inset-0 z-0">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            quality={100}
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/40" />
      </div>
      <div className="relative z-10 container mx-auto px-4 md:px-6 flex flex-col items-center">
        <h1 className="text-5xl font-headline font-bold tracking-wide text-shadow sm:text-6xl md:text-7xl lg:text-8xl text-white">
          Experience Luxury, Rent Happiness.
        </h1>
        <p className="mx-auto mt-6 max-w-[700px] text-lg md:text-xl text-shadow-sm">
          Rent premium Indian designer wear for a fraction of the price.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="rounded-full px-8">
            <a href="https://forms.gle/QYD5B5q68vvoTqxU9" target="_blank" rel="noopener noreferrer">Join Waitlist</a>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full bg-transparent border-white/80 hover:bg-white/10 text-white px-8">
            <Link href="#explainer">
              <PlayCircle className="mr-2 h-5 w-5"/>
              Watch Our Story
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
