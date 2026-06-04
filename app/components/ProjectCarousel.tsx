import { projects } from "../lib/data";

export function ProjectCarousel() {
  return (
    <div className="no-scrollbar flex snap-x gap-5 overflow-x-auto pb-4">
      {projects.map((project, index) => (
        <article key={project.title} className="glass-panel min-w-[86%] snap-center rounded-[2rem] p-6 md:min-w-[520px]">
          <div className="mb-6 flex items-center justify-between">
            <span className="rounded-full border border-electric/30 px-3 py-1 text-xs text-electric">Case Study 0{index + 1}</span>
            <span className="h-3 w-3 rounded-full bg-electric shadow-glow" />
          </div>
          <h3 className="text-2xl font-semibold">{project.title}</h3>
          <div className="mt-5 grid gap-4 text-sm leading-6 text-white/68">
            <p><span className="text-white">Problem:</span> {project.problem}</p>
            <p><span className="text-white">Solution:</span> {project.solution}</p>
            <p><span className="text-white">Business Outcome:</span> {project.outcome}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span key={item} className="rounded-full bg-white/8 px-3 py-1 text-xs text-white/70">{item}</span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
