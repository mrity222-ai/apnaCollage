import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

const projects = [
    { name: "Airbnb (Travel & Listing)", description: "Build your own version of full stack Airbnb with user authentication, property listings, and more.", image: "/images/airbnb.png", hint: "website ui" },
    { name: "Zerodha (Investing & Stocks)", description: "Build your own version of MERN stack Zerodha with Restful APIs & AWS Deployment.", image: "/images/zerodra.png", hint: "dashboard ui" },
    { name: "Linkedin (Social Media)", description: "Build a MERN stack social media platform to connect & share with your network.", image: "/images/linkedin.png", hint: "social media ui" },
    { name: "Github (Version Contol)", description: "We'll attempt to implement our own version control system in the form of a full stack project.", image: "/images/github.png", hint: "code repository ui" },
    { name: "Zoom (Live Video Streaming)", description: "Build a video conferencing solution using socket.io & WebRTC.", image: "/images/zoom.png", hint: "video conference ui" },
    { name: "ChatGPT (OpenAI APIs)", description: "We'll explore the OpenAI APIs to build our own chatbot.  ", image: "/images/chatgpt.jpg", hint: "chatbot ui" },
];

const ProjectsShowcase = () => {
    return (
        <section id="projects" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Build Projects Like a Pro</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Our curriculum is packed with hands-on projects that mirror real-world applications. You don't just learn, you build.
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3 py-12">
                    {projects.map((project, index) => (
                        <Card key={index} className="overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                            <CardHeader className="p-0">
                                <Image 
                                    src={project.image}
                                    width={600}
                                    height={400}
                                    alt={project.name}
                                    data-ai-hint={project.hint}
                                    className="object-cover w-full h-48 transition-transform duration-300 group-hover:scale-105"
                                />
                            </CardHeader>
                            <CardContent className="p-6">
                                <CardTitle className="text-xl font-bold mb-2">{project.name}</CardTitle>
                                <p className="text-muted-foreground">{project.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectsShowcase;
