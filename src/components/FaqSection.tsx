import React, { useLayoutEffect, useRef, useState } from 'react';
import { Plus, ArrowUpRight } from 'lucide-react';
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
      'Sim. Além do atendimento presencial no Edifício Cidade de Ilhéus (Centro, Ilhéus — BA), realizamos consultas por videoconferência com a mesma qualidade técnica e sigilo, atendendo clientes em todo o Brasil.',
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

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-reveal="faq"]', {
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
      id="duvidas"
      className="scroll-mt-24 bg-[#F7F2EA] py-24 sm:py-32 text-[#190D10]"
    >
      <div data-reveal="faq" className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#901B2D]">
              04 / Dúvidas Frequentes
            </p>
            <h2 className="mt-4 text-3xl font-medium text-[#190D10] sm:text-4xl">
              Perguntas comuns antes do primeiro contato.
            </h2>
            <p className="mt-4 max-w-[38ch] text-[15px] leading-[1.65] text-[#4A383C]">
              Se a sua dúvida for específica sobre um benefício, processo ou contrato, fale
              diretamente com o escritório.
            </p>
            <a
              href="#contato"
              className="btn-press hover-arrow mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-[#901B2D] hover:text-[#6A1322]"
            >
              <span>Enviar sua dúvida</span>
              <ArrowUpRight className="arrow-shift h-4 w-4" />
            </a>
          </div>

          {/* Right Hairline Editorial Accordion */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#190D10]/14 border-y border-[#190D10]/14">
              {FAQS.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer focus:outline-none focus-visible:text-[#901B2D]"
                    >
                      <span className="text-base sm:text-lg font-medium text-[#190D10]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-200 ease-[var(--ease-out)] ${
                          isOpen
                            ? 'rotate-45 border-[#901B2D] bg-[#901B2D] text-[#F7F2EA]'
                            : 'border-[#190D10]/18 text-[#190D10]'
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-220 ease-[var(--ease-out)] ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[64ch] pb-6 text-sm sm:text-[15px] leading-[1.7] text-[#4A383C]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
