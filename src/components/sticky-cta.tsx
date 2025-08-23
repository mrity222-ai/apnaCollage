
'use client';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import CountdownTimer from './countdown-timer';

const StickyCta = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show when user has scrolled down 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <>
      {/* Mobile CTA */}
      <div className={cn(
          "fixed bottom-0 left-0 right-0 z-50 p-4 bg-background/90 backdrop-blur-sm border-t border-border transition-transform duration-300 md:hidden",
          isVisible ? "translate-y-0" : "translate-y-full"
      )}>
        <div className="container mx-auto flex items-center justify-between gap-4">
          <div className='flex-shrink-0'>
            <p className="font-bold text-lg">₹199 <span className="line-through text-muted-foreground text-sm">₹6250</span></p>
            <p className="text-sm text-destructive">96% OFF</p>
          </div>
           <CountdownTimer className='hidden sm:flex text-xs h-9' />
          <Button size="lg" asChild className="w-full sm:w-auto flex-shrink-0 animate-pulse bg-green-600 hover:bg-green-700">
            <Link href="https://rzp.io/rzp/apnacollege-delta7">
                Enroll Now
            </Link>
          </Button>
        </div>
      </div>

       {/* Desktop CTA */}
       <div className={cn(
           "fixed bottom-6 right-6 z-50 transition-all duration-300 hidden md:flex items-center gap-4",
            isVisible ? "scale-100" : "scale-0"
       )}>
            <CountdownTimer />
            <Button size="lg" asChild className="h-14 text-lg rounded-full px-8 shadow-2xl animate-pulse focus:animate-none hover:animate-none ring-2 ring-primary/50 ring-offset-4 ring-offset-background bg-green-600 hover:bg-green-700">
                <Link href="https://rzp.io/rzp/apnacollege-delta7">
                    Enroll Now — ₹199
                </Link>
            </Button>
       </div>
    </>
  );
};

export default StickyCta;
