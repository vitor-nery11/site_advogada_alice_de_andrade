import React, { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsapSetup';

const STEPS = [
  {
    number: '01',
    title: 'Escuta Qualificada',
    description:
      'Recebemos sua demanda em sigilo absoluto para compreender o contexto, revisar documentos e identificar urgências.',
  },
  {
    number: '02',
    title: 'Diagnóstico & Estratégia',
    description:
      'Apresentamos um plano jurídico claro com caminhos possíveis, riscos mapeados, prazos estimados e honorários transparentes.',
  },
  {
    number: '03',
    title: 'Atuação Técnica Precisa',
    description:
      'Executamos a estratégia definida com rigor probatório — na via administrativa, preventiva, extrajudicial ou judicial.',
  },
  {
    number: '04',
    title: 'Acompanhamento Claro',
    description:
      'Você recebe atualizações objetivas em linguagem acessível a cada etapa relevante, sem precisar cobrar retornos.',
  },
];

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-reveal="process"]', {
        y: 16,
        opacity: 0,
        duration: 0.48,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 86%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="metodo"
      className="relative scroll-mt-24 bg-[#EFE7DC] py-24 sm:py-32 text-[#190D10]"
    >
      <div data-reveal="process" className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#901B2D]">
              03 / Método de Trabalho
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-medium text-[#190D10] sm:text-4xl lg:text-[2.9rem]">
              Previsibilidade e clareza em cada etapa.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-[46ch] text-[15px] leading-[1.65] text-[#4A383C]">
              Um fluxo direto para transformar incerteza jurídica em decisões fundamentadas e
              acompanhamento contínuo.
            </p>
          </div>
        </div>

        {/* Architectural 4-Column Hairline Runway (zero circular badge boxes) */}
        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[#190D10]/14 pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((step) => (
            <div key={step.number} className="flex flex-col">
              <span className="tabular-nums-clean text-4xl sm:text-5xl font-light tracking-[-0.04em] text-[#901B2D]/35">
                {step.number}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-[#190D10]">{step.title}</h3>
              <p className="mt-2.5 max-w-[34ch] text-sm sm:text-[15px] leading-[1.65] text-[#4A383C]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
