import Link from "next/link";
import { ContactForm } from "../components/ContactForm";
import { instagramHandle, whatsappNumber } from "../lib/data";

const whatsAppUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi Devanshu, I want to build an AI system for my business.")}`;

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-void px-5 py-24 text-white md:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <Link href="/" className="text-sm text-electric">← Back to Devanshu OS</Link>
          <h1 className="mt-8 text-5xl font-black tracking-tight md:text-7xl">Let&apos;s Build Something Intelligent.</h1>
          <p className="mt-5 text-white/65">WhatsApp: <Link href={whatsAppUrl} className="text-electric">+91 9432369729</Link></p>
          <p className="mt-2 text-white/65">Instagram: <Link href={`https://instagram.com/${instagramHandle}`} className="text-plasma">@{instagramHandle}</Link></p>
          <p className="mt-2 text-white/65">Agency: AiVox</p>
        </div>
        <ContactForm />
      </div>
    </main>
  );
}
