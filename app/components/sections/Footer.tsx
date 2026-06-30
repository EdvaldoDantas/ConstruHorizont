import { BrandMark } from "../BrandMark";

export function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-[#0a1d33] py-12 text-gray-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <BrandMark className="mb-4" showSubtitle={false} />
            <p className="mb-6 max-w-sm text-sm">
              Especialistas em transformar visões em realidade estruturada através de arquitetura inovadora e fiscalização rigorosa.
            </p>
            <div className="flex gap-4">
              <a href="#" className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-800 transition hover:bg-brand-secondary hover:text-white">
                in
              </a>
              <a href="#" className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-800 transition hover:bg-brand-secondary hover:text-white">
                ig
              </a>
              <a href="#" className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-800 transition hover:bg-brand-secondary hover:text-white">
                fb
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-bold text-white">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="transition hover:text-white">Início</a></li>
              <li><a href="#sobre" className="transition hover:text-white">Sobre a Empresa</a></li>
              <li><a href="#servicos" className="transition hover:text-white">Serviços</a></li>
              <li><a href="#projetos" className="transition hover:text-white">Portfólio</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-bold text-white">Serviços</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#servicos" className="transition hover:text-white">Arquitetura</a></li>
              <li><a href="#servicos" className="transition hover:text-white">Fiscalização de Obras</a></li>
              <li><a href="#servicos" className="transition hover:text-white">Gestão de Projetos</a></li>
              <li><a href="#servicos" className="transition hover:text-white">Consultoria</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between border-t border-gray-800 pt-8 text-xs md:flex-row">
          <p>© 2026 CONSTRUHORIZONT. Todos os direitos reservados.</p>
          <div className="mt-4 space-x-4 md:mt-0">
            <a href="#" className="transition hover:text-white">Termos de Uso</a>
            <a href="#" className="transition hover:text-white">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
