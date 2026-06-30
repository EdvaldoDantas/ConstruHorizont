export function HeroSection() {
  return (
    <section id="home" className="hero-pattern pt-32 pb-20 text-white md:pt-48 md:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="md:w-2/3">
          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Excelência em <span className="text-brand-accent">Fiscalização</span> e <span className="text-blue-300">Arquitetura</span>
          </h1>
          <p className="mb-10 max-w-2xl text-lg text-gray-200 md:text-xl">
            Garantimos a qualidade, segurança e inovação do seu projeto, desde a concepção arquitetônica até a entrega final da obra.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#servicos"
              className="rounded-full bg-brand-accent px-8 py-3 text-center font-bold text-white shadow-lg transition hover:bg-orange-600"
            >
              Conheça Nossos Serviços
            </a>
            <a
              href="#contato"
              className="rounded-full border-2 border-white px-8 py-3 text-center font-bold text-white transition hover:bg-white hover:text-brand-primary"
            >
              Solicitar Orçamento
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
