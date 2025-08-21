import { Star, Users } from "lucide-react";

const companyLogos = [
    { name: "Google", textClass: "text-[#4285F4]" },
    { name: "Amazon", textClass: "text-[#FF9900]" },
    { name: "Microsoft", textClass: "text-[#00A4EF]" },
    { name: "J.P. Morgan", textClass: "text-[#5E5E5E] dark:text-white" },
];

const SocialProof = () => {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-secondary">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                    <div className="flex items-center space-x-4 animate-bounce-in">
                            <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                            ))}
                        </div>
                        <div className="flex items-center gap-2">
                           <Users className="w-6 h-6 text-green-500" />
                           <span className="font-semibold text-lg">10,000+ students enrolled</span>
                        </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
                        <p className="font-semibold whitespace-nowrap">Placed at:</p>
                        {companyLogos.map(company => (
                            <span key={company.name} className={`text-2xl font-bold font-headline ${company.textClass}`}>
                                {company.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SocialProof;
