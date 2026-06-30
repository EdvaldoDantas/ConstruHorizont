export function ContactSection() {
  return (
    <section id="contato" className="bg-brand-primary py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.3em] text-brand-accent">
              Fale Conosco
            </p>
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">
              Pronto para iniciar seu projeto?
            </h2>
            <p className="mb-8 leading-relaxed text-gray-300">
              Nossa equipe está preparada para entender suas necessidades e apresentar a melhor solução em arquitetura e fiscalização para a sua obra.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white/10 text-brand-accent">
                  <span aria-hidden="true">◎</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold">Nosso Escritório</h3>
                  <p className="text-gray-400">Av. Principal, 1000 - Centro Comercial<br />Luanda, Angola</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white/10 text-brand-accent">
                  <span aria-hidden="true">✆</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold">Telefone</h3>
                  <p className="text-gray-400">+244 900 000 000</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white/10 text-brand-accent">
                  <span aria-hidden="true">✉</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold">E-mail</h3>
                  <p className="text-gray-400">contato@construhorizont.co.ao</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-8 text-gray-800 shadow-2xl">
            <h3 className="mb-6 text-2xl font-bold text-brand-primary">Envie uma Mensagem</h3>
            <form className="space-y-4">
              <div>
                <label htmlFor="nome" className="mb-1 block text-sm font-medium text-gray-700">
                  Nome Completo
                </label>
                <input id="nome" type="text" required className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none transition focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary" />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">
                    E-mail
                  </label>
                  <input id="email" type="email" required className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none transition focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary" />
                </div>
                <div>
                  <label htmlFor="telefone" className="mb-1 block text-sm font-medium text-gray-700">
                    Telefone
                  </label>
                  <input id="telefone" type="tel" className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none transition focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary" />
                </div>
              </div>

              <div>
                <label htmlFor="assunto" className="mb-1 block text-sm font-medium text-gray-700">
                  Assunto
                </label>
                <select id="assunto" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 outline-none transition focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary">
                  <option>Orçamento de Projeto de Arquitetura</option>
                  <option>Serviço de Fiscalização</option>
                  <option>Consultoria Técnica</option>
                  <option>Outros</option>
                </select>
              </div>

              <div>
                <label htmlFor="mensagem" className="mb-1 block text-sm font-medium text-gray-700">
                  Mensagem
                </label>
                <textarea id="mensagem" rows={4} required className="w-full resize-none rounded-lg border border-gray-300 px-4 py-2 outline-none transition focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary" />
              </div>

              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-4 py-3 font-bold text-white transition hover:bg-brand-secondary">
                <span>Enviar Mensagem</span>
                <span aria-hidden="true">→</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
