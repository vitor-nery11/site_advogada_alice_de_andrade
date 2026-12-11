import React, { useLayoutEffect, useRef } from 'react';
import { Award, MessageSquareText, Lock, ArrowRight, Star } from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';
import { AliceLogo } from './AliceLogo';
import { gsap, prefersReducedMotion } from '../lib/gsapSetup';

const PILLARS = [
  {
    icon: Award,
    title: 'Rigor técnico sem juridiquês',
    description:
      'Fundamentação sólida aliada a uma comunicação objetiva, para que você compreenda cada alternativa e tome decisões seguras.',
  },
  {
    icon: Lock,
    title: 'Discrição e sigilo absoluto',
    description:
      'Tratamento reservado de informações patrimoniais, familiares e societárias, respeitando rigorosamente os deveres éticos da advocacia.',
  },
  {
    icon: MessageSquareText,
    title: 'Atendimento direto e próximo',
    description:
      'Cada demanda é estudada de forma artesanal, sem fórmulas genéricas, com acompanhamento próximo do início ao desfecho.',
  },
];

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-gsap="about-photo"]', {
        x: -38,
        opacity: 0,
        scale: 0.96,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('[data-gsap="about-crest"]', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        delay: 0.18,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('[data-gsap="about-text"]', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-gsap="about-right"]',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('[data-gsap="about-pillar"]', {
        y: 36,
        opacity: 0,
        scale: 0.96,
        duration: 0.7,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-gsap="about-pillars"]',
          start: 'top 88%',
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
      className="relative scroll-mt-20 overflow-hidden bg-[#22060C] py-20 sm:py-28 text-[#FAF6F0]"
    >
      {/* Ambient wine glow */}
      <div
        className="pointer-events-none absolute -right-40 top-1/4 h-[460px] w-[460px] rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #901B2D 0%, transparent 70%)' }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Visual Left */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                data-gsap="about-photo"
                className="overflow-hidden rounded-[1.75rem] border border-[#FCC221]/25 shadow-[0_28px_70px_rgba(0,0,0,0.55)]"
              >
                <img
                  src="/images/editorial-detail.jpg"
                  alt="Dossiê jurídico encadernado em marfim com laço vinho e caneta tinteiro sobre mármore escuro"
                  className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              {/* Floating Brand Crest Card */}
              <div
                data-gsap="about-crest"
                className="mt-5 sm:mt-0 sm:absolute sm:-bottom-7 sm:-right-6 rounded-2xl border border-[#FCC221]/30 bg-[#180509]/95 p-5 shadow-2xl backdrop-blur-md"
              >
                <div className="flex items-center gap-4">
                  <AliceLogo variant="emblem" className="h-12 w-auto shrink-0" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FCC221]">
                      Edifício Cidade de Ilhéus
                    </p>
                    <p className="mt-0.5 font-serif-editorial text-lg font-semibold text-[#FAF6F0]">
                      Centro • Ilhéus - BA
                    </p>
                    <div className="mt-1 flex items-center gap-1.5 text-xs text-[#FAF6F0]/75">
                      <div className="flex items-center gap-0.5 text-[#FCC221]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-[#FCC221]" />
                        ))}
                      </div>
                      <span>5,0 no Google</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Institutional Narrative Right */}
          <div className="lg:col-span-7" data-gsap="about-right">
            <div>
              <span
                data-gsap="about-text"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FCC221]"
              >
                <span className="h-px w-8 bg-[#FCC221]" />
                Sobre o Escritório
              </span>

              <h2
                data-gsap="about-text"
                className="mt-3 font-serif-editorial text-3xl font-semibold leading-tight text-[#FAF6F0] sm:text-4xl lg:text-5xl"
              >
                Uma advocacia contemporânea construída sobre confiança real.
              </h2>

              <p
                data-gsap="about-text"
                className="mt-6 text-base leading-relaxed text-[#FAF6F0]/80 sm:text-lg"
              >
                Com sede no coração de <strong className="font-semibold text-[#FAF6F0]">Ilhéus - BA</strong>{' '}
                (Edifício Cidade de Ilhéus), o escritório{' '}
                <strong className="font-semibold text-[#FAF6F0]">Dra. Alice de Andrade</strong>{' '}
                oferece assessoria jurídica moderna, ágil e criteriosa, com destaque em{' '}
                <strong className="font-semibold text-[#FCC221]">Direito Previdenciário</strong> e
                atuação integrada nas esferas Criminal, Civil, do Consumidor, Tributária e
                Trabalhista.
              </p>

              <p
                data-gsap="about-text"
                className="mt-4 text-sm sm:text-base leading-relaxed text-[#FAF6F0]/70"
              >
                Cada cliente recebe escuta atenta, estratégia sob medida e linguagem acessível,
                tanto no atendimento presencial em Ilhéus quanto no suporte digital em todo o país.
              </p>
            </div>

            {/* Three Pillars with dark React Bits SpotlightCard */}
            <div data-gsap="about-pillars" className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} data-gsap="about-pillar" className="h-full">
                    <SpotlightCard
                      theme="dark"
                      spotlightColor="#FCC221"
                      intensity={0.16}
                      borderGlow={0.45}
                      className="h-full !rounded-2xl border border-[#FCC221]/15 !bg-[#180509]/85 !p-5"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#901B2D]/45 text-[#FCC221]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 font-serif-editorial text-xl font-semibold text-[#FAF6F0]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#FAF6F0]/70">
                        {pillar.description}
                      </p>
                    </SpotlightCard>
                  </div>
                );
              })}
            </div>

            <div data-gsap="about-text" className="mt-9">
              <a
                href="#contato"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#FCC221] transition-colors hover:text-[#FFE07A]"
              >
                <span>Conversar sobre o seu caso com sigilo</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
