"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import React from 'react';

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled ? "border-b border-border/60 bg-background/80 backdrop-blur-sm" : "bg-transparent"
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className={cn(
          "text-2xl font-bold font-headline transition-colors",
          isScrolled ? "text-foreground" : "text-white text-shadow-sm"
        )}>
          Joda
        </Link>
        <nav className="flex items-center gap-4">
           <Button asChild className={cn("rounded-full transition-all", isScrolled ? '' : 'bg-opacity-80 backdrop-blur-sm border border-white/20 hover:bg-white/20')}>
            <Link href="#early-access">Join Waitlist</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
