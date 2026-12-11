import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
  ShieldCheck,
  ExternalLink,
  MessageCircle,
  Star,
} from 'lucide-react';
import Aurora from './reactbits/Aurora';
import Magnet from './reactbits/Magnet';
import { PRACTICE_AREAS } from './PracticeAreas';
import { gsap, prefersReducedMotion } from '../lib/gsapSetup';

const WHATSAPP_NUMBER = '5573991663676';
const PHONE_DISPLAY = '(73) 99166-3676';
const ADDRESS_LINE_1 = 'R. Cel. Paiva, 14 - Centro';
const ADDRESS_LINE_2 = 'Edifício Cidade de Ilhéus • Ilhéus - BA, 45653-310';
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=R.+Cel.+Paiva,+14+-+Centro,+Ilh%C3%A9us+-+BA,+45653-310';

interface ContactSectionProps {
  selectedArea: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ selectedArea }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [area, setArea] = useState(selectedArea || PRACTICE_AREAS[0].title);
  const [message, setMessage] = useState('');
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-gsap="contact-left"]', {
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

      gsap.from('[data-gsap="contact-form"]', {
        y: 36,
        opacity: 0,
        scale: 0.98,
        duration: 0.8,
        delay: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-gsap="contact-form"]',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('[data-gsap="contact-map"]', {
        y: 34,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-gsap="contact-map"]',
          start: 'top 88%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (selectedArea) {
      setArea(selectedArea);
    }
  }, [selectedArea]);

  const buildWhatsAppUrl = () => {
    const text = [
      'Olá, Dra. Alice de Andrade! Gostaria de agendar um atendimento jurídico.',
      `• Nome: ${name || 'Não informado'}`,
      `• Telefone/WhatsApp: ${phone || 'Não informado'}`,
      email ? `• E-mail: ${email}` : null,
      `• Área de interesse: ${area}`,
      message ? `• Resumo: ${message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !acceptedPrivacy) return;
    setSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      id="contato"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#180509] py-20 sm:py-28 text-[#FAF6F0]"
    >
      {/* Subtle bottom Aurora ambiance */}
      <div className="pointer-events-none absolute inset-0 -z-20 opacity-45">
        <Aurora
          colorStops={['#4A0A16', '#901B2D', '#B37E08']}
          amplitude={0.85}
          blend={0.6}
          speed={0.35}
          direction="bottom"
          opacity={0.65}
          mouseInteraction={false}
          className="h-full w-full"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(24,5,9,0.96) 0%, rgba(24,5,9,0.8) 50%, rgba(24,5,9,0.96) 100%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Contact Info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span
                data-gsap="contact-left"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FCC221]"
              >
                <span className="h-px w-8 bg-[#FCC221]" />
                Agendamento & Localização
              </span>
              <h2
                data-gsap="contact-left"
                className="mt-3 font-serif-editorial text-3xl font-semibold leading-tight text-[#FAF6F0] sm:text-4xl lg:text-5xl"
              >
                Converse com a Dra. Alice em total sigilo.
              </h2>
              <p
                data-gsap="contact-left"
                className="mt-4 text-base leading-relaxed text-[#FAF6F0]/75"
              >
                Atendimento presencial no Centro de Ilhéus e consultoria online para todo o Brasil.
              </p>

              <div className="mt-8 space-y-4">
                {/* WhatsApp / Phone */}
                <a
                  data-gsap="contact-left"
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    'Olá, Dra. Alice de Andrade! Gostaria de agendar uma consulta jurídica.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-2xl border border-[#FCC221]/20 bg-[#290810]/70 p-4 backdrop-blur-sm transition-all duration-300 hover:border-[#FCC221]/55 hover:bg-[#290810]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#901B2D]/70 text-[#FCC221]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[#FAF6F0]">Telefone & WhatsApp</p>
                      <ExternalLink className="h-3.5 w-3.5 text-[#FCC221]/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="mt-0.5 text-base font-semibold text-[#FCC221]">{PHONE_DISPLAY}</p>
                    <p className="mt-0.5 text-xs text-[#FAF6F0]/60">
                      Clique para iniciar conversa direta pelo WhatsApp
                    </p>
                  </div>
                </a>

                {/* Address */}
                <a
                  data-gsap="contact-left"
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-2xl border border-[#FCC221]/15 bg-[#290810]/65 p-4 backdrop-blur-sm transition-all duration-300 hover:border-[#FCC221]/45 hover:bg-[#290810]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#901B2D]/60 text-[#FCC221]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[#FAF6F0]">Endereço do Escritório</p>
                      <ExternalLink className="h-3.5 w-3.5 text-[#FCC221]/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="mt-0.5 text-sm text-[#FAF6F0]/85">{ADDRESS_LINE_1}</p>
                    <p className="text-xs text-[#FAF6F0]/65">{ADDRESS_LINE_2}</p>
                    <p className="mt-1 text-[11px] font-medium text-[#FCC221]/85">
                      Plus Code: 6X28+4G Centro, Ilhéus - BA • Traçar rota
                    </p>
                  </div>
                </a>

                {/* Hours + Google Rating */}
                <div
                  data-gsap="contact-left"
                  className="flex items-start gap-4 rounded-2xl border border-[#FCC221]/15 bg-[#290810]/65 p-4 backdrop-blur-sm"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#901B2D]/60 text-[#FCC221]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[#FAF6F0]">Horário de Atendimento</p>
                    <p className="mt-0.5 text-sm text-[#FAF6F0]/75">
                      Segunda a Sexta, até as 18:00
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#FCC221]/25 bg-[#180509]/70 px-2.5 py-1 text-xs text-[#FAF6F0]/85">
                      <Star className="h-3.5 w-3.5 fill-[#FCC221] text-[#FCC221]" />
                      <span className="font-semibold text-[#FCC221]">5,0</span>
                      <span className="text-[#FAF6F0]/65">avaliação no Google Maps</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              data-gsap="contact-left"
              className="mt-7 flex items-center gap-2.5 text-xs text-[#FAF6F0]/55"
            >
              <ShieldCheck className="h-4 w-4 text-[#FCC221] shrink-0" />
              <span>Seus dados são protegidos pelo sigilo advocatício e pela LGPD.</span>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7" data-gsap="contact-form">
            <div className="rounded-[1.75rem] border border-[#FCC221]/20 bg-[#23070D]/90 p-6 sm:p-9 shadow-[0_28px_70px_rgba(0,0,0,0.55)] backdrop-blur-xl">
                {submitted ? (
                  <div className="flex flex-col items-center py-8 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FCC221]/15 text-[#FCC221] border border-[#FCC221]/35">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="mt-6 font-serif-editorial text-3xl font-semibold text-[#FAF6F0]">
                      Solicitação pronta para envio
                    </h3>
                    <p className="mt-3 max-w-md text-sm sm:text-base leading-relaxed text-[#FAF6F0]/75">
                      Obrigado, <strong className="text-[#FAF6F0]">{name}</strong>. Organizamos seu
                      pré-atendimento na área de{' '}
                      <strong className="text-[#FCC221]">{area}</strong>. Clique abaixo para enviar
                      diretamente para o WhatsApp oficial da Dra. Alice de Andrade.
                    </p>
                    <div className="mt-7 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#FCC221] px-7 py-3.5 text-sm font-semibold text-[#180509] shadow-[0_10px_30px_rgba(252,194,33,0.3)] transition-colors hover:bg-[#FFD447]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Enviar no WhatsApp ({PHONE_DISPLAY})</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setPhone('');
                          setEmail('');
                          setMessage('');
                          setAcceptedPrivacy(false);
                        }}
                        className="rounded-full border border-[#FCC221]/35 px-6 py-3.5 text-sm font-semibold text-[#FCC221] transition-colors hover:bg-[#FCC221]/10 cursor-pointer"
                      >
                        Novo preenchimento
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#FAF6F0]">
                        Pré-Atendimento Jurídico
                      </h3>
                      <p className="mt-1 text-sm text-[#FAF6F0]/65">
                        Preencha os dados abaixo para encaminhar sua solicitação diretamente ao
                        WhatsApp do escritório.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#FAF6F0]/80"
                        >
                          Nome completo *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Seu nome"
                          className="mt-2 w-full rounded-xl border border-[#FAF6F0]/15 bg-[#180509]/85 px-4 py-3.5 text-sm sm:text-base text-[#FAF6F0] placeholder:text-[#FAF6F0]/35 transition-colors focus:border-[#FCC221] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#FAF6F0]/80"
                        >
                          WhatsApp / Telefone *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="(73) 90000-0000"
                          className="mt-2 w-full rounded-xl border border-[#FAF6F0]/15 bg-[#180509]/85 px-4 py-3.5 text-sm sm:text-base text-[#FAF6F0] placeholder:text-[#FAF6F0]/35 transition-colors focus:border-[#FCC221] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#FAF6F0]/80"
                        >
                          E-mail
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="voce@exemplo.com"
                          className="mt-2 w-full rounded-xl border border-[#FAF6F0]/15 bg-[#180509]/85 px-4 py-3.5 text-sm sm:text-base text-[#FAF6F0] placeholder:text-[#FAF6F0]/35 transition-colors focus:border-[#FCC221] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-area"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#FAF6F0]/80"
                        >
                          Área de interesse
                        </label>
                        <select
                          id="contact-area"
                          value={area}
                          onChange={(e) => setArea(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-[#FAF6F0]/15 bg-[#180509] px-4 py-3.5 text-sm sm:text-base text-[#FAF6F0] transition-colors focus:border-[#FCC221] focus:outline-none"
                        >
                          {PRACTICE_AREAS.map((item) => (
                            <option key={item.id} value={item.title} className="bg-[#180509]">
                              {item.title}
                            </option>
                          ))}
                          <option value="Outro assunto jurídico" className="bg-[#180509]">
                            Outro assunto jurídico
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#FAF6F0]/80"
                      >
                        Resumo da necessidade
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Conte brevemente como podemos ajudar..."
                        className="mt-2 w-full resize-none rounded-xl border border-[#FAF6F0]/15 bg-[#180509]/85 px-4 py-3.5 text-sm sm:text-base text-[#FAF6F0] placeholder:text-[#FAF6F0]/35 transition-colors focus:border-[#FCC221] focus:outline-none"
                      />
                    </div>

                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={acceptedPrivacy}
                        onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                        className="mt-1 h-4 w-4 shrink-0 rounded border-[#FCC221]/40 bg-[#180509] accent-[#FCC221]"
                      />
                      <span className="text-xs leading-relaxed text-[#FAF6F0]/70">
                        Concordo com o tratamento destes dados exclusivamente para retorno sobre
                        minha solicitação jurídica, sob sigilo profissional e nos termos da LGPD.
                      </span>
                    </label>

                    <div className="pt-2">
                      <Magnet padding={40} magnetStrength={4} maxOffset={8} wrapperClassName="w-full">
                        <button
                          type="submit"
                          className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#FCC221] px-7 py-4 text-sm sm:text-base font-semibold text-[#180509] shadow-[0_10px_32px_rgba(252,194,33,0.28)] transition-all duration-300 hover:bg-[#FFD447] hover:shadow-[0_12px_38px_rgba(252,194,33,0.42)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          <Send className="h-4 w-4" />
                          <span>Continuar para o WhatsApp</span>
                        </button>
                      </Magnet>
                    </div>
                  </form>
                )}
              </div>
          </div>
        </div>

        {/* Embedded Google Maps Location Card */}
        <div
          data-gsap="contact-map"
          className="mt-12 overflow-hidden rounded-[1.75rem] border border-[#FCC221]/20 bg-[#23070D]/80 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
        >
          <div className="flex flex-col gap-3 border-b border-[#FCC221]/15 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-[#FCC221] shrink-0" />
              <p className="text-xs sm:text-sm text-[#FAF6F0]/85">
                <strong className="font-semibold text-[#FAF6F0]">Edifício Cidade de Ilhéus</strong>{' '}
                — R. Cel. Paiva, 14, Centro, Ilhéus - BA, 45653-310
              </p>
            </div>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FCC221] hover:text-[#FFE07A] shrink-0"
            >
              <span>Abrir rotas no Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="h-64 sm:h-72 w-full bg-[#180509]">
            <iframe
              title="Localização do escritório Dra. Alice de Andrade - Edifício Cidade de Ilhéus"
              src="https://maps.google.com/maps?q=R.%20Cel.%20Paiva,%2014%20-%20Centro,%20Ilh%C3%A9us%20-%20BA,%2045653-310&t=&z=16&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0 grayscale-[25%] contrast-[1.05]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
