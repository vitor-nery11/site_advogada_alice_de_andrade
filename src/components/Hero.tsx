import React from 'react';
import { ArrowRight, ShieldCheck, MapPin, Sparkles, MessageCircle, Star } from 'lucide-react';
import Aurora from './reactbits/Aurora';
import BlurText from './reactbits/BlurText';
import ShinyText from './reactbits/ShinyText';
import Magnet from './reactbits/Magnet';
import CountUp from './reactbits/CountUp';
import { AliceLogo } from './AliceLogo';

const COMMITMENT_METRICS = [
  {
    to: 100,
    suffix: '%',
    label: 'Atendimento sigiloso',
    detail: 'Condução direta e confidencial em cada caso',
  },
  {
    to: 360,
    suffix: '°',
    label: 'Visão jurídica integrada',
    detail: 'Atuação preventiva, extrajudicial e contenciosa',
  },
  {
    to: 24,
    suffix: 'h',
    label: 'Retorno inicial ágil',
    detail: 'Análise preliminar rápida para demandas prioritárias',
  },
  {
    to: 6,
    suffix: '',
    label: 'Áreas de atuação',
    detail: 'Previdenciário, Criminal, Civil, Consumidor, Tributário e Trabalhista',
  },
];

export const Hero: React.FC = () => {
  return (
    <section
      id="inicio"
      className="relative isolate min-h-[92vh] flex flex-col justify-between overflow-hidden bg-[#180509] pt-28 pb-12 sm:pt-36 sm:pb-16"
    >
      {/* Full-bleed Burgundy Legal Studio Background Image */}
      <div className="pointer-events-none absolute inset-0 -z-30 overflow-hidden">
        <img
          src="/images/hero-borgonha.webp"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="h-full w-full object-cover object-[28%_center] sm:object-center scale-[1.01]"
        />
      </div>

      {/* Directional editorial wine scrims for crisp text readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            'linear-gradient(95deg, rgba(24,5,9,0.93) 0%, rgba(24,5,9,0.78) 46%, rgba(24,5,9,0.42) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            'linear-gradient(180deg, rgba(24,5,9,0.72) 0%, rgba(24,5,9,0.12) 32%, rgba(24,5,9,0.45) 75%, rgba(24,5,9,0.97) 100%)',
        }}
      />

      {/* Subtle React Bits Aurora light wash blended over background */}
      <div className="pointer-events-none absolute inset-0 -z-10 mix-blend-soft-light">
        <Aurora
          colorStops={['#5E0E1D', '#901B2D', '#C98A14', '#4A0A16']}
          amplitude={0.95}
          blend={0.55}
          speed={0.4}
          opacity={0.48}
          brightness={0.9}
          layers={2}
          mouseInteraction={true}
          className="h-full w-full"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #FCC221 1px, transparent 1px), linear-gradient(to bottom, #FCC221 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />

      {/* Main Hero Grid */}
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Eyebrow Badge with React Bits ShinyText */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#FCC221]/30 bg-[#290810]/80 px-4 py-2 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#FCC221] shrink-0" />
            <ShinyText
              text="ADVOCACIA EM ILHÉUS - BA • PREVIDENCIÁRIO & MULTIDISCIPLINAR"
              color="#E5C878"
              shineColor="#FFF3C4"
              speed={3.2}
              className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase"
            />
          </div>

          {/* Main H1 with React Bits BlurText */}
          <h1
            aria-label="Segurança jurídica com estratégia, rigor técnico e proximidade."
            className="font-serif-editorial text-4xl font-semibold leading-[1.06] tracking-tight text-[#FAF6F0] sm:text-5xl lg:text-[3.85rem]"
          >
            <BlurText
              text="Segurança jurídica com estratégia, rigor técnico e proximidade."
              delay={55}
              animateBy="words"
              direction="bottom"
              trigger="load"
              effect="blur"
              blur={8}
              distance={22}
              className="inline-flex flex-wrap"
            />
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#FAF6F0]/78 sm:text-lg">
            Atuação dedicada em <strong className="font-semibold text-[#FAF6F0]">Direito Previdenciário</strong>,{' '}
            Criminal, Civil, Consumidor, Tributário e Trabalhista. Atendimento presencial no Centro
            de Ilhéus e online para todo o Brasil.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center">
            <Magnet padding={48} magnetStrength={4} maxOffset={10} wrapperClassName="w-full sm:w-auto">
              <a
                href="https://wa.me/5573991663676?text=Ol%C3%A1%2C%20Dra.%20Alice%20de%20Andrade!%20Gostaria%20de%20agendar%20uma%20consulta%20jur%C3%ADdica."
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#FCC221] px-7 py-4 text-sm sm:text-base font-semibold text-[#180509] shadow-[0_12px_36px_rgba(252,194,33,0.3)] transition-all duration-300 hover:bg-[#FFD447] hover:shadow-[0_14px_42px_rgba(252,194,33,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Falar pelo WhatsApp</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnet>

            <a
              href="#atuacao"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#FAF6F0]/22 bg-[#FAF6F0]/[0.04] px-7 py-4 text-sm sm:text-base font-medium text-[#FAF6F0] backdrop-blur-md transition-all duration-300 hover:border-[#FCC221]/50 hover:bg-[#FCC221]/10 hover:text-[#FFE07A]"
            >
              <span>Áreas de Atuação</span>
            </a>
          </div>

          {/* Trust Micro-credentials */}
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm text-[#FAF6F0]/68">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#FCC221]" />
              <span>Edifício Cidade de Ilhéus • Centro, Ilhéus - BA</span>
            </div>
            <div className="hidden sm:block h-1 w-1 rounded-full bg-[#FCC221]/40" />
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 fill-[#FCC221] text-[#FCC221]" />
              <span>5,0 no Google</span>
            </div>
            <div className="hidden sm:block h-1 w-1 rounded-full bg-[#FCC221]/40" />
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#FCC221]" />
              <span>Sigilo assegurado</span>
            </div>
          </div>
        </div>

        {/* Right Floating Glass Identity Card letting the Hero background breathe */}
        <div className="lg:col-span-5 lg:self-end">
          <div className="mx-auto max-w-md lg:ml-auto lg:mr-0">
            <div className="rounded-3xl border border-[#FCC221]/28 bg-[#180509]/72 p-6 sm:p-7 shadow-[0_28px_70px_rgba(0,0,0,0.6)] backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#901B2D]/45 border border-[#FCC221]/35 p-2.5">
                  <AliceLogo variant="emblem" className="h-full w-auto" />
                </div>
                <div className="min-w-0">
                  <p className="font-serif-editorial text-xl sm:text-2xl font-semibold leading-tight text-[#FAF6F0]">
                    Dra. Alice de Andrade
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm font-medium tracking-wide text-[#FCC221]">
                    Direito Previdenciário & Advocacia
                  </p>
                </div>
              </div>

              <div className="gold-hairline my-5 h-px w-full opacity-45" />

              <div className="space-y-2.5 text-xs sm:text-sm text-[#FAF6F0]/80">
                <p className="flex items-center justify-between gap-3">
                  <span className="text-[#FAF6F0]/55">Localização</span>
                  <span className="font-medium text-right">Ed. Cidade de Ilhéus • Centro, BA</span>
                </p>
                <p className="flex items-center justify-between gap-3">
                  <span className="text-[#FAF6F0]/55">Avaliação Google</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#FCC221]">
                    <Star className="h-3.5 w-3.5 fill-[#FCC221] text-[#FCC221]" />
                    5,0
                  </span>
                </p>
                <p className="flex items-center justify-between gap-3">
                  <span className="text-[#FAF6F0]/55">Atendimento</span>
                  <span className="font-medium text-right">Seg a Sex, até as 18:00</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Institutional Commitments Strip with React Bits CountUp */}
      <div className="mx-auto mt-14 sm:mt-20 w-full max-w-7xl px-5 sm:px-8">
        <div className="gold-hairline h-px w-full mb-8 opacity-60" />
        <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
          {COMMITMENT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col border-l border-[#FCC221]/25 pl-4 sm:pl-5"
            >
              <div className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#FCC221] tracking-tight">
                <CountUp
                  from={0}
                  to={metric.to}
                  duration={1.8}
                  suffix={metric.suffix}
                  mode="count"
                />
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#FAF6F0]">{metric.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#FAF6F0]/60">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
