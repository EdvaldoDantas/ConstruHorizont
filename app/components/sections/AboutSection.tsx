export function AboutSection() {
  return (
    <section id="sobre" className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <img
            src="https://placehold.co/800x600/0F2A4A/FFFFFF?text=Engenheiros+Trabalhando"
            alt="Equipe Construhorizont"
            className="h-96 w-full rounded-lg object-cover shadow-xl"
          />
        </div>

        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.3em] text-brand-secondary">
            Quem Somos
          </p>
          <h2 className="mb-6 text-3xl font-bold text-gray-900 md:text-4xl">
            Compromisso com a Visão e Execução Perfeita
          </h2>
          <p className="mb-4 leading-relaxed text-gray-600">
            A <strong>CONSTRUHORIZONT</strong> é uma empresa especializada em unir a criatividade da arquitetura com o rigor técnico da fiscalização de obras.
          </p>
          <p className="mb-6 leading-relaxed text-gray-600">
            Com uma equipe multidisciplinar de arquitetos, engenheiros e fiscais experientes, atuamos de forma transparente para proteger o investimento dos clientes e assegurar durabilidade e funcionalidade.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6">
            <div className="border-l-4 border-brand-accent pl-4">
              <h3 className="text-2xl font-bold text-brand-primary">15+</h3>
              <p className="text-sm text-gray-500">Anos de Experiência</p>
            </div>
            <div className="border-l-4 border-brand-secondary pl-4">
              <h3 className="text-2xl font-bold text-brand-primary">200+</h3>
              <p className="text-sm text-gray-500">Projetos Concluídos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
