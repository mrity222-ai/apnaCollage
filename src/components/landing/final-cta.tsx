import CountdownTimer from "@/components/countdown-timer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, ShieldCheck } from "lucide-react";
import Link from "next/link";

const benefits = [
    "Complete MERN Stack Mastery",
    "6+ Industry-Grade Projects",
    "Dedicated Placement Support",
    "Lifetime Access & Updates"
];

const FinalCta = () => {
    return (
        <section id="enroll" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
            <div className="container px-4 md:px-6">
                <div className="mx-auto max-w-4xl text-center bg-background p-8 rounded-2xl border border-primary/20 shadow-2xl">
                    <div className="mb-4 inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground">
                       Price drops to ₹199 from ₹6250
                    </div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                        Don't Miss Out on This Opportunity
                    </h2>
                     <div className="my-8 flex justify-center">
                        <CountdownTimer />
                    </div>
                     <div className="grid sm:grid-cols-2 gap-4 my-8 text-left max-w-md mx-auto">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <Check className="h-5 w-5 text-green-500" />
                                <span className="text-muted-foreground">{benefit}</span>
                            </div>
                        ))}
                    </div>
                    <Button size="lg" className="h-14 text-lg px-10 bg-green-600 hover:bg-green-700" asChild>
                       <Link href="https://rzp.io/rzp/apnacollege-delta7">Yes, I Want to Access  Now for ₹199</Link>
                    </Button>
                    <div className="mt-4 flex items-center justify-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">30-Day Money Back Guarantee</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FinalCta;
