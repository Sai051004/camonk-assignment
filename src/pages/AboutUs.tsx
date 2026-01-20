import { GraduationCap, Users, UserCheck, Briefcase, ArrowRight } from "lucide-react";
import { Button } from "../components/ui/button";

export function AboutUs() {
    const offerings = [
        {
            icon: <GraduationCap className="h-8 w-8 text-blue-600" />,
            title: "Courses & Workshops",
            description: "Practical skills in financial modeling, Excel mastery, and foreign job opportunities."
        },
        {
            icon: <UserCheck className="h-8 w-8 text-indigo-600" />,
            title: "1:1 Mentorship",
            description: "Connect with experienced professionals for personalized career guidance."
        },
        {
            icon: <Briefcase className="h-8 w-8 text-purple-600" />,
            title: "Placement Support",
            description: "Placement drives, boot camps, interview bots, and access to top firms."
        },
        {
            icon: <Users className="h-8 w-8 text-teal-600" />,
            title: "Community",
            description: "A vibrant ecosystem for CAs to network, share knowledge, and grow together."
        }
    ];

    return (
        <div className="flex-grow animate-fade-in">
            {/* Hero Section */}
            <section className="bg-foreground text-primary-foreground py-20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full mix-blend-overlay filter blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/20 rounded-full mix-blend-overlay filter blur-3xl"></div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">About CA Monk</h1>
                    <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
                        Bridging the gap between academic learning and corporate expectations for finance professionals.
                    </p>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-16 bg-background">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center mb-16">
                        <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            To build an industry-ready workforce for the corporate sector and help professionals achieve their career aspirations in finance and accounting. We strive to empower CAs with the tools, skills, and network they need to succeed in a competitive global landscape.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {offerings.map((item, index) => (
                            <div key={index} className="bg-card p-6 rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow hover:translate-y-[-4px] duration-300">
                                <div className="mb-4 bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center shadow-sm">
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Founder Section */}
            <section className="py-16 bg-secondary/30">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
                        <div className="w-full md:w-1/3">
                            <div className="bg-white rounded-2xl p-2 rotate-2 shadow-xl hover:rotate-0 transition-transform duration-500">
                                {/* Placeholder for Founder Image */}
                                <div className="bg-slate-100 rounded-xl overflow-hidden aspect-[3/4] flex items-center justify-center relative group">
                                    <UserCheck className="h-32 w-32 text-slate-300 group-hover:scale-110 transition-transform duration-500" />
                                    <div className="absolute inset-0 bg-primary/5 mix-blend-multiply"></div>
                                </div>
                            </div>
                        </div>

                        <div className="w-full md:w-2/3">
                            <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold tracking-wide uppercase mb-4">
                                The Visionary
                            </div>
                            <h2 className="text-4xl font-bold text-foreground mb-2">CA Shivam Palan</h2>
                            <h3 className="text-xl text-primary font-medium mb-6">Founder & CEO</h3>

                            <div className="prose prose-lg text-muted-foreground space-y-4">
                                <p>
                                    CA Shivam Palan founded CA Monk in 2020 with a singular vision: to transform how Chartered Accountants and finance professionals prepare for their careers.
                                </p>
                                <p>
                                    Recognizing the disconnect between traditional curriculum and practical industry demands, he created a platform that offers structured learning, 1:1 mentorship, and job-relevant skills in Audit, Taxation, and Finance.
                                </p>
                                <p>
                                    Under his leadership, CA Monk has helped over 15,000 CAs land roles in top firms, including Big 4s and Fortune 500 companies.
                                </p>
                            </div>

                            <div className="mt-8 pt-8 border-t border-border flex gap-8">
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-foreground">15k+</div>
                                    <div className="text-sm text-muted-foreground uppercase tracking-wide font-medium">Careers Transformed</div>
                                </div>
                                <div className="w-px bg-border"></div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-foreground">2020</div>
                                    <div className="text-sm text-muted-foreground uppercase tracking-wide font-medium">Established</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-primary text-primary-foreground text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Ready to Accelerate Your Career?</h2>
                    <p className="text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto font-light">
                        Join the community of ambitious professionals and take the next step towards your dream role.
                    </p>
                    <Button className="bg-white text-primary hover:bg-slate-50 text-lg px-8 py-6 rounded-full font-bold shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1">
                        Get Started Today <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                </div>
            </section>
        </div>
    );
}
