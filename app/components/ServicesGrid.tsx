import { Bot, BrainCircuit, Globe, PlugZap, Radar, Workflow } from "lucide-react";
import { services } from "../lib/data";

const icons = [Bot, BrainCircuit, Workflow, Globe, Radar, PlugZap];

export function ServicesGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {services.map((service, index) => {
        const Icon = icons[index];
        return (
          <article key={service.title} className="glass-panel group rounded-3xl p-6 transition duration-300 hover:-translate-y-2 hover:border-electric/50">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-electric/10 text-electric ring-1 ring-electric/25">
              <Icon size={24} />
            </div>
            <h3 className="text-xl font-semibold">{service.title}</h3>
            <p className="mt-3 text-sm leading-6 text-white/65">{service.description}</p>
          </article>
        );
      })}
    </div>
  );
}
