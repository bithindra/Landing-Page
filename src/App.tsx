import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, 
  CheckCircle2, 
  Linkedin, 
  Mail, 
  Phone, 
  Globe, 
  TrendingUp, 
  Users, 
  Target,
  Menu,
  X,
  Award,
  BarChart3,
  Youtube
} from "lucide-react";
import { cn } from "./lib/utils";

const NAV_LINKS = [
  { name: "Solutions", href: "#expertise" },
  { name: "About", href: "#founder" },
  { name: "AI Tools", href: "https://brandvibe.co.in/ai-marketing-tools-growth-consulting" },
  { name: "Blogs", href: "https://brandvibe.co.in/blogs-growth-consulting" },
];

const LinkedInURL = "https://www.linkedin.com/in/bithin/";
const YoutubeURL = "https://www.youtube.com/@brandvibe25";

const SERVICES = [
  {
    id: "cmo",
    title: "Fractional CMO",
    subtitle: "Executive Leadership",
    description: "Strategic marketing leadership for mid-sized businesses without the overhead of a full-time executive. Led by IIM-A & HBS alumni.",
    features: ["Marketing Roadmap", "Team Mentorship", "Budget Optimization", "KPI Tracking"],
    icon: Users,
  },
  {
    id: "growth",
    title: "Growth Strategy",
    subtitle: "Revenue Acceleration",
    description: "Data-driven roadmaps to scale revenue, optimize operations, and expand into new markets using proven frameworks.",
    features: ["Market Entry", "Sales Funnel Audit", "Customer Acquisition", "Retention Strategy"],
    icon: TrendingUp,
  },
  {
    id: "brand",
    title: "Brand Transformation",
    subtitle: "Identity & Positioning",
    description: "Redefining your brand identity and positioning to resonate with modern consumers and drive loyalty through AI-powered marketing.",
    features: ["Brand Audit", "Visual Identity", "Messaging Framework", "Digital Presence"],
    icon: Target,
  },
];

const INDUSTRIES = [
  "Consumer Tech", "D2C Brands", "B2B SaaS", "Fintech", "Healthcare", "Real Estate"
];

const STATS = [
  { label: "Clients Served", value: "50+" },
  { label: "Solutions Delivered", value: "100+" },
  { label: "Credentials", value: "IIM-A & HBS" },
  { label: "Location", value: "Mumbai" },
];

const Logo = () => (
  <div className="flex items-center gap-3">
    <div className="relative w-10 h-10 flex items-center justify-center bg-[#1A1A1A] rounded-sm">
      <span className="text-white font-serif font-bold text-xl italic leading-none">V</span>
      <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#B8860B] rounded-full" />
    </div>
    <div className="flex flex-col">
      <span className="font-serif text-xl font-bold tracking-tight leading-none">Brand Vibe</span>
      <span className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#B8860B]">Consulting</span>
    </div>
  </div>
);

const TopVoiceBadge = () => (
  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0077B5] rounded-sm shadow-sm">
    <Linkedin className="w-3 h-3 text-white fill-white" />
    <span className="text-[9px] font-bold text-white uppercase tracking-wider">
      Top Voice
    </span>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(SERVICES[0].id);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("submitting");
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setFormStatus("success");
      } else {
        throw new Error("Failed to submit");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("There was an error submitting your request. Please try again or email us directly.");
      setFormStatus("idle");
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-sans selection:bg-[#E6D5B8] selection:text-[#1A1A1A]">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-[#1A1A1A]/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="/" className="hover:opacity-80 transition-opacity">
            <Logo />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#1A1A1A]/70 hover:text-[#B8860B] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="px-6 py-2.5 bg-[#1A1A1A] text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-[#B8860B] transition-all duration-300"
            >
              Free Audit
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-serif italic border-b border-[#1A1A1A]/10 pb-4"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="w-full py-4 bg-[#1A1A1A] text-white text-center font-medium uppercase tracking-widest"
              >
                Get Free Audit
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-16">
        {/* Hero Section - Centered & Impactful */}
        <section className="relative py-12 md:py-20 bg-white border-b border-[#1A1A1A]/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E6D5B8]/30 border border-[#E6D5B8] rounded-full">
                    <Award className="w-3.5 h-3.5 text-[#B8860B]" />
                    <span className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#B8860B]">
                      IIM-A & HBS Alumni
                    </span>
                  </div>
                  <TopVoiceBadge />
                </div>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light leading-[1.1] tracking-tight mb-8">
                  Empowering Brands with <span className="italic text-[#B8860B]">Organic Growth</span>.
                </h1>
                <p className="text-base md:text-lg text-[#1A1A1A]/60 max-w-2xl mx-auto mb-10 leading-relaxed">
                  Elite growth consulting for mid-sized businesses. We scale revenue and 
                  optimize performance through data-driven strategic leadership.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a
                    href="#contact"
                    className="px-10 py-4 bg-[#1A1A1A] text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-[#B8860B] transition-all duration-300"
                  >
                    Request Free Audit
                  </a>
                  <a
                    href="#expertise"
                    className="px-10 py-4 border border-[#1A1A1A]/10 text-[11px] font-bold uppercase tracking-[0.2em] hover:border-[#1A1A1A] transition-all duration-300"
                  >
                    Our Solutions
                  </a>
                </div>
              </motion.div>
            </div>
            
            {/* Stats - Centered Grid */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {STATS.map((stat) => (
                <div key={stat.label} className="p-6 bg-[#FDFCFB] border border-[#1A1A1A]/5 text-center">
                  <div className="text-2xl font-serif text-[#B8860B] mb-1">{stat.value}</div>
                  <div className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#1A1A1A]/40">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Expertise Tabs Section */}
        <section id="expertise" className="py-16 bg-[#FDFCFB]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-12 text-center max-w-2xl mx-auto">
              <h2 className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#B8860B] mb-4">Expertise</h2>
              <h3 className="text-3xl md:text-4xl font-serif mb-4">Core Solutions</h3>
              <p className="text-[#1A1A1A]/60 text-base">
                Strategic frameworks designed to accelerate growth and optimize market presence.
              </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
              {/* Tabs Navigation */}
              <div className="lg:w-1/3 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-hide">
                {SERVICES.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => setActiveTab(service.id)}
                    className={cn(
                      "text-center lg:text-left p-4 lg:p-6 transition-all duration-300 border-b-2 lg:border-b-0 lg:border-l-2 min-w-[160px] lg:min-w-0",
                      activeTab === service.id 
                        ? "bg-white border-[#B8860B] shadow-sm" 
                        : "border-transparent hover:bg-[#1A1A1A]/5 grayscale opacity-50"
                    )}
                  >
                    <div className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#B8860B] mb-1">{service.subtitle}</div>
                    <div className="text-lg lg:text-xl font-serif">{service.title}</div>
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="lg:w-2/3 bg-white p-8 md:p-12 border border-[#1A1A1A]/5 shadow-sm min-h-[380px]">
                <AnimatePresence mode="wait">
                  {SERVICES.map((service) => service.id === activeTab && (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="h-full flex flex-col"
                    >
                      <div className="flex flex-col items-center lg:items-start text-center lg:text-left mb-8">
                        <div className="w-12 h-12 bg-[#F5F2ED] flex items-center justify-center rounded-sm mb-4 lg:mb-0 lg:mr-4">
                          <service.icon className="w-6 h-6 text-[#B8860B]" />
                        </div>
                        <h4 className="text-2xl font-serif">{service.title}</h4>
                      </div>
                      <p className="text-[#1A1A1A]/60 leading-relaxed mb-10 text-lg text-center lg:text-left">
                        {service.description}
                      </p>
                      <div className="grid md:grid-cols-2 gap-4 mt-auto">
                        {service.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-3 p-4 bg-[#FDFCFB] border border-[#1A1A1A]/5">
                            <CheckCircle2 className="w-4 h-4 text-[#B8860B]" />
                            <span className="text-sm font-medium">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* Industry Focus - Compact Grid */}
        <section className="py-16 bg-[#1A1A1A] text-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-12 text-center max-w-2xl mx-auto">
              <h2 className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#E6D5B8] mb-4">Sectors</h2>
              <h3 className="text-3xl md:text-4xl font-serif mb-4">Industry Focus</h3>
              <p className="text-white/40 text-base">
                Deep expertise across key sectors in the Indian and global markets.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/10 border border-white/10">
              {INDUSTRIES.map((industry) => (
                <div key={industry} className="bg-[#1A1A1A] p-8 flex items-center justify-center text-center group hover:bg-[#B8860B] transition-colors duration-500">
                  <span className="text-[11px] uppercase tracking-[0.3em] font-bold group-hover:text-white transition-colors">{industry}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founder Section - More Integrated */}
        <section id="founder" className="py-16 bg-white border-b border-[#1A1A1A]/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-5">
                <div className="relative">
                  <div className="aspect-[4/5] bg-[#1A1A1A] overflow-hidden rounded-sm relative group">
                    <img 
                      src="https://brandvibe.co.in/wp-content/uploads/2024/03/Bithindra-Biswas.jpg" 
                      alt="Bithindra Biswas" 
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-700"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://picsum.photos/seed/executive/800/1000";
                      }}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#E6D5B8] -z-10" />
                </div>
              </div>
              <div className="lg:col-span-7 text-center lg:text-left">
                <h2 className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#B8860B] mb-4">Founder</h2>
                <h3 className="text-3xl md:text-4xl font-serif mb-6">Bithindra Biswas</h3>
                <div className="space-y-4 text-[#1A1A1A]/70 text-sm leading-relaxed max-w-xl mx-auto lg:mx-0">
                  <p className="text-base font-medium text-[#1A1A1A]">
                    IIM Ahmedabad & Harvard Business School Alumnus | LinkedIn Top Voice
                  </p>
                  <p className="text-base text-[#1A1A1A]/70 leading-relaxed">
                    Bithindra Biswas is a seasoned growth consultant and Fractional CMO with a 
                    proven track record of scaling businesses through strategic marketing and 
                    AI-driven solutions.
                  </p>
                  <p className="text-base text-[#1A1A1A]/70 leading-relaxed">
                    His expertise lies in bridging the gap between high-level strategy and 
                    ground-level execution, ensuring that every marketing rupee spent contributes 
                    directly to the bottom line.
                  </p>
                </div>
                  <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4">
                    <a 
                      href={LinkedInURL} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-6 py-3 bg-[#1A1A1A] text-white hover:bg-[#B8860B] transition-all duration-300 rounded-sm"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span className="text-[11px] font-bold uppercase tracking-widest">LinkedIn Profile</span>
                    </a>
                    <div className="flex gap-2">
                      <a href="mailto:info@brandvibe.co.in" className="w-10 h-10 rounded-sm border border-[#1A1A1A]/10 flex items-center justify-center hover:border-[#1A1A1A] transition-all">
                        <Mail className="w-4 h-4 text-[#1A1A1A]" />
                      </a>
                      <a href="tel:+918584958171" className="w-10 h-10 rounded-sm border border-[#1A1A1A]/10 flex items-center justify-center hover:border-[#1A1A1A] transition-all">
                        <Phone className="w-4 h-4 text-[#1A1A1A]" />
                      </a>
                    </div>
                  </div>
              </div>
            </div>
          </div>
        </section>

        {/* Lead Capture Section - Compact & Professional */}
        <section id="contact" className="py-12 bg-[#FDFCFB]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-[#1A1A1A] grid lg:grid-cols-2">
              <div className="p-12 md:p-16 flex flex-col justify-center items-center lg:items-start text-center lg:text-left border-r border-white/5">
                <h2 className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#E6D5B8] mb-6">Contact</h2>
                <h3 className="text-2xl md:text-3xl font-serif text-white leading-tight mb-6 max-w-md">
                  Request Your <span className="italic">Free Growth Audit</span>.
                </h3>
                <p className="text-white/50 mb-10 text-base leading-relaxed max-w-md">
                  Ready to take your business to the next level? Fill out the form and we'll 
                  get back to you within 24 hours with a preliminary analysis.
                </p>
                <div className="space-y-4 w-full max-w-md">
                  {[
                    "Comprehensive Brand Analysis",
                    "Competitor Benchmarking",
                    "Actionable Growth Roadmap"
                  ].map((item) => (
                    <div key={item} className="flex items-center justify-center lg:justify-start gap-3 text-white/80 text-[11px] font-bold uppercase tracking-[0.3em]">
                      <CheckCircle2 className="w-4 h-4 text-[#E6D5B8]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-12 md:p-16">
                {formStatus === "success" ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center py-12"
                  >
                    <div className="w-20 h-20 bg-[#E6D5B8]/30 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10 text-[#B8860B]" />
                    </div>
                    <h4 className="text-2xl font-serif mb-4">Request Received</h4>
                    <p className="text-[#1A1A1A]/60">
                      Thank you for reaching out. Bithindra will personally review your 
                      information and contact you shortly.
                    </p>
                    <button 
                      onClick={() => setFormStatus("idle")}
                      className="mt-8 text-xs uppercase tracking-widest font-bold underline underline-offset-8"
                    >
                      Send another request
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#1A1A1A]/40">Full Name</label>
                      <input 
                        required
                        name="name"
                        type="text" 
                        className="w-full border-b border-[#1A1A1A]/10 py-3 focus:outline-none focus:border-[#B8860B] transition-colors bg-transparent"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#1A1A1A]/40">Email Address</label>
                        <input 
                          required
                          name="email"
                          type="email" 
                          className="w-full border-b border-[#1A1A1A]/10 py-3 focus:outline-none focus:border-[#B8860B] transition-colors bg-transparent"
                          placeholder="john@company.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#1A1A1A]/40">Phone Number</label>
                        <input 
                          required
                          name="phone"
                          type="tel" 
                          className="w-full border-b border-[#1A1A1A]/10 py-3 focus:outline-none focus:border-[#B8860B] transition-colors bg-transparent"
                          placeholder="+91 00000 00000"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#1A1A1A]/40">Company Website</label>
                      <input 
                        name="website"
                        type="url" 
                        className="w-full border-b border-[#1A1A1A]/10 py-3 focus:outline-none focus:border-[#B8860B] transition-colors bg-transparent"
                        placeholder="https://company.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#1A1A1A]/40">How can we help?</label>
                      <textarea 
                        required
                        name="message"
                        rows={3}
                        className="w-full border-b border-[#1A1A1A]/10 py-3 focus:outline-none focus:border-[#B8860B] transition-colors bg-transparent resize-none"
                        placeholder="Tell us about your growth goals..."
                      />
                    </div>
                    <button 
                      disabled={formStatus === "submitting"}
                      className="w-full py-5 bg-[#1A1A1A] text-white uppercase tracking-[0.2em] text-[11px] font-bold hover:bg-[#B8860B] transition-all duration-500 disabled:opacity-50"
                    >
                      {formStatus === "submitting" ? "Processing..." : "Submit Request"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-20">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-8">
                <div className="relative w-12 h-12 flex items-center justify-center bg-white rounded-sm">
                  <span className="text-[#1A1A1A] font-serif font-bold text-2xl italic leading-none">V</span>
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#B8860B] rounded-full" />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-2xl font-bold tracking-tight leading-none">Brand Vibe</span>
                  <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#B8860B]">Consulting</span>
                </div>
              </div>
              <p className="text-white/50 text-base leading-relaxed max-w-sm mb-10">
                Elite growth consulting for ambitious mid-sized businesses. 
                We bridge the gap between high-level strategy and ground-level execution.
              </p>
              <div className="flex gap-4">
                <a 
                  href={LinkedInURL} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-12 h-12 rounded-sm border border-white/10 flex items-center justify-center hover:bg-[#B8860B] hover:border-[#B8860B] transition-all duration-300 group"
                  title="LinkedIn"
                >
                  <Linkedin className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                </a>
                <a 
                  href={YoutubeURL} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-12 h-12 rounded-sm border border-white/10 flex items-center justify-center hover:bg-[#FF0000] hover:border-[#FF0000] transition-all duration-300 group"
                  title="YouTube"
                >
                  <Youtube className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                </a>
                <a 
                  href="mailto:info@brandvibe.co.in" 
                  className="w-12 h-12 rounded-sm border border-white/10 flex items-center justify-center hover:bg-white hover:border-white transition-all duration-300 group"
                  title="Email"
                >
                  <Mail className="w-5 h-5 text-white group-hover:text-[#1A1A1A] group-hover:scale-110 transition-all" />
                </a>
              </div>
            </div>
            
            <div className="lg:col-span-2">
              <h5 className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#B8860B] mb-8">Navigation</h5>
              <ul className="space-y-4">
                {NAV_LINKS.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-[11px] text-white/60 hover:text-[#B8860B] transition-colors uppercase tracking-[0.3em] font-bold">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h5 className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#B8860B] mb-8">Solutions</h5>
              <ul className="space-y-4">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <button 
                      onClick={() => {
                        setActiveTab(service.id);
                        document.getElementById('expertise')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-[11px] text-white/60 hover:text-[#B8860B] transition-colors text-left uppercase tracking-[0.3em] font-bold"
                    >
                      {service.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h5 className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#B8860B] mb-8">Office</h5>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Globe className="w-5 h-5 text-[#B8860B] shrink-0" />
                  <p className="text-sm text-white/60 leading-relaxed">
                    Mumbai, Maharashtra<br />
                    India
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-[#B8860B] shrink-0" />
                  <a href="tel:+918584958171" className="text-sm text-white/60 hover:text-white transition-colors">
                    +91 85849 58171
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-[11px] uppercase tracking-[0.3em] font-bold text-white/30">
              © 2026 Brand Vibe Consulting. All Rights Reserved.
            </div>
            <div className="flex gap-10">
              <a href="https://brandvibe.co.in/privacy-policy-growth-consulting" className="text-[11px] uppercase tracking-[0.3em] font-bold text-white/30 hover:text-[#B8860B] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-[11px] uppercase tracking-[0.3em] font-bold text-white/30 hover:text-[#B8860B] transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
