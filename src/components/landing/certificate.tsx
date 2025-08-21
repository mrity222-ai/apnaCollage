import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

const CertificateSection = () => {
    return (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
            <div className="container px-4 md:px-6">
                <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
                    <div className="space-y-4 text-center lg:text-left">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                            Get Certified. Build Industry-Grade Projects.
                        </h2>
                        <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mx-auto lg:mx-0">
                            Receive a professional certificate upon completion to showcase your new skills on your resume and LinkedIn profile.
                        </p>
                        <Button size="lg" className="mt-4 bg-green-600 hover:bg-green-700" asChild>
                           <Link href="https://rzp.io/rzp/apnacollege-delta7">Start Your Journey</Link>
                        </Button>
                    </div>
                    <div className="flex justify-center">
                        <Card className="p-4 bg-card/50 overflow-hidden group">
                           <Image
                            src="/images/certificate.png"
                            width={600}
                            height={400}
                            alt="Certificate"
                            data-ai-hint="certificate document"
                            className="rounded-lg object-cover transition-transform duration-500 ease-in-out group-hover:scale-105 group-hover:rotate-[-2deg]"
                            />
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CertificateSection;
