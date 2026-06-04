import Link from "next/link";
import { ServicesGrid } from "../components/ServicesGrid";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-void px-5 py-24 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <Link href="/" className="text-sm text-electric">← Back to Devanshu OS</Link>
        <h1 className="mt-8 text-5xl font-black tracking-tight md:text-7xl">AI Services</h1>
        <p className="mt-5 max-w-2xl text-white/65">Premium AI-native systems for founders, local businesses, coaches, ecommerce brands, agencies, and SaaS teams.</p>
        <div className="mt-12"><ServicesGrid /></div>
      </div>
    </main>
  );
}
