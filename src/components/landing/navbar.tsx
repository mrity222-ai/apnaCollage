
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Logo from '../logo';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks: { href: string, label: string }[] = [
];

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
            isScrolled ? "bg-background/80 backdrop-blur-sm border-b" : "bg-transparent"
        )}>
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between h-20">
                    <Logo />

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-6">
                        {navLinks.map((link) => (
                            <Link key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                                {link.label}
                            </Link>
                        ))}
                        <Button asChild className="bg-green-600 hover:bg-green-700">
                            <Link href="https://rzp.io/rzp/apnacollege-delta7">Access Now</Link>
                        </Button>
                    </nav>

                    {/* Mobile Navigation */}
                    <div className="md:hidden flex items-center gap-2">
                         <Button asChild className="bg-green-600 hover:bg-green-700">
                            <Link href="https://rzp.io/rzp/apnacollege-delta7">Access Now </Link>
                        </Button>
                        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <Menu className="h-6 w-6" />
                                    <span className="sr-only">Open menu</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="right" className="w-full">
                               <div className="flex flex-col h-full">
                                    <div className="flex items-center justify-between p-4 border-b">
                                        <Logo />
                                        <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(false)}>
                                            <X className="h-6 w-6" />
                                            <span className="sr-only">Close menu</span>
                                        </Button>
                                    </div>
                                    <nav className="flex-1 flex flex-col items-center justify-center gap-8">
                                        {navLinks.map((link) => (
                                            <Link
                                                key={link.href}
                                                href={link.href}
                                                className="text-2xl font-medium"
                                                onClick={() => setIsMenuOpen(false)}
                                            >
                                                {link.label}
                                            </Link>
                                        ))}
                                         <Button size="lg" className="text-xl w-full max-w-xs mt-8 bg-green-600 hover:bg-green-700" asChild>
                                            <Link href="https://rzp.io/rzp/apnacollege-delta7" onClick={() => setIsMenuOpen(false)}>Enroll Now</Link>
                                        </Button>
                                    </nav>
                               </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
