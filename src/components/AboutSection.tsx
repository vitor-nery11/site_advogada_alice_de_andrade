import React, { useLayoutEffect, useRef } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsapSetup';

const PRINCIPLES = [
  {
    index: '01',
    title: 'Rigor técnico sem juridiquês',
    description:
      'Fundamentação sólida traduzida em orientação objetiva, para que você compreenda cada alternativa e decida com clareza.',
  },
  {
    index: '02',
    title: 'Discrição e sigilo absoluto',
    description:
      'Tratamento reservado de questões previdenciárias, criminais, patrimoniais e empresariais, em estrita observância ética.',
  },
  {
    index: '03',
    title: 'Condução direta e próxima',
    description:
      'Cada caso é estudado individualmente — sem soluções genéricas — com acompanhamento transparente do início ao desfecho.',
  },
];

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  /* One restrained container reveal + clean clip-path photo reveal (Emil Kowalski pattern) */
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-reveal="about-media"]', {
        clipPath: 'inset(0 0 12% 0)',
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'clipPath,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('[data-reveal="about-copy"]', {
        y: 16,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 84%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sobre"
      className="relative scroll-mt-24 bg-[#140407] py-24 sm:py-32 text-[#F7F2EA]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 lg:items-start">
          {/* Editorial Photography Column (5 cols) */}
          <div data-reveal="about-media" className="lg:col-span-5">
            <figure>
              <div className="overflow-hidden rounded-2xl border border-[#F7F2EA]/12 bg-[#1D060B]">
                <img
                  src="/images/editorial-detail.jpg"
                  alt="Dossiê jurídico encadernado em marfim com laço vinho e caneta tinteiro sobre mármore escuro"
                  loading="lazy"
                  className="aspect-[4/4.3] w-full object-cover"
                />
              </div>
              <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F7F2EA]/12 pt-4 text-xs text-[#F7F2EA]/65">
                <div>
                  <p className="font-medium text-[#F7F2EA]">Edifício Cidade de Ilhéus</p>
                  <p className="mt-0.5">R. Cel. Paiva, 14 · Centro, Ilhéus — BA</p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-[#FCC221]">
                  <Star className="h-3.5 w-3.5 fill-[#FCC221]" />
                  <span className="tabular-nums-clean font-semibold">5,0</span>
                  <span className="text-[#F7F2EA]/55">no Google</span>
                </div>
              </figcaption>
            </figure>
          </div>

          {/* Editorial Manifesto & Principles Column (7 cols) */}
          <div data-reveal="about-copy" className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FCC221]">
              02 / O Escritório
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-medium text-[#F7F2EA] sm:text-4xl lg:text-[2.9rem]">
              Uma advocacia contemporânea construída sobre confiança real.
            </h2>

            <div className="mt-7 max-w-[60ch] space-y-4 text-base leading-[1.7] text-[#F7F2EA]/76">
              <p>
                Com sede no Centro de <strong className="font-medium text-[#F7F2EA]">Ilhéus — BA</strong>{' '}
                (Edifício Cidade de Ilhéus), o escritório{' '}
                <strong className="font-medium text-[#F7F2EA]">Dra. Alice de Andrade</strong>{' '}
                oferece assessoria jurídica moderna, ágil e criteriosa, com foco em{' '}
                <strong className="font-medium text-[#FCC221]">Direito Previdenciário</strong> e
                atuação integrada nas esferas Criminal, Civil, do Consumidor, Tributária e
                Trabalhista.
              </p>
              <p>
                Cada atendimento combina escuta atenta, análise documental aprofundada e comunicação
                transparente — presencialmente em Ilhéus ou por videoconferência em todo o país.
              </p>
            </div>

            {/* Clean Hairline Ledger of Principles (zero nested card-inside-card clutter) */}
            <div className="mt-12 divide-y divide-[#F7F2EA]/12 border-y border-[#F7F2EA]/12">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.index}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6 sm:items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-3.5">
                    <span className="tabular-nums-clean text-xs font-semibold tracking-[0.14em] text-[#FCC221]/85">
                      {item.index}
                    </span>
                    <h3 className="text-base font-medium text-[#F7F2EA]">{item.title}</h3>
                  </div>
                  <p className="sm:col-span-7 text-sm leading-[1.65] text-[#F7F2EA]/66">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <a
                href="#contato"
                className="btn-press hover-arrow-x inline-flex items-center gap-2 text-sm font-semibold text-[#FCC221] hover:text-[#FFE07A]"
              >
                <span>Conversar sobre o seu caso com sigilo</span>
                <ArrowRight className="arrow-shift-x h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
