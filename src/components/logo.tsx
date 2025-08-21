import { cn } from '@/lib/utils';
import { GraduationCap } from 'lucide-react';
import Link from 'next/link';

const Logo = ({ className, textClassName }: { className?: string, textClassName?: string }) => {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)}>
      <GraduationCap className="h-8 w-8 text-yellow-500" />
      <span className={cn("text-2xl font-bold text-foreground font-headline", textClassName)}>
        Apna College
      </span>
    </Link>
  );
};

export default Logo;
