import React from 'react';
import { AliceLogo } from './AliceLogo';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#F7F2EA]/10 bg-[#0F0305] text-[#F7F2EA]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md">
            <a href="#inicio" aria-label="Voltar ao topo">
              <AliceLogo variant="horizontal" className="h-11 w-auto" />
            </a>
            <p className="mt-4 max-w-[44ch] text-sm leading-[1.65] text-[#F7F2EA]/60">
              Atuação nas áreas Previdenciária, Criminal, Civil, Consumidor, Tributária e
              Trabalhista com rigor técnico, discrição e proximidade.
            </p>
            <div className="mt-5 space-y-1.5 text-xs text-[#F7F2EA]/62">
              <p>R. Cel. Paiva, 14 — Centro, Ilhéus — BA, 45653-310 (Edifício Cidade de Ilhéus)</p>
              <p className="tabular-nums-clean">
                <a
                  href="tel:+5573991663676"
                  className="text-[#F7F2EA]/80 transition-colors duration-150 hover:text-[#FCC221]"
                >
                  (73) 99166-3676
                </a>{' '}
                · Seg a Sex, até as 18:00
              </p>
            </div>
          </div>

          <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-7 gap-y-3 text-sm lg:pt-1">
            <a href="#inicio" className="text-[#F7F2EA]/65 transition-colors duration-150 hover:text-[#F7F2EA]">
              Início
            </a>
            <a href="#atuacao" className="text-[#F7F2EA]/65 transition-colors duration-150 hover:text-[#F7F2EA]">
              Áreas de Atuação
            </a>
            <a href="#sobre" className="text-[#F7F2EA]/65 transition-colors duration-150 hover:text-[#F7F2EA]">
              Escritório
            </a>
            <a href="#metodo" className="text-[#F7F2EA]/65 transition-colors duration-150 hover:text-[#F7F2EA]">
              Método
            </a>
            <a href="#duvidas" className="text-[#F7F2EA]/65 transition-colors duration-150 hover:text-[#F7F2EA]">
              Dúvidas
            </a>
            <a href="#contato" className="text-[#F7F2EA]/65 transition-colors duration-150 hover:text-[#F7F2EA]">
              Contato
            </a>
          </nav>
        </div>

        <div className="my-8 h-px w-full bg-[#F7F2EA]/10" />

        <div className="flex flex-col gap-3 text-xs text-[#F7F2EA]/44 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Dra. Alice de Andrade Advocacia. Todos os direitos reservados.</p>
          <p>
            Conteúdo de caráter estritamente informativo, em conformidade com o Provimento 205/2021
            da OAB.
          </p>
        </div>
      </div>
    </footer>
  );
};
