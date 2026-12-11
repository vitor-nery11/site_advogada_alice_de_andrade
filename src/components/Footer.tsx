import React, { useLayoutEffect, useRef } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { AliceLogo } from './AliceLogo';
import { gsap, prefersReducedMotion } from '../lib/gsapSetup';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const footer = footerRef.current;
    if (!footer || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-gsap="footer-item"]', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: footer,
          start: 'top 92%',
          once: true,
        },
      });
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="border-t border-[#FCC221]/15 bg-[#120306] text-[#FAF6F0]"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md" data-gsap="footer-item">
            <a href="#inicio" aria-label="Voltar ao topo">
              <AliceLogo variant="horizontal" className="h-12 w-auto" />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#FAF6F0]/65">
              Atuação nas áreas Previdenciária, Criminal, Civil, Consumidor, Tributária e
              Trabalhista com rigor técnico, discrição e proximidade.
            </p>
            <div className="mt-5 space-y-2 text-xs sm:text-sm text-[#FAF6F0]/70">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FCC221]" />
                <span>
                  R. Cel. Paiva, 14 - Centro, Ilhéus - BA, 45653-310 (Edifício Cidade de Ilhéus)
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#FCC221]" />
                <a
                  href="tel:+5573991663676"
                  className="transition-colors hover:text-[#FCC221]"
                >
                  (73) 99166-3676
                </a>
                <span className="text-[#FAF6F0]/40">•</span>
                <span>Seg a Sex, até as 18:00</span>
              </p>
            </div>
          </div>

          <nav
            data-gsap="footer-item"
            aria-label="Links do rodapé"
            className="flex flex-wrap gap-x-7 gap-y-3 text-sm lg:pt-2"
          >
            <a href="#inicio" className="text-[#FAF6F0]/70 transition-colors hover:text-[#FCC221]">
              Início
            </a>
            <a href="#atuacao" className="text-[#FAF6F0]/70 transition-colors hover:text-[#FCC221]">
              Áreas de Atuação
            </a>
            <a href="#sobre" className="text-[#FAF6F0]/70 transition-colors hover:text-[#FCC221]">
              Sobre
            </a>
            <a href="#metodo" className="text-[#FAF6F0]/70 transition-colors hover:text-[#FCC221]">
              Método
            </a>
            <a href="#duvidas" className="text-[#FAF6F0]/70 transition-colors hover:text-[#FCC221]">
              Dúvidas
            </a>
            <a href="#contato" className="text-[#FAF6F0]/70 transition-colors hover:text-[#FCC221]">
              Contato
            </a>
          </nav>
        </div>

        <div className="gold-hairline my-8 h-px w-full opacity-35" />

        <div
          data-gsap="footer-item"
          className="flex flex-col gap-3 text-xs text-[#FAF6F0]/45 sm:flex-row sm:items-center sm:justify-between"
        >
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
