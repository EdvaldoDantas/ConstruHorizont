"use client";

import { useState } from "react";
import { BrandMark } from "./BrandMark";

const links = [
  { href: "#home", label: "Início" },
  { href: "#sobre", label: "Sobre Nós" },
  { href: "#servicos", label: "Serviços" },
  { href: "#projetos", label: "Projetos" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full bg-white/95 shadow-md backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandMark />

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition hover:text-brand-secondary"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            className="rounded-full bg-brand-accent px-5 py-2.5 text-sm font-bold text-white shadow-lg transition hover:bg-orange-600"
          >
            Fale Conosco
          </a>
        </div>

        <button
          type="button"
          className="rounded-md p-2 text-gray-600 transition hover:text-brand-primary md:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label="Abrir menu"
          aria-expanded={isOpen}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
            <path
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {isOpen ? (
        <div className="border-t bg-white md:hidden">
          <div className="space-y-1 px-4 py-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 transition hover:bg-gray-50 hover:text-brand-secondary"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              className="block rounded-md px-3 py-2 text-base font-bold text-brand-accent"
              onClick={() => setIsOpen(false)}
            >
              Fale Conosco
            </a>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
