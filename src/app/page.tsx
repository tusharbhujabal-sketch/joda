import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { HowItWorks } from '@/components/landing/how-it-works';
import { Categories } from '@/components/landing/categories';
import { WhyChooseUs } from '@/components/landing/why-choose-us';
import { Testimonials } from '@/components/landing/testimonials';
import { CtaSection } from '@/components/landing/cta-section';
import { Footer } from '@/components/landing/footer';
import { AiOutfitSuggester } from '@/components/landing/ai-outfit-suggester';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        <Hero />
        <HowItWorks />
        <Categories />
        <WhyChooseUs />
        <AiOutfitSuggester />
        <Testimonials />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
