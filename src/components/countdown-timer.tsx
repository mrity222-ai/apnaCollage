
'use client';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const CountdownTimer = ({ className }: { className?: string }) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        const totalSeconds =
          prevTime.hours * 3600 + prevTime.minutes * 60 + prevTime.seconds - 1;
        if (totalSeconds < 0) {
          // Reset timer to 24 hours
          return { hours: 23, minutes: 59, seconds: 59 };
        }
        return {
          hours: Math.floor(totalSeconds / 3600),
          minutes: Math.floor((totalSeconds % 3600) / 60),
          seconds: totalSeconds % 60,
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={cn("flex items-center space-x-2 rounded-full bg-destructive/10 px-4 py-2 text-sm font-medium text-destructive", className)}>
      <span>⏳ Hurry Up! Offer ending soon</span>
      <span className="font-mono tracking-wider">
        {String(timeLeft.hours).padStart(2, '0')}:
        {String(timeLeft.minutes).padStart(2, '0')}:
        {String(timeLeft.seconds).padStart(2, '0')}
      </span>
    </div>
  );
};

export default CountdownTimer;
