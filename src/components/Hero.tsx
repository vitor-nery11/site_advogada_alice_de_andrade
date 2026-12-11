import React from 'react';
import { ArrowRight, ArrowUpRight, MapPin, Star, Clock, ShieldCheck } from 'lucide-react';
import BlurText from './reactbits/BlurText';

const WHATSAPP_URL =
  'https://wa.me/5573991663676?text=Ol%C3%A1%2C%20Dra.%20Alice%20de%20Andrade!%20Gostaria%20de%20agendar%20uma%20consulta%20jur%C3%ADdica.';

const LEDGER_ITEMS = [
  {
    icon: MapPin,
    label: 'Sede',
    value: 'Ed. Cidade de Ilhéus',
    meta: 'R. Cel. Paiva, 14 · Centro, BA',
  },
  {
    icon: ShieldCheck,
    label: 'Especialidade',
    value: 'Direito Previdenciário',
    meta: 'Mais 5 áreas integradas',
  },
  {
    icon: Clock,
    label: 'Atendimento',
    value: 'Seg a Sex · até 18h',
    meta: 'Presencial e online no Brasil',
  },
  {
    icon: Star,
    label: 'Avaliação',
    value: '5,0 no Google',
    meta: 'Sigilo e atendimento direto',
  },
];

export const Hero: React.FC = () => {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#140407] pt-32 pb-10 sm:pt-40 sm:pb-14"
    >
      {/* Full-bleed FFmpeg-cleaned Burgundy Legal Studio Background */}
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <img
          src="/images/hero-borgonha-clean.webp"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="h-full w-full object-cover object-[24%_center] sm:object-center"
        />
      </div>

      {/* Eased multi-stop scrims (zero visible hard gradient edges — Emil Kowalski UI cheatsheet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(92deg, rgba(20,4,7,0.78) 0%, rgba(20,4,7,0.68) 18%, rgba(20,4,7,0.48) 38%, rgba(20,4,7,0.22) 58%, rgba(20,4,7,0.08) 78%, rgba(20,4,7,0.03) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(20,4,7,0) 0%, rgba(20,4,7,0.14) 24%, rgba(20,4,7,0.44) 54%, rgba(20,4,7,0.82) 82%, rgba(20,4,7,0.98) 100%)',
        }}
      />

      {/* Editorial Hero Composition — open right field lets the burgundy studio breathe */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 sm:px-8">
        <div className="max-w-2xl py-8 sm:py-12">
          {/* Monumental Inter H1 with restrained single BlurText reveal */}
          <h1
            aria-label="Segurança jurídica com estratégia, rigor técnico e proximidade."
            className="text-[2.35rem] font-medium text-[#F7F2EA] sm:text-5xl lg:text-[4.15rem]"
          >
            <BlurText
              text="Segurança jurídica com estratégia, rigor técnico e proximidade."
              delay={35}
              stepDuration={0.32}
              animateBy="words"
              direction="bottom"
              trigger="load"
              effect="blur"
              blur={4}
              distance={10}
              className="inline-flex flex-wrap"
            />
          </h1>

          {/* Disciplined 58ch measure subtitle */}
          <p className="mt-6 max-w-[56ch] text-base leading-[1.65] text-[#F7F2EA]/78 sm:text-[17px]">
            Escritório da <strong className="font-medium text-[#F7F2EA]">Dra. Alice de Andrade</strong>{' '}
            em Ilhéus, com atuação dedicada em{' '}
            <strong className="font-medium text-[#F7F2EA]">Direito Previdenciário</strong>, Criminal,
            Civil, Consumidor, Tributário e Trabalhista.
          </p>

          {/* Actions with crisp tactile press feedback */}
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press hover-arrow-x inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#FCC221] px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-[#140407] hover:bg-[#FFD447] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Falar pelo WhatsApp</span>
              <ArrowRight className="arrow-shift-x h-4 w-4" />
            </a>

            <a
              href="#atuacao"
              className="btn-press hover-arrow inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#F7F2EA]/22 bg-[#140407]/40 px-7 py-3.5 text-sm sm:text-[15px] font-medium text-[#F7F2EA] glass-chrome hover:border-[#F7F2EA]/42 hover:bg-[#140407]/62 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FCC221]"
            >
              <span>Ver áreas de atuação</span>
              <ArrowUpRight className="arrow-shift h-4 w-4 opacity-75" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Hairline Ledger (replaces noisy floating card & fake CountUp) */}
      <div className="mx-auto mt-10 w-full max-w-7xl px-5 sm:px-8">
        <div className="border-t border-[#F7F2EA]/14 pt-6 sm:pt-7">
          <div className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4 lg:gap-x-10">
            {LEDGER_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="min-w-0">
                  <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#FCC221]/85">
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  <p className="tabular-nums-clean mt-1.5 text-sm sm:text-[15px] font-medium text-[#F7F2EA]">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs text-[#F7F2EA]/56">{item.meta}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
