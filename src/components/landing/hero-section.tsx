import CountdownTimer from "@/components/countdown-timer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Logo from "../logo";

const HeroSection = () => {
    return (
        <section className="w-full pt-16 pb-12 md:pt-24 md:pb-24 lg:pt-32 lg:pb-32 bg-gradient-to-br from-background via-background to-primary/20">
            <div className="container px-4 md:px-6">
                <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-24">
                    <div className="flex flex-col justify-center space-y-6">
                        <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline text-foreground">
                            Delta 7.0 – Become a MERN + AI Full Stack Developer
                        </h2>
                        <p className="max-w-[600px] text-muted-foreground md:text-xl">
                           Build real-world projects & crack your dream job.
                        </p>
                        <Card className="bg-card/80 backdrop-blur-sm animate-bounce-in">
                            <div className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div>
                                    <p className="text-lg font-semibold">Limited Time Offer</p>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-4xl font-bold text-primary">₹399</span>
                                        <span className="text-xl font-medium text-muted-foreground line-through">₹6250</span>
                                        <Badge className="text-base bg-destructive">96% OFF</Badge>
                                    </div>
                                    <p className="text-sm text-muted-foreground mt-1">Lifetime Access</p>
                                </div>
                                <CountdownTimer />
                            </div>
                        </Card>
                         <div className="flex flex-col gap-4 min-[400px]:flex-row">
                            <Button size="lg" className="w-full min-[400px]:w-auto text-lg h-12 bg-green-600 hover:bg-green-700" asChild>
                                <Link href="https://rzp.io/rzp/apnacollege-delta7">Enroll Now</Link>
                            </Button>
                             <Button size="lg" variant="outline" className="w-full min-[400px]:w-auto text-lg h-12" asChild>
                                <Link href="#success-stories">See Reviews</Link>
                            </Button>
                        </div>
                    </div>
                     <div className="flex items-center justify-center">
                        <Image 
                            src="/images/Delta 7.0.png"
                            width={600}
                            height={600}
                            alt="3D Coding Illustration"
                            data-ai-hint="coding developer"
                            className="rounded-xl object-cover shadow-2xl"
                            priority
                        />
                     </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
