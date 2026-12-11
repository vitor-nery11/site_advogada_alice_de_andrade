import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Send,
  ShieldCheck,
  ArrowUpRight,
  MessageCircle,
  Star,
} from 'lucide-react';
import { PRACTICE_AREAS } from './PracticeAreas';
import { gsap, prefersReducedMotion } from '../lib/gsapSetup';

const WHATSAPP_NUMBER = '5573991663676';
const PHONE_DISPLAY = '(73) 99166-3676';
const ADDRESS_LINE_1 = 'R. Cel. Paiva, 14 — Centro';
const ADDRESS_LINE_2 = 'Edifício Cidade de Ilhéus · Ilhéus — BA, 45653-310';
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

  useEffect(() => {
    if (selectedArea) {
      setArea(selectedArea);
    }
  }, [selectedArea]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-reveal="contact"]', {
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
      className="relative scroll-mt-24 bg-[#140407] py-24 sm:py-32 text-[#F7F2EA]"
    >
      <div data-reveal="contact" className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Contact Ledger */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FCC221]">
                05 / Contato & Localização
              </p>
              <h2 className="mt-4 text-3xl font-medium text-[#F7F2EA] sm:text-4xl lg:text-[2.9rem]">
                Converse com a Dra. Alice em total sigilo.
              </h2>
              <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.65] text-[#F7F2EA]/72">
                Atendimento presencial no Centro de Ilhéus e consultoria online para todo o Brasil.
              </p>

              {/* Hairline Editorial Directory (zero nested box cards) */}
              <div className="mt-10 divide-y divide-[#F7F2EA]/12 border-y border-[#F7F2EA]/12">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    'Olá, Dra. Alice de Andrade! Gostaria de agendar uma consulta jurídica.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-arrow group flex items-start justify-between gap-4 py-5 transition-colors duration-150"
                >
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#F7F2EA]/50">
                      Telefone & WhatsApp
                    </p>
                    <p className="tabular-nums-clean mt-1.5 text-lg font-medium text-[#FCC221]">
                      {PHONE_DISPLAY}
                    </p>
                    <p className="mt-0.5 text-xs text-[#F7F2EA]/58">
                      Iniciar atendimento direto pelo WhatsApp
                    </p>
                  </div>
                  <ArrowUpRight className="arrow-shift mt-1 h-4 w-4 shrink-0 text-[#FCC221]/80" />
                </a>

                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-arrow group flex items-start justify-between gap-4 py-5 transition-colors duration-150"
                >
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#F7F2EA]/50">
                      Endereço
                    </p>
                    <p className="mt-1.5 text-[15px] font-medium text-[#F7F2EA]">
                      {ADDRESS_LINE_1}
                    </p>
                    <p className="mt-0.5 text-xs text-[#F7F2EA]/62">{ADDRESS_LINE_2}</p>
                    <p className="mt-1 text-[11px] text-[#FCC221]/80">
                      Plus Code 6X28+4G · Traçar rota
                    </p>
                  </div>
                  <ArrowUpRight className="arrow-shift mt-1 h-4 w-4 shrink-0 text-[#F7F2EA]/55 group-hover:text-[#FCC221]" />
                </a>

                <div className="flex items-start justify-between gap-4 py-5">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#F7F2EA]/50">
                      Horário & Reputação
                    </p>
                    <p className="mt-1.5 text-[15px] font-medium text-[#F7F2EA]">
                      Segunda a Sexta, até as 18:00
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#F7F2EA]/66">
                      <Star className="h-3.5 w-3.5 fill-[#FCC221] text-[#FCC221]" />
                      <span className="tabular-nums-clean font-semibold text-[#FCC221]">5,0</span>
                      <span>no Google Maps</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex items-center gap-2.5 text-xs text-[#F7F2EA]/52">
              <ShieldCheck className="h-4 w-4 text-[#FCC221] shrink-0" />
              <span>Seus dados são protegidos pelo sigilo advocatício e pela LGPD.</span>
            </div>
          </div>

          {/* Right Form Surface */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#F7F2EA]/12 bg-[#1B050A] p-6 sm:p-10">
              {submitted ? (
                <div className="flex flex-col items-center py-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#FCC221]/35 bg-[#FCC221]/10 text-[#FCC221]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 text-2xl font-medium text-[#F7F2EA]">
                    Solicitação pronta para envio
                  </h3>
                  <p className="mt-3 max-w-[46ch] text-sm sm:text-[15px] leading-[1.65] text-[#F7F2EA]/72">
                    Obrigado, <strong className="font-medium text-[#F7F2EA]">{name}</strong>.
                    Organizamos seu pré-atendimento na área de{' '}
                    <strong className="font-medium text-[#FCC221]">{area}</strong>. Clique abaixo
                    para enviar diretamente para o WhatsApp oficial do escritório.
                  </p>
                  <div className="mt-7 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#FCC221] px-7 py-3.5 text-sm font-semibold text-[#140407] hover:bg-[#FFD447]"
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
                      className="btn-press rounded-full border border-[#F7F2EA]/20 px-6 py-3.5 text-sm font-medium text-[#F7F2EA]/85 hover:border-[#F7F2EA]/40 hover:text-[#F7F2EA] cursor-pointer"
                    >
                      Novo preenchimento
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-2xl font-medium text-[#F7F2EA]">
                      Pré-Atendimento Jurídico
                    </h3>
                    <p className="mt-1.5 text-sm text-[#F7F2EA]/62">
                      Preencha os campos abaixo para encaminhar seu resumo ao WhatsApp do
                      escritório.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#F7F2EA]/72"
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
                        className="mt-2 w-full rounded-xl border border-[#F7F2EA]/14 bg-[#140407] px-4 py-3 text-sm sm:text-[15px] text-[#F7F2EA] placeholder:text-[#F7F2EA]/32 transition-colors duration-150 focus:border-[#FCC221] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#F7F2EA]/72"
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
                        className="mt-2 w-full rounded-xl border border-[#F7F2EA]/14 bg-[#140407] px-4 py-3 text-sm sm:text-[15px] text-[#F7F2EA] placeholder:text-[#F7F2EA]/32 transition-colors duration-150 focus:border-[#FCC221] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#F7F2EA]/72"
                      >
                        E-mail
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="voce@exemplo.com"
                        className="mt-2 w-full rounded-xl border border-[#F7F2EA]/14 bg-[#140407] px-4 py-3 text-sm sm:text-[15px] text-[#F7F2EA] placeholder:text-[#F7F2EA]/32 transition-colors duration-150 focus:border-[#FCC221] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-area"
                        className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#F7F2EA]/72"
                      >
                        Área de interesse
                      </label>
                      <select
                        id="contact-area"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#F7F2EA]/14 bg-[#140407] px-4 py-3 text-sm sm:text-[15px] text-[#F7F2EA] transition-colors duration-150 focus:border-[#FCC221] focus:outline-none"
                      >
                        {PRACTICE_AREAS.map((item) => (
                          <option key={item.id} value={item.title} className="bg-[#140407]">
                            {item.title}
                          </option>
                        ))}
                        <option value="Outro assunto jurídico" className="bg-[#140407]">
                          Outro assunto jurídico
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#F7F2EA]/72"
                    >
                      Resumo da necessidade
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Conte brevemente como podemos ajudar..."
                      className="mt-2 w-full resize-none rounded-xl border border-[#F7F2EA]/14 bg-[#140407] px-4 py-3 text-sm sm:text-[15px] text-[#F7F2EA] placeholder:text-[#F7F2EA]/32 transition-colors duration-150 focus:border-[#FCC221] focus:outline-none"
                    />
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={acceptedPrivacy}
                      onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#F7F2EA]/30 bg-[#140407] accent-[#FCC221]"
                    />
                    <span className="text-xs leading-relaxed text-[#F7F2EA]/64">
                      Concordo com o tratamento destes dados exclusivamente para retorno sobre minha
                      solicitação jurídica, sob sigilo profissional e nos termos da LGPD.
                    </span>
                  </label>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FCC221] px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-[#140407] hover:bg-[#FFD447] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <Send className="h-4 w-4" />
                      <span>Continuar para o WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Clean Architectural Map Strip */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-[#F7F2EA]/12 bg-[#1B050A]">
          <div className="flex flex-col gap-3 border-b border-[#F7F2EA]/10 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs sm:text-sm text-[#F7F2EA]/78">
              <strong className="font-medium text-[#F7F2EA]">Edifício Cidade de Ilhéus</strong> — R.
              Cel. Paiva, 14, Centro, Ilhéus — BA, 45653-310
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-arrow inline-flex items-center gap-1.5 text-xs font-semibold text-[#FCC221] hover:text-[#FFE07A] shrink-0"
            >
              <span>Abrir rotas no Google Maps</span>
              <ArrowUpRight className="arrow-shift h-3.5 w-3.5" />
            </a>
          </div>
          <div className="h-64 sm:h-72 w-full bg-[#140407]">
            <iframe
              title="Localização do escritório Dra. Alice de Andrade - Edifício Cidade de Ilhéus"
              src="https://maps.google.com/maps?q=R.%20Cel.%20Paiva,%2014%20-%20Centro,%20Ilh%C3%A9us%20-%20BA,%2045653-310&t=&z=16&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0 grayscale-[30%] contrast-[1.04]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
