
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

const curriculum = [
    {
        title: "Frontend (HTML,CSS,Javascript, React)",
        topics: [
            "What is Web?",
            "Markup with HTML & JSX",
            "Flexbox, Grid & Responsiveness",
            "Bootstrap Layouts & Components",
            "Frontend UI Framework - Tailwind CLI",
            "Core JavaScript & Object Orientation",
            "Async JS - promises, async/await",
            "DOM & Events",
            "Event Bubbling & Delegation",
            "Ajax, Axios & fetch API",
            "Functional React Components",
            "Props & State Management",
            "Dynamic Component Styling",
            "Functions as Props",
            "Hooks in React : useState, useEffect",
            "Material UI Custom Hooks",
            "Supplement: Redux & Redux Toolkit",
            "Version Control: Git & Github",
        ],
    },
    {
        title: "Backend (NodeJS, MongoDB, SQL)",
        topics: [
            "Databases (SQL & No SQL)",
            "Mongo Relationships",
            "Dive deep into Mongo",
            "Express, Nodejs & npm",
            "REST APIs",
            "Routing, cookies & session",
            "Middlewares deep dive",
            "EJS Templating",
            "MVC Architecture",
            "Client & server side Validations",
            "Error Handling & flash-connect",
            "Authorization",
            "Cloudinary & MapBox with Geocoding",
            "Deployment with Render",
            "More Topics like Docker, Kubernetes, CI/CD, AWS Deployment, socket.io, webRTC etc. in Project based learning",
        ],
    },
    {
        title: "Projects",
        topics: [
          "Multiple Minor projects : Simon Says Game, Real-time Weather App (React), Todo List App, Spotify Replica etc.",
          "Airbnb (Travel & Listing)",
          "Zerodha (Investing & Stock Prices)",
          "ChatGPT (OpenAI API integration)",
          "Linkedin (Social Media)",
          "Github (our own Version Control)",
          "Zoom (Live Video Conferencing)"
        ],
    },
];


const CurriculumSection = () => {
    return (
        <section id="curriculum" className="w-full py-12 md:py-24 lg:py-32 bg-background">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Know Your Curriculum</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            A comprehensive, project-based curriculum designed to make you a job-ready MERN stack developer.
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 lg:grid-cols-2 lg:gap-12">
                    <div className="grid gap-6">
                         <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
                            {curriculum.map((item, index) => (
                                <AccordionItem key={index} value={`item-${index}`} className="bg-secondary rounded-lg mb-4 px-4">
                                    <AccordionTrigger className="text-lg font-semibold hover:no-underline text-left">
                                        <div className="flex items-center gap-4">
                                            {item.title}
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        <ul className="space-y-2 pt-2">
                                            {item.topics.map((topic, i) => (
                                                <li key={i} className="flex items-center gap-2">
                                                    <CheckCircle className="h-4 w-4 text-primary" />
                                                    <span className="text-muted-foreground">{topic}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                    <div className="sticky top-24 hidden lg:block">
                       <Card className="shadow-lg">
                            <CardHeader>
                                <CardTitle>Ready to Start Learning?</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-muted-foreground">Enroll today and take the first step towards your dream tech career.</p>
                                <Button size="lg" className="w-full" asChild>
                                    <Link href="https://rzp.io/rzp/apnacollege-delta7">Enroll Now – Start Learning Today</Link>
                                </Button>
                            </CardContent>
                       </Card>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CurriculumSection;
