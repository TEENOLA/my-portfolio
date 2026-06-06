import { projects } from "../data/projects";

function Projects() {
  return (
    <section id="work" className="px-8 md:px-16 lg:px-24 py-32">
      <p className="font-mono text-[12px] text-green-matrix uppercase tracking-widest mb-4">
        Selected Work
      </p>

      <h2 className="font-syne font-extrabold text-[clamp(2rem,5vw,3.5rem)] text-[#e8e8e2] mb-8">
        Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-dark-border">
        {projects.map((project) => (
          <a
            key={project.id}
            href={project.link}
            className="bg-dark-card p-8 flex flex-col gap-4 hover:bg-[#141414] transition-colors duration-200 group"
          >
            <div className="flex items-start justify-between">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#444]">
                {String(project.id).padStart(2, "0")}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#444]">
                {project.status}
              </span>
            </div>

            <h3 className="font-syne font-bold text-[1.25rem] text-[#e8e8e2] group-hover:text-green-matrix transition-colors duration-200">
              {project.title}
            </h3>

            <p className="font-mono text-[13px] text-[#666] leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-auto pt-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] uppercase tracking-widest text-[#444] border border-dark-border px-2 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Projects;
