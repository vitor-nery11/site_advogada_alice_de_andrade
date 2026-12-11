import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ShieldCheck,
  Gavel,
  FileText,
  ShoppingBag,
  Landmark,
  Briefcase,
  ArrowUpRight,
} from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsapSetup';

export interface PracticeArea {
  id: string;
  title: string;
  category: 'previdenciario-trabalhista' | 'civel-consumidor' | 'criminal-tributario';
  categoryLabel: string;
  featured?: boolean;
  description: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string }>;
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'previdenciario',
    title: 'Direito Previdenciário',
    category: 'previdenciario-trabalhista',
    categoryLabel: 'Destaque',
    featured: true,
    description:
      'Atuação especializada em aposentadorias, benefícios por incapacidade, pensões, BPC/LOAS, revisões e planejamento previdenciário completo.',
    highlights: [
      'Aposentadorias, auxílios e BPC/LOAS no INSS e Justiça',
      'Planejamento previdenciário e revisão de benefícios',
    ],
    icon: ShieldCheck,
  },
  {
    id: 'criminal',
    title: 'Direito Criminal',
    category: 'criminal-tributario',
    categoryLabel: 'Defesa Penal',
    description:
      'Defesa técnica firme, discreta e estratégica em todas as fases da persecução penal, assegurando o devido processo legal e os direitos fundamentais.',
    highlights: [
      'Acompanhamento em inquéritos, delegacias e audiências',
      'Defesa em processos criminais, recursos e habeas corpus',
    ],
    icon: Gavel,
  },
  {
    id: 'civil',
    title: 'Direito Civil',
    category: 'civel-consumidor',
    categoryLabel: 'Cível & Patrimônio',
    description:
      'Soluções jurídicas para contratos, obrigações, responsabilidade civil, indenizações e proteção patrimonial na esfera judicial e extrajudicial.',
    highlights: [
      'Elaboração, revisão e rescisão de contratos',
      'Ações indenizatórias, cobranças e tutela patrimonial',
    ],
    icon: FileText,
  },
  {
    id: 'consumidor',
    title: 'Direito do Consumidor',
    category: 'civel-consumidor',
    categoryLabel: 'Cível & Patrimônio',
    description:
      'Proteção contra práticas abusivas, falhas na prestação de serviços, cobranças indevidas, negativações injustas e conflitos com bancos ou planos de saúde.',
    highlights: [
      'Revisão de cláusulas e cobranças abusivas',
      'Defesa em danos materiais, morais e contratos bancários',
    ],
    icon: ShoppingBag,
  },
  {
    id: 'tributario',
    title: 'Direito Tributário',
    category: 'criminal-tributario',
    categoryLabel: 'Fiscal & Tributário',
    description:
      'Assessoria estratégica para pessoas físicas e empresas em questões fiscais, defesas administrativas e judiciais e redução segura de passivos.',
    highlights: [
      'Defesa em execuções fiscais e autos de infração',
      'Planejamento tributário e revisão de cobranças fiscais',
    ],
    icon: Landmark,
  },
  {
    id: 'trabalhista',
    title: 'Direito Trabalhista',
    category: 'previdenciario-trabalhista',
    categoryLabel: 'Relações de Trabalho',
    description:
      'Atuação criteriosa em direitos decorrentes da relação de trabalho, rescisões, verbas salariais, acordos e consultoria preventiva.',
    highlights: [
      'Reclamações trabalhistas, rescisões e horas extras',
      'Acordos seguros e orientação trabalhista preventiva',
    ],
    icon: Briefcase,
  },
];

type FilterKey = 'todas' | 'previdenciario-trabalhista' | 'civel-consumidor' | 'criminal-tributario';

interface PracticeAreasProps {
  onSelectArea: (areaTitle: string) => void;
}

export const PracticeAreas: React.FC<PracticeAreasProps> = ({ onSelectArea }) => {
  const [filter, setFilter] = useState<FilterKey>('todas');
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const visibleAreas =
    filter === 'todas'
      ? PRACTICE_AREAS
      : PRACTICE_AREAS.filter((area) => area.category === filter);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-gsap="areas-head"]', {
        y: 30,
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

      gsap.from('[data-gsap="area-card"]', {
        y: 44,
        opacity: 0,
        scale: 0.96,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 86%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const grid = gridRef.current;
    if (!grid) return;

    if (!prefersReducedMotion()) {
      const cards = grid.querySelectorAll('[data-gsap="area-card"]');
      gsap.fromTo(
        cards,
        { y: 24, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.48,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }

    ScrollTrigger.refresh();
  }, [filter]);

  return (
    <section
      ref={sectionRef}
      id="atuacao"
      className="relative scroll-mt-20 bg-[#FAF6F0] py-20 sm:py-28 text-[#1F1114]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-7">
          <div className="max-w-3xl">
            <span
              data-gsap="areas-head"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#901B2D]"
            >
              <span className="h-px w-8 bg-[#901B2D]" />
              Áreas de Atuação
            </span>
            <h2
              data-gsap="areas-head"
              className="mt-3 font-serif-editorial text-3xl font-semibold leading-tight text-[#1F1114] sm:text-4xl lg:text-5xl"
            >
              Atuação completa nas seis frentes essenciais do Direito.
            </h2>
            <p
              data-gsap="areas-head"
              className="mt-4 text-base leading-relaxed text-[#473338] sm:text-lg"
            >
              Defesa técnica dedicada nas áreas{' '}
              <strong className="font-semibold text-[#1F1114]">
                Previdenciária, Criminal, Civil, Consumidor, Tributária e Trabalhista
              </strong>
              , com foco em clareza, agilidade e resultados seguros.
            </p>
          </div>

          {/* Clean Single-Line Segmented Filter on Desktop / Pill Chips on Mobile */}
          <div
            data-gsap="areas-head"
            role="tablist"
            aria-label="Filtrar áreas de atuação"
            className="flex flex-wrap items-center gap-2 sm:inline-flex sm:flex-nowrap sm:self-start sm:gap-1 sm:rounded-full sm:border sm:border-[#901B2D]/15 sm:bg-[#F1E8DC] sm:p-1.5"
          >
            {[
              { key: 'todas', label: 'Todas' },
              { key: 'previdenciario-trabalhista', label: 'Previdenciário & Trabalhista' },
              { key: 'civel-consumidor', label: 'Civil & Consumidor' },
              { key: 'criminal-tributario', label: 'Criminal & Tributário' },
            ].map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key as FilterKey)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                    active
                      ? 'bg-[#901B2D] text-[#FAF6F0] shadow-sm'
                      : 'border border-[#901B2D]/15 bg-[#F1E8DC] text-[#473338] hover:text-[#901B2D] sm:border-transparent sm:bg-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid powered by React Bits SpotlightCard */}
        <div ref={gridRef} className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleAreas.map((area) => {
            const Icon = area.icon;
            return (
              <div key={area.id} data-gsap="area-card" className="h-full">
                <SpotlightCard
                  theme="light"
                  spotlightColor="#901B2D"
                  intensity={0.11}
                  spotlightSize={280}
                  borderGlow={0.55}
                  className={`group flex h-full flex-col justify-between !rounded-2xl border !bg-[#FDFBF8] !p-7 transition-transform duration-300 hover:-translate-y-1 ${
                    area.featured
                      ? 'border-[#901B2D]/35 ring-1 ring-[#FCC221]/40'
                      : 'border-[#901B2D]/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${
                          area.featured
                            ? 'bg-[#901B2D] text-[#FCC221]'
                            : 'bg-[#901B2D]/[0.08] text-[#901B2D] group-hover:bg-[#901B2D] group-hover:text-[#FCC221]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${
                          area.featured
                            ? 'bg-[#FCC221]/25 text-[#7A5304] border border-[#FCC221]/50'
                            : 'bg-[#F1E8DC] text-[#6E585D]'
                        }`}
                      >
                        {area.categoryLabel}
                      </span>
                    </div>

                    <h3 className="mt-6 font-serif-editorial text-2xl font-semibold text-[#1F1114] transition-colors group-hover:text-[#901B2D]">
                      {area.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#473338]">
                      {area.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#901B2D]/10 pt-4">
                      {area.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#473338]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B37E08]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectArea(area.title)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#901B2D] transition-colors hover:text-[#701424] cursor-pointer"
                    >
                      <span>Consultar sobre esta área</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
