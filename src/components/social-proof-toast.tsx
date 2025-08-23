
'use client';

import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';

const messages = [
  "🔥 Rahul from Delhi just enrolled at ₹199!",
  "🔥 Priya from Mumbai grabbed the offer for only ₹199!",
  "🔥 Aman joined the Delta 7.0 course at ₹199!",
  "🔥 Sneha just bought the course for ₹199!",
  "🔥 Arjun from Bangalore enrolled today at ₹199!",
  "🔥 Neha secured her seat in Delta 7.0 for ₹199!",
  "🔥 Rohan from Pune just enrolled at ₹399!",
  "🔥 Simran joined the MERN journey for ₹399!",
  "🔥 Kunal just grabbed the 96% OFF deal at ₹399!",
  "🔥 Ananya from Kolkata enrolled now for ₹399!",
  "🔥 Vivek just signed up for Delta 7.0 at ₹399!",
  "🔥 Meera from Hyderabad bought the course at ₹399!",
  "🔥 Suresh just enrolled successfully at ₹399!",
  "🔥 Tanya from Jaipur joined the program for ₹399!",
  "🔥 Deepak grabbed his seat today at ₹399!",
  "🔥 Kavya just enrolled in Delta 7.0 for ₹199!",
  "🔥 Mohit from Noida joined the batch at ₹399!",
  "🔥 Pooja secured her enrollment now for ₹399!",
  "🔥 Aditya just bought the MERN course at ₹399!",
  "🔥 Isha from Lucknow enrolled successfully at ₹399!",
];

const SocialProofToast = () => {
  const { toast } = useToast();
  const messageIndex = useRef(0);

  useEffect(() => {
    const showToast = () => {
      const message = messages[messageIndex.current % messages.length];
      messageIndex.current += 1;
      
      toast({
        description: message,
      });
    };

    const initialTimeout = setTimeout(() => {
      showToast();
      const interval = setInterval(showToast, 4000); 

      return () => clearInterval(interval);
    }, 4000); 

    return () => clearTimeout(initialTimeout);
  }, [toast]);

  return null; 
};

export default SocialProofToast;
