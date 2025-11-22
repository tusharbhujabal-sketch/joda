import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { SectionHeading } from './section-heading';
import { Shirt, Footprints, ShoppingBag, Watch, Drama, Sparkles } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const categories = [
  { name: 'Clothing', icon: <Shirt className="w-8 h-8" />, imageId: 'category-clothing' },
  { name: 'Shoes', icon: <Footprints className="w-8 h-8" />, imageId: 'category-shoes' },
  { name: 'Bags', icon: <ShoppingBag className="w-8 h-8" />, imageId: 'category-bags' },
  { name: 'Watches', icon: <Watch className="w-8 h-8" />, imageId: 'category-watches' },
  { name: 'Ethnic Wear', icon: <Drama className="w-8 h-8" />, imageId: 'category-ethnic' },
  { name: 'Accessories', icon: <Sparkles className="w-8 h-8" />, imageId: 'category-accessories' },
];

export function Categories() {
  return (
    <section id="categories" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          title="Explore Our Categories"
          subtitle="Find the perfect piece for any occasion across our diverse collection."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category) => {
            const image = PlaceHolderImages.find(img => img.id === category.imageId);
            return (
              <Card key={category.name} className="overflow-hidden group relative block aspect-square md:aspect-[3/4] hover:shadow-2xl transition-all duration-300">
                {image && (
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={image.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <CardContent className="absolute bottom-0 w-full p-4 text-white flex items-center justify-between">
                  <span className="font-bold text-lg">{category.name}</span>
                  {category.icon}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
