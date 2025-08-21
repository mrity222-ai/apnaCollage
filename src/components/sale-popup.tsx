
'use client';
import { useState, useEffect } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from './ui/button';
import { Flame } from 'lucide-react';
import Link from 'next/link';

const SalePopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeenPopup = sessionStorage.getItem('hasSeenSalePopup');
      if (!hasSeenPopup) {
        setIsOpen(true);
        sessionStorage.setItem('hasSeenSalePopup', 'true');
      }
    }, 20000); // 20 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <Flame className="text-destructive" />
            Limited Seats Available!
          </AlertDialogTitle>
          <AlertDialogDescription>
            🔥 Hurry! Only 50 seats are left for the Delta 7.0 batch at this special price. Secure your spot now before it's too late.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
           <Button variant="outline" onClick={() => setIsOpen(false)}>Close</Button>
          <AlertDialogAction asChild>
            <Link href="https://rzp.io/rzp/apnacollege-delta7">
              <Button>Enroll Now</Button>
            </Link>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default SalePopup;
