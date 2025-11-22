import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { SectionHeading } from './section-heading';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    id: 'avatar-1',
    name: 'Jessica L.',
    handle: '@jess.styles',
    quote: "Vastra is a game-changer! I wore a stunning designer dress to a wedding for a fraction of the price. The whole process was seamless.",
  },
  {
    id: 'avatar-2',
    name: 'Michael B.',
    handle: '@mike.fashion',
    quote: "I love being able to access so many styles without cluttering my closet. It's sustainable, affordable, and fun. Highly recommend!",
  },
  {
    id: 'avatar-3',
    name: 'Sarah K.',
    handle: '@sarah.trends',
    quote: "Renting out my own clothes has been a great way to earn extra cash. The platform is secure and so easy to use.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          title="What Our Users Say"
          subtitle="Real stories from our growing community of fashion lovers."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => {
             const image = PlaceHolderImages.find(img => img.id === testimonial.id);
             return(
              <Card key={testimonial.name} className="flex flex-col justify-between shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="pt-6">
                  <p className="italic">"{testimonial.quote}"</p>
                </CardContent>
                <div className="flex items-center gap-4 p-6 pt-0">
                  <Avatar>
                    {image && <AvatarImage src={image.imageUrl} alt={testimonial.name} data-ai-hint={image.imageHint} />}
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.handle}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  );
}
