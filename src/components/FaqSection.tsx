import React, { useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsapSetup';

const FAQS = [
  {
    question: 'Como funciona a primeira consulta jurídica?',
    answer:
      'A consulta inicial tem como objetivo ouvir sua situação em detalhes, analisar documentos preliminares e apresentar um diagnóstico jurídico claro com os caminhos possíveis, prazos estimados e próximos passos.',
  },
  {
    question: 'O escritório realiza atendimento online para outras cidades?',
    answer:
      'Sim. Além do atendimento presencial no Edifício Cidade de Ilhéus (Centro, Ilhéus - BA), realizamos consultas por videoconferência com a mesma qualidade técnica e sigilo, atendendo clientes em todo o Brasil.',
  },
  {
    question: 'As informações enviadas pelo formulário são confidenciais?',
    answer:
      'Absolutamente. Todo contato realizado com o escritório é protegido pelo sigilo profissional previsto no Estatuto da Advocacia e tratado em conformidade com a Lei Geral de Proteção de Dados (LGPD).',
  },
  {
    question: 'Como são definidos os honorários advocatícios?',
    answer:
      'Os honorários são apresentados de forma transparente após a compreensão da complexidade da demanda, sempre em conformidade com os parâmetros éticos e a tabela da Ordem dos Advogados do Brasil (OAB).',
  },
  {
    question: 'Posso contratar apenas uma consultoria preventiva ou revisão de contrato?',
    answer:
      'Sim. Grande parte da nossa atuação envolve consultoria pontual, pareceres jurídicos, revisões contratuais e análises de risco antes da assinatura de negócios importantes, evitando litígios futuros.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-gsap="faq-head"]', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('[data-gsap="faq-item"]', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.085,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: listRef.current,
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
      id="duvidas"
      className="scroll-mt-20 bg-[#FAF6F0] py-20 sm:py-28 text-[#1F1114]"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <span
            data-gsap="faq-head"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#901B2D]"
          >
            <span className="h-px w-6 bg-[#901B2D]" />
            Perguntas Frequentes
            <span className="h-px w-6 bg-[#901B2D]" />
          </span>
          <h2
            data-gsap="faq-head"
            className="mt-3 font-serif-editorial text-3xl font-semibold leading-tight text-[#1F1114] sm:text-4xl lg:text-5xl"
          >
            Dúvidas comuns antes do primeiro contato.
          </h2>
        </div>

        <div ref={listRef} className="mt-12 space-y-3.5">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                data-gsap="faq-item"
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'border-[#901B2D]/30 bg-[#FDFBF8] shadow-[0_12px_32px_rgba(144,27,45,0.07)]'
                    : 'border-[#901B2D]/12 bg-[#FDFBF8]/75 hover:border-[#901B2D]/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#901B2D]"
                >
                  <span className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1114]">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? 'rotate-180 border-[#901B2D] bg-[#901B2D] text-[#FCC221]'
                        : 'border-[#901B2D]/20 text-[#901B2D]'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm sm:text-base leading-relaxed text-[#473338]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
