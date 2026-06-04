import Link from "next/link";
import { ProjectCarousel } from "../components/ProjectCarousel";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-void px-5 py-24 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <Link href="/" className="text-sm text-electric">← Back to Devanshu OS</Link>
        <h1 className="mt-8 text-5xl font-black tracking-tight md:text-7xl">Featured AiVox Projects</h1>
        <p className="mt-5 max-w-2xl text-white/65">Business-outcome case studies covering AI agents, automations, websites, and operational dashboards.</p>
        <div className="mt-12"><ProjectCarousel /></div>
      </div>
    </main>
  );
}
