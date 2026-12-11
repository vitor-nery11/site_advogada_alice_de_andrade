import React, { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsapSetup';

export interface PracticeArea {
  id: string;
  index: string;
  title: string;
  category: 'previdenciario-trabalhista' | 'civel-consumidor' | 'criminal-tributario';
  tag: string;
  featured?: boolean;
  description: string;
  highlights: string[];
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'previdenciario',
    index: '01',
    title: 'Direito Previdenciário',
    category: 'previdenciario-trabalhista',
    tag: 'Especialidade',
    featured: true,
    description:
      'Atuação dedicada em aposentadorias, benefícios por incapacidade, pensões, BPC/LOAS, revisões e planejamento previdenciário completo.',
    highlights: [
      'Aposentadorias, auxílios e BPC/LOAS no INSS e Justiça',
      'Planejamento previdenciário e revisão de benefícios',
    ],
  },
  {
    id: 'criminal',
    index: '02',
    title: 'Direito Criminal',
    category: 'criminal-tributario',
    tag: 'Defesa Penal',
    description:
      'Defesa técnica firme, discreta e estratégica em todas as fases da persecução penal, assegurando o devido processo legal e garantias fundamentais.',
    highlights: [
      'Acompanhamento em inquéritos, delegacias e audiências',
      'Defesa em processos criminais, recursos e habeas corpus',
    ],
  },
  {
    id: 'civil',
    index: '03',
    title: 'Direito Civil',
    category: 'civel-consumidor',
    tag: 'Cível & Patrimônio',
    description:
      'Soluções jurídicas para contratos, obrigações, responsabilidade civil, indenizações e proteção patrimonial na esfera judicial e extrajudicial.',
    highlights: [
      'Elaboração, revisão e rescisão de contratos',
      'Ações indenizatórias, cobranças e tutela patrimonial',
    ],
  },
  {
    id: 'consumidor',
    index: '04',
    title: 'Direito do Consumidor',
    category: 'civel-consumidor',
    tag: 'Relações de Consumo',
    description:
      'Proteção contra práticas abusivas, falhas na prestação de serviços, cobranças indevidas, negativações injustas e conflitos bancários ou de saúde.',
    highlights: [
      'Revisão de cláusulas e cobranças abusivas',
      'Defesa em danos materiais, morais e contratos bancários',
    ],
  },
  {
    id: 'tributario',
    index: '05',
    title: 'Direito Tributário',
    category: 'criminal-tributario',
    tag: 'Fiscal & Tributário',
    description:
      'Assessoria estratégica para pessoas físicas e empresas em questões fiscais, defesas administrativas e judiciais e redução segura de passivos.',
    highlights: [
      'Defesa em execuções fiscais e autos de infração',
      'Planejamento tributário e revisão de cobranças fiscais',
    ],
  },
  {
    id: 'trabalhista',
    index: '06',
    title: 'Direito Trabalhista',
    category: 'previdenciario-trabalhista',
    tag: 'Relações de Trabalho',
    description:
      'Atuação criteriosa em direitos decorrentes da relação de trabalho, rescisões, verbas salariais, acordos seguros e orientação preventiva.',
    highlights: [
      'Reclamações trabalhistas, rescisões e horas extras',
      'Acordos estruturados e consultoria trabalhista preventiva',
    ],
  },
];

type FilterKey = 'todas' | 'previdenciario-trabalhista' | 'civel-consumidor' | 'criminal-tributario';

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'todas', label: 'Todas (06)' },
  { key: 'previdenciario-trabalhista', label: 'Previdenciário & Trabalhista' },
  { key: 'civel-consumidor', label: 'Civil & Consumidor' },
  { key: 'criminal-tributario', label: 'Criminal & Tributário' },
];

interface PracticeAreasProps {
  onSelectArea: (areaTitle: string) => void;
}

export const PracticeAreas: React.FC<PracticeAreasProps> = ({ onSelectArea }) => {
  const [filter, setFilter] = useState<FilterKey>('todas');
  const sectionRef = useRef<HTMLElement>(null);

  const visibleAreas =
    filter === 'todas'
      ? PRACTICE_AREAS
      : PRACTICE_AREAS.filter((area) => area.category === filter);

  /* One restrained GSAP ScrollTrigger entrance for the section container (Emil Kowalski choreograph rule) */
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-reveal="areas"]', {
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

  const handleFilterChange = (next: FilterKey) => {
    setFilter(next);
    window.requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  return (
    <section
      ref={sectionRef}
      id="atuacao"
      className="relative scroll-mt-24 bg-[#F7F2EA] py-24 sm:py-32 text-[#190D10]"
    >
      <div data-reveal="areas" className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Swiss Editorial Section Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#901B2D]">
              01 / Áreas de Atuação
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-medium text-[#190D10] sm:text-4xl lg:text-[2.95rem]">
              Atuação técnica nas seis frentes essenciais do Direito.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pb-1">
            <p className="max-w-[44ch] text-[15px] leading-[1.65] text-[#4A383C]">
              Defesa consultiva e contenciosa com clareza estratégica, foco em Previdenciário e
              suporte jurídico completo para pessoas e empresas.
            </p>
          </div>
        </div>

        {/* Clean Filter Strip — instant state switch, no sluggish cross-stagger */}
        <div className="mt-10 sm:mt-12">
          <div
            role="tablist"
            aria-label="Filtrar áreas de atuação"
            className="flex flex-wrap items-center gap-2 sm:inline-flex sm:flex-nowrap sm:gap-1 sm:rounded-full sm:border sm:border-[#190D10]/10 sm:bg-[#EDE4D8]/80 sm:p-1"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(tab.key)}
                  className={`btn-press tabular-nums-clean whitespace-nowrap rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#901B2D] ${
                    active
                      ? 'bg-[#190D10] text-[#F7F2EA]'
                      : 'border border-[#190D10]/12 bg-[#EDE4D8]/70 text-[#4A383C] hover:text-[#190D10] sm:border-transparent sm:bg-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural Hairline Editorial Matrix (zero SaaS card clutter) */}
        <div className="mt-10 grid grid-cols-1 gap-x-10 lg:gap-x-12 md:grid-cols-2 lg:grid-cols-3">
          {visibleAreas.map((area) => (
            <article
              key={area.id}
              className={`group relative flex flex-col justify-between border-t py-8 sm:py-10 transition-colors duration-150 ${
                area.featured
                  ? 'border-t-2 border-[#901B2D]'
                  : 'border-[#190D10]/14 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#901B2D]/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="tabular-nums-clean text-xs font-semibold tracking-[0.14em] text-[#901B2D]">
                    {area.index}
                  </span>
                  <span
                    className={`text-[11px] font-medium uppercase tracking-[0.14em] ${
                      area.featured ? 'text-[#901B2D]' : 'text-[#736065]'
                    }`}
                  >
                    {area.tag}
                  </span>
                </div>

                <h3 className="mt-6 text-xl sm:text-[1.4rem] font-semibold text-[#190D10] transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[#901B2D]">
                  {area.title}
                </h3>

                <p className="mt-3 max-w-[42ch] text-sm sm:text-[15px] leading-[1.65] text-[#4A383C]">
                  {area.description}
                </p>

                <ul className="mt-6 space-y-2 border-t border-[#190D10]/10 pt-4">
                  {area.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#4A383C]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#901B2D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onSelectArea(area.title)}
                  className="btn-press hover-arrow inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#190D10] hover:text-[#901B2D] cursor-pointer focus:outline-none focus-visible:underline"
                >
                  <span>Consultar sobre esta área</span>
                  <ArrowUpRight className="arrow-shift h-4 w-4 text-[#901B2D]" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
