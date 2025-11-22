import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

export function SectionHeading({ title, subtitle, className }: SectionHeadingProps) {
  return (
    <div className={cn("text-center mb-12 md:mb-16", className)}>
      <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">{title}</h2>
      {subtitle && <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
