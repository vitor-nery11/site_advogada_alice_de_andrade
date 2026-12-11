import React, { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsapSetup';

const STEPS = [
  {
    number: '01',
    title: 'Escuta Qualificada',
    description:
      'Recebemos sua demanda em sigilo absoluto para compreender o contexto, analisar documentos e mapear urgências.',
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
      'Executamos a estratégia definida com rigor probatório — seja na via preventiva, extrajudicial, negocial ou judicial.',
  },
  {
    number: '04',
    title: 'Acompanhamento Claro',
    description:
      'Você recebe atualizações objetivas em linguagem acessível em cada movimentação relevante, sem precisar cobrar retornos.',
  },
];

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsWrapRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-gsap="process-head"]', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 84%',
          once: true,
        },
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stepsWrapRef.current,
          start: 'top 85%',
          once: true,
        },
      });

      tl.from('[data-gsap="process-line"]', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.85,
        ease: 'power2.out',
        clearProps: 'transform',
      }).from(
        '[data-gsap="process-step"]',
        {
          y: 42,
          opacity: 0,
          scale: 0.96,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        0.1
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="metodo"
      className="relative scroll-mt-20 bg-[#F3ECE2] py-20 sm:py-28 text-[#1F1114]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-gsap="process-head"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#901B2D]"
          >
            <span className="h-px w-6 bg-[#901B2D]" />
            Método de Trabalho
            <span className="h-px w-6 bg-[#901B2D]" />
          </span>
          <h2
            data-gsap="process-head"
            className="mt-3 font-serif-editorial text-3xl font-semibold leading-tight text-[#1F1114] sm:text-4xl lg:text-5xl"
          >
            Previsibilidade e clareza em cada etapa do seu atendimento.
          </h2>
          <p
            data-gsap="process-head"
            className="mt-4 text-base leading-relaxed text-[#473338] sm:text-lg"
          >
            Um fluxo estruturado para transformar incerteza jurídica em decisões seguras e
            acompanhamento transparente.
          </p>
        </div>

        <div
          ref={stepsWrapRef}
          className="relative mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* Connecting hairline on desktop */}
          <div
            data-gsap="process-line"
            aria-hidden="true"
            className="pointer-events-none absolute left-12 right-12 top-11 hidden h-px bg-gradient-to-r from-[#901B2D]/20 via-[#B37E08]/55 to-[#901B2D]/20 lg:block"
          />

          {STEPS.map((step, index) => (
            <div key={step.number} data-gsap="process-step" className="h-full">
              <div className="relative flex h-full flex-col rounded-2xl border border-[#901B2D]/12 bg-[#FDFBF8] p-7 shadow-[0_10px_30px_rgba(31,17,20,0.04)] transition-all duration-300 hover:border-[#901B2D]/30 hover:shadow-[0_16px_40px_rgba(144,27,45,0.08)]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#901B2D] font-serif-editorial text-lg font-semibold text-[#FCC221] shadow-md">
                    {step.number}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A5F05]">
                    Etapa {index + 1}
                  </span>
                </div>

                <h3 className="mt-6 font-serif-editorial text-2xl font-semibold text-[#1F1114]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#473338]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
