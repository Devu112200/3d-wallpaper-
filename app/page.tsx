import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight, Calendar, Instagram, MessageCircle, Sparkles } from "lucide-react";
import { ContactForm } from "./components/ContactForm";
import { ProjectCarousel } from "./components/ProjectCarousel";
import { ServicesGrid } from "./components/ServicesGrid";
import { Testimonials } from "./components/Testimonials";
import { instagramHandle, process, showcase, stats, whatsappNumber } from "./lib/data";

const HeroScene = dynamic(() => import("./components/HeroScene").then((mod) => mod.HeroScene), { ssr: false });
const SkillsGalaxy = dynamic(() => import("./components/SkillsGalaxy").then((mod) => mod.SkillsGalaxy), { ssr: false });

const whatsAppUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi Devanshu, I want to build an AI system for my business.")}`;

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-electric">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-7 text-white/62 md:text-lg">{description}</p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-void">
      <div className="fixed inset-0 -z-20 bg-radial-grid bg-[length:100%_100%,48px_48px,48px_48px]" />
      <nav className="fixed left-1/2 top-4 z-50 w-[min(1120px,calc(100%-24px))] -translate-x-1/2 rounded-full border border-white/10 bg-black/55 px-4 py-3 backdrop-blur-2xl">
        <div className="flex items-center justify-between gap-4">
          <Link href="#hero" className="font-semibold tracking-tight">Devanshu <span className="text-electric">OS</span></Link>
          <div className="hidden items-center gap-6 text-sm text-white/65 md:flex">
            <Link href="#aivox">AiVox</Link>
            <Link href="#skills">Skills</Link>
            <Link href="#projects">Projects</Link>
            <Link href="#services">Services</Link>
          </div>
          <Link href={whatsAppUrl} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-black">WhatsApp</Link>
        </div>
      </nav>

      <section id="hero" className="relative flex min-h-screen items-center px-5 py-32 md:px-10">
        <HeroScene />
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-electric/30 bg-electric/10 px-4 py-2 text-sm text-electric">
              <Sparkles size={16} /> Founder of AiVox • AI Native Growth Systems
            </div>
            <h1 className="hologram-text text-5xl font-black tracking-[-0.06em] md:text-7xl lg:text-8xl">AI Systems That Scale Businesses.</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/72 md:text-xl">Founder of AiVox. Building AI agents, automations, websites, and growth systems for founders, local businesses, coaches, ecommerce brands, agencies, and SaaS companies.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="#contact" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-electric px-6 py-4 font-semibold text-black shadow-glow"><Calendar size={18} /> Book a Call</Link>
              <Link href={whatsAppUrl} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/8 px-6 py-4 font-semibold text-white backdrop-blur"><MessageCircle size={18} /> WhatsApp Me</Link>
              <Link href="#projects" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-plasma/40 px-6 py-4 font-semibold text-white"><ArrowUpRight size={18} /> View Projects</Link>
            </div>
          </div>
          <div className="glass-panel neon-border rounded-[2rem] p-6 lg:mt-28">
            <p className="text-sm uppercase tracking-[0.35em] text-white/45">Live Mission</p>
            <h2 className="mt-4 text-3xl font-semibold">Turn manual operations into intelligent systems.</h2>
            <div className="mt-7 grid gap-3">
              {["Lead qualification", "24/7 AI support", "CRM-ready automations", "Premium websites"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white/72">// {item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="About Devanshu" title="Builder, strategist, and AI automation specialist." description="Devanshu OS is the command center for the founder behind AiVox: full stack development, automation thinking, and practical AI implementation in one premium portfolio." />
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="glass-panel rounded-[2rem] p-8">
              {[
                "Founder of AiVox",
                "AI Automation Specialist",
                "Full Stack Developer",
                "Problem Solver",
              ].map((item, index) => (
                <div key={item} className="flex gap-5 border-l border-electric/25 pb-8 last:pb-0">
                  <span className="-ml-3 flex h-6 w-6 items-center justify-center rounded-full bg-electric text-xs font-bold text-black">{index + 1}</span>
                  <p className="text-xl font-semibold">{item}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="glass-panel rounded-[2rem] p-6 text-center">
                  <p className="text-4xl font-black text-electric md:text-5xl">{stat.value}</p>
                  <p className="mt-3 text-sm text-white/58">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="aivox" className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="AiVox Showcase" title="Premium AI agency systems for modern businesses." description="AiVox combines AI strategy, automation engineering, web experiences, and growth infrastructure into deployable business assets." />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {showcase.map((item) => (
              <article key={item} className="glass-panel group rounded-3xl p-6 transition hover:-translate-y-2 hover:border-electric/50">
                <p className="text-sm text-electric">Open Case Study</p>
                <h3 className="mt-4 text-2xl font-semibold">{item}</h3>
                <p className="mt-4 text-sm leading-6 text-white/62">Click-ready card architecture for detailed proof, screenshots, outcomes, stack, and client impact.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="3D Skills Galaxy" title="Orbiting technologies behind the AiVox stack." description="Explore the core technologies used to design, automate, deploy, and scale intelligent business systems." />
          <SkillsGalaxy />
        </div>
      </section>

      <section id="projects" className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Featured Projects" title="Horizontal portfolio built around business outcomes." description="Each project communicates the problem, solution, tech stack, and measurable operating advantage." />
          <ProjectCarousel />
        </div>
      </section>

      <section id="services" className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="AI Services" title="From chatbot to full growth operating system." description="Choose a focused engagement or combine services into a complete automation and conversion engine." />
          <ServicesGrid />
        </div>
      </section>

      <section id="testimonials" className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Testimonials" title="Floating proof cards for trust and authority." description="Designed for future video reveals while shipping with premium text testimonials today." />
          <Testimonials />
        </div>
      </section>

      <section id="process" className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Process" title="A clear path from idea to optimized AI system." description="Every engagement moves through discovery, strategy, development, deployment, and continuous optimization." />
          <div className="grid gap-4 md:grid-cols-5">
            {process.map((step, index) => (
              <div key={step} className="glass-panel rounded-3xl p-6 text-center">
                <p className="text-sm text-electric">0{index + 1}</p>
                <h3 className="mt-4 text-xl font-semibold">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-5 py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-electric">Contact</p>
            <h2 className="text-4xl font-semibold md:text-6xl">Let&apos;s Build Something Intelligent.</h2>
            <p className="mt-6 text-lg leading-8 text-white/65">Message Devanshu directly on WhatsApp, follow the Devanshu OS build journey on Instagram, or request a discovery call for AiVox.</p>
            <div className="mt-8 grid gap-3 text-white/75">
              <Link href={whatsAppUrl} className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4"><MessageCircle className="text-electric" /> +91 9432369729</Link>
              <Link href={`https://instagram.com/${instagramHandle}`} className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4"><Instagram className="text-plasma" /> @{instagramHandle}</Link>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">Agency: <span className="text-white">AiVox</span></div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
