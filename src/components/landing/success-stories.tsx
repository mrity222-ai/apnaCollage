
'use client';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import React from "react";


const testimonials = [
  { name: "Rohit Sharma", role: "SDE @ Amazon", text: "This course transformed my career. The project-based learning is top-notch!", avatar: "https://images.unsplash.com/flagged/photo-1595514191830-3e96a518989b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxwZXJzb24lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NTU0NjA4Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { name: "Amit Patel", role: "Engineer @ Microsoft", text: "I went from zero coding knowledge to a full-stack developer. Highly recommended!", avatar: "https://images.unsplash.com/photo-1590086782792-42dd2350140d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxwZXJzb24lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NTU0NjA4Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { name: "Priya Singh", role: "Analyst @ JP Morgan", text: "The placement support is incredible. They really prepare you for interviews.", avatar: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxwZXJzb24lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NTU0NjA4Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { name: "Karan Gupta", role: "SWE @ Google", text: "Best MERN stack course out there. The content is very comprehensive.", avatar: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NTU0NjA4Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080" },
];


const SuccessStories = () => {
    const plugin = React.useRef(
        Autoplay({ delay: 2000, stopOnInteraction: true })
    );

    return (
        <section id="success-stories" className="w-full py-12 md:py-24 lg:py-32 bg-background">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Trusted by Thousands, Hired by the Best</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Join our community of successful learners who have launched their careers at top tech companies.
                        </p>
                    </div>
                </div>
                <div className="mx-auto py-12 animate-zoom-in-out">
                     <Carousel
                        opts={{ loop: true }}
                        plugins={[plugin.current]}
                        onMouseEnter={plugin.current.stop}
                        onMouseLeave={plugin.current.reset}
                        className="w-full max-w-4xl mx-auto"
                    >
                        <CarouselContent>
                            {testimonials.map((testimonial, index) => (
                            <CarouselItem key={index} className="md:basis-1/2">
                                <Card className="h-full">
                                <CardContent className="flex flex-col items-center justify-center p-8 text-center space-y-4">
                                    <Avatar className="w-20 h-20">
                                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint="person portrait" />
                                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                     <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                        ))}
                                    </div>
                                    <blockquote className="text-lg italic">"{testimonial.text}"</blockquote>
                                    <div className="text-right w-full mt-4">
                                        <p className="font-bold">{testimonial.name}</p>
                                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                    </div>
                                </CardContent>
                                </Card>
                            </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious />
                        <CarouselNext />
                    </Carousel>
                </div>
            </div>
        </section>
    );
};

export default SuccessStories;
