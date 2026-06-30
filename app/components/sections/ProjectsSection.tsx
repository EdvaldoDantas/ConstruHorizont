const projects = [
  {
    title: "Edifício Comercial Horizonte",
    category: "Fiscalização",
    image: "https://placehold.co/600x400/222222/FFFFFF?text=Edificio+Comercial",
  },
  {
    title: "Residência Vila Nova",
    category: "Arquitetura",
    image: "https://placehold.co/600x400/333333/FFFFFF?text=Residencia+Moderna",
  },
  {
    title: "Sede Corporativa Tech",
    category: "Arquitetura & Fiscalização",
    image: "https://placehold.co/600x400/444444/FFFFFF?text=Reforma+Corporativa",
  },
];

export function ProjectsSection() {
  return (
    <section id="projetos" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.3em] text-brand-secondary">
              Portfólio
            </p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Projetos em Destaque
            </h2>
          </div>
          <a href="#contato" className="flex items-center gap-2 font-semibold text-brand-primary transition hover:text-brand-secondary">
            Ver todos os projetos <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title} className="group relative overflow-hidden rounded-xl shadow-md">
              <img
                src={project.image}
                alt={project.title}
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-brand-primary/90 to-transparent p-6 opacity-0 transition duration-300 group-hover:opacity-100">
                <span className="mb-1 text-sm font-bold text-brand-accent">{project.category}</span>
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
