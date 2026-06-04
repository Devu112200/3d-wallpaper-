import { testimonials } from "../lib/data";

export function Testimonials() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {testimonials.map((testimonial, index) => (
        <figure key={testimonial.name} className="glass-panel group rounded-3xl p-6 transition hover:-translate-y-2 hover:rotate-1 hover:border-plasma/50">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-electric to-plasma font-bold text-black">
            {index + 1}
          </div>
          <blockquote className="text-lg leading-8 text-white/82">“{testimonial.quote}”</blockquote>
          <figcaption className="mt-5 text-sm font-semibold text-electric">{testimonial.name}</figcaption>
          <p className="mt-2 text-xs text-white/45 opacity-0 transition group-hover:opacity-100">Hover reveal: video testimonial slot ready for V2.</p>
        </figure>
      ))}
    </div>
  );
}
