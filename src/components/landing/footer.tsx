
import { Instagram, Linkedin, ShieldCheck, Youtube } from "lucide-react";
import Logo from "../logo";
import { Button } from "../ui/button";
import Link from "next/link";
import { Badge } from "../ui/badge";

const Footer = () => {
    return (
        <footer className="bg-secondary border-t">
            <div className="container mx-auto px-4 md:px-6 py-8">
                <div className="grid gap-8 md:grid-cols-3">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-4">
                           <Logo />
                            <Badge variant="outline" className="border-green-500 text-green-500 flex items-center gap-1">
                                <ShieldCheck className="h-4 w-4" />
                                Trusted Brand
                            </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Where education meets real-world needs.
                        </p>
                    </div>
                    <div className="md:justify-self-center">
                        <h4 className="font-semibold mb-2">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#faq" className="text-muted-foreground hover:text-primary">FAQ</Link></li>
                        </ul>
                    </div>
                     <div className="md:justify-self-end">
                        <h4 className="font-semibold mb-2">Connect With Us</h4>
                        <div className="flex space-x-2 mb-4">
                            <Button variant="ghost" size="icon" asChild>
                                <a href="https://www.instagram.com/officialapnacollege/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram className="h-5 w-5" /></a>
                            </Button>
                            <Button variant="ghost" size="icon" asChild>
                                <a href="https://www.youtube.com/c/ApnaCollegeOfficial" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Youtube className="h-5 w-5" /></a>
                            </Button>
                            <Button variant="ghost" size="icon" asChild>
                                <a href="https://in.linkedin.com/in/dhattarwalaman" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin className="h-5 w-5" /></a>
                            </Button>
                        </div>
                        <a href="#" className="text-sm text-muted-foreground hover:text-primary underline">
                            Contact Us
                        </a>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} ApnaCollege. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
