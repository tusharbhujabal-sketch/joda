import { SectionHeading } from './section-heading';

export function EarlyAccessForm() {
  return (
    <section id="early-access" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          title="Get Early Access"
          subtitle="Be the first to experience Joda. Join our waitlist for exclusive updates."
        />
        <div className="flex justify-center">
          <div className="w-full max-w-2xl">
            <iframe
              src="https://docs.google.com/forms/d/e/1FAIpQLScj1ttAcrVY9EVweoOXHaFX-etxpPttDTzMywhkvInXVhl69A/viewform?embedded=true"
              width="100%"
              height="1000"
              frameBorder="0"
              marginHeight={0}
              marginWidth={0}
              className="rounded-lg shadow-lg"
            >
              Loading…
            </iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
