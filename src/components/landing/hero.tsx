import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero');

  return (
    <section className="relative h-[80dvh] min-h-[500px] max-h-[700px] w-full flex items-center justify-center text-center text-white">
      <div className="absolute inset-0 z-0">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
      </div>
      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          Rent. Wear. Repeat.
        </h1>
        <p className="mx-auto mt-4 max-w-[700px] text-lg md:text-xl">
          Fashion should be accessible. Rent stylish outfits from real people around you.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg">
            <Link href="#ai-suggester">Join the Waitlist</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary-foreground">
            <Link href="#categories">Explore Categories</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
