const services = [
  {
    title: "Projetos de Arquitetura",
    description:
      "Desenvolvimento de projetos residenciais, comerciais e corporativos com foco em estética, funcionalidade e sustentabilidade.",
    icon: "✦",
    accent: "border-brand-secondary bg-blue-50 text-brand-secondary",
  },
  {
    title: "Fiscalização de Obras",
    description:
      "Acompanhamento rigoroso da execução para garantir conformidade técnica, prazo e controle de custos.",
    icon: "✓",
    accent: "border-brand-accent bg-orange-50 text-brand-accent",
  },
  {
    title: "Gestão e Coordenação",
    description:
      "Gerenciamento completo do projeto, coordenando diferentes especialidades para uma execução harmoniosa.",
    icon: "▣",
    accent: "border-brand-primary bg-gray-100 text-brand-primary",
  },
  {
    title: "Laudos e Vistorias",
    description:
      "Emissão de laudos técnicos, vistorias cautelares e relatórios detalhados sobre patologias construtivas.",
    icon: "◌",
    accent: "border-brand-primary bg-gray-100 text-brand-primary",
  },
  {
    title: "Arquitetura de Interiores",
    description:
      "Planejamento e design de espaços internos, otimizando conforto, iluminação e materiais de acabamento.",
    icon: "◈",
    accent: "border-brand-secondary bg-blue-50 text-brand-secondary",
  },
  {
    title: "Consultoria Técnica",
    description:
      "Assessoria estratégica para decisões de investimento, viabilidade e adequação normativa.",
    icon: "↗",
    accent: "border-brand-accent bg-orange-50 text-brand-accent",
  },
];

export function ServicesSection() {
  return (
    <section id="servicos" className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.3em] text-brand-secondary">
            Áreas de Atuação
          </p>
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Nossos Serviços
          </h2>
          <p className="text-gray-600">
            Oferecemos soluções completas para garantir o sucesso do seu empreendimento, do papel à realidade.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-xl border-t-4 bg-white p-8 shadow-md transition hover:shadow-xl"
            >
              <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-lg text-2xl ${service.accent}`}>
                <span aria-hidden="true">{service.icon}</span>
              </div>
              <h3 className="mb-3 text-xl font-bold text-gray-900">{service.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
