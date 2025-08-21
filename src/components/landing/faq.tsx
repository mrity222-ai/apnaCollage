import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import FaqAssistant from "../faq-assistant";

const faqs = [
    {
        question: "What is MERN Stack?",
        answer: "The MERN stack is a popular JavaScript stack for building full-stack web applications. It consists of MongoDB (a NoSQL database), Express.js (a web application framework for Node.js), React (a client-side JavaScript library for building user interfaces), and Node.js (a JavaScript runtime environment)."
    },
    {
        question: "Do I need prior coding experience?",
        answer: "No, this course is designed for absolute beginners. We start from the very basics of HTML, CSS, and JavaScript and gradually build up to advanced MERN stack concepts."
    },
    {
        question: "Is this course lifetime access?",
        answer: "Yes, once you enroll, you will have lifetime access to all the course materials, including video lectures, code repositories, and future updates."
    },
     {
        question: "On how many devices can I access the course?",
        answer: "You can access the course on any of your devices, including desktop, laptop, tablet, and mobile phone. Your progress is synced across all devices."
    },
    {
        question: "Will I get support if I get stuck?",
        answer: "Absolutely! We have a dedicated community and support team available to help you with your doubts and queries. You can ask questions in the community forum or during live doubt-clearing sessions."
    }
];

const FaqSection = () => {
    return (
        <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-background">
            <div className="container px-4 md:px-6">
                <div className="mx-auto grid max-w-5xl gap-12">
                    <div className="space-y-4 text-center">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Frequently Asked Questions</h2>
                        <p className="text-muted-foreground md:text-xl">
                            Still have questions? Find answers below or ask our AI assistant.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-10">
                        <div>
                             <Accordion type="single" collapsible className="w-full">
                                {faqs.map((faq, index) => (
                                    <AccordionItem key={index} value={`item-${index}`} className="bg-secondary rounded-lg mb-4 px-4">
                                        <AccordionTrigger className="text-left hover:no-underline">{faq.question}</AccordionTrigger>
                                        <AccordionContent className="text-muted-foreground">
                                            {faq.answer}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold">Ask Our AI Assistant</h3>
                            <p className="text-muted-foreground">Can't find your question? Get an instant answer from our AI-powered assistant.</p>
                           <FaqAssistant />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FaqSection;
