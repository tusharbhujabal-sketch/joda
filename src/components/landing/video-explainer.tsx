import { SectionHeading } from './section-heading';

export function VideoExplainer() {
  return (
    <section id="explainer" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          title="How Joda Works"
          subtitle="A quick look into how you can rent and share fashion effortlessly."
        />
        <div className="relative mx-auto max-w-4xl w-full aspect-video rounded-xl shadow-2xl overflow-hidden border-4 border-card">
          {/* YouTube video embed */}
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src="https://www.youtube.com/embed/WFpv5kiR_Oo" // Example video, replace with actual video ID
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}
