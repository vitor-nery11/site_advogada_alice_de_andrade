import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AliceLogo } from './AliceLogo';
import Magnet from './reactbits/Magnet';

const NAV_LINKS = [
  { label: 'Atuação', href: '#atuacao' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Método', href: '#metodo' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-5">
      <div
        className={`pointer-events-auto mx-auto flex items-center justify-between rounded-full border transition-all duration-500 ${
          scrolled || mobileOpen
            ? 'max-w-5xl border-[#FCC221]/30 bg-[#180509]/88 px-4 py-2 sm:px-6 sm:py-2.5 backdrop-blur-2xl shadow-[0_18px_50px_rgba(0,0,0,0.58),0_0_0_1px_rgba(252,194,33,0.08)]'
            : 'max-w-6xl border-[#FCC221]/20 bg-[#180509]/58 px-4 py-2.5 sm:px-7 sm:py-3 backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.3)]'
        }`}
      >
        {/* Brand Logo */}
        <a
          href="#inicio"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center rounded-full pl-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FCC221]"
          aria-label="Ir para o início - Alice de Andrade Advocacia"
        >
          <AliceLogo
            variant="horizontal"
            className="h-9 sm:h-11 w-auto transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium tracking-wide text-[#FAF6F0]/82 transition-colors duration-200 hover:text-[#FCC221] after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#FCC221] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA with React Bits Magnet */}
        <div className="hidden lg:block">
          <Magnet padding={36} magnetStrength={4} maxOffset={7}>
            <a
              href="#contato"
              className="inline-flex items-center gap-2 rounded-full bg-[#FCC221] px-5 py-2.5 text-sm font-semibold text-[#180509] shadow-[0_6px_24px_rgba(252,194,33,0.28)] transition-all duration-300 hover:bg-[#FFD447] hover:shadow-[0_8px_30px_rgba(252,194,33,0.42)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Agendar Consulta</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Magnet>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#FCC221]/25 bg-[#290810]/80 text-[#FAF6F0] transition-colors hover:border-[#FCC221]/60 hover:text-[#FCC221] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FCC221]"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Floating Rounded Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`pointer-events-auto mx-auto mt-3 max-w-6xl lg:hidden overflow-hidden rounded-3xl transition-all duration-300 ease-out ${
          mobileOpen
            ? 'max-h-[460px] opacity-100 border border-[#FCC221]/25 bg-[#180509]/95 backdrop-blur-2xl shadow-[0_24px_60px_rgba(0,0,0,0.65)]'
            : 'max-h-0 opacity-0 border border-transparent pointer-events-none'
        }`}
      >
        <nav aria-label="Navegação mobile" className="flex flex-col gap-1 p-5">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium text-[#FAF6F0]/90 transition-colors hover:bg-[#290810] hover:text-[#FCC221]"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="h-4 w-4 opacity-50" />
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#FCC221] px-6 py-3.5 text-base font-semibold text-[#180509] shadow-[0_8px_24px_rgba(252,194,33,0.25)] transition-colors hover:bg-[#FFD447]"
          >
            <span>Agendar Consulta Jurídica</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </header>
  );
};
