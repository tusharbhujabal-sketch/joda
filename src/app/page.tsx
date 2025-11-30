import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { HowItWorks } from '@/components/landing/how-it-works';
import { Footer } from '@/components/landing/footer';
import { VideoExplainer } from '@/components/landing/video-explainer';
import { EarlyAccessForm } from '@/components/landing/early-access-form';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        <Hero />
        <VideoExplainer />
        <HowItWorks />
        <EarlyAccessForm />
      </main>
      <Footer />
    </div>
  );
}
