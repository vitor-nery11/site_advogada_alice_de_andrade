import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AliceLogo } from './AliceLogo';

const NAV_LINKS = [
  { label: 'Atuação', href: '#atuacao' },
  { label: 'Escritório', href: '#sobre' },
  { label: 'Método', href: '#metodo' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-6 sm:pt-5">
      <div
        className={`glass-chrome pointer-events-auto mx-auto flex items-center justify-between rounded-full border transition-[max-width,background-color,border-color,padding,box-shadow] duration-250 ease-[var(--ease-out)] ${
          scrolled || mobileOpen
            ? 'max-w-5xl border-[#F7F2EA]/14 bg-[#140407]/84 px-4 py-2 sm:px-6 sm:py-2.5 shadow-[0_16px_44px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.08)]'
            : 'max-w-6xl border-[#F7F2EA]/10 bg-[#140407]/48 px-4 py-2.5 sm:px-7 sm:py-3 shadow-[0_8px_28px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.07)]'
        }`}
      >
        {/* Brand Logo */}
        <a
          href="#inicio"
          onClick={() => setMobileOpen(false)}
          className="flex items-center rounded-full pl-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FCC221]"
          aria-label="Ir para o início - Alice de Andrade Advocacia"
        >
          <AliceLogo variant="horizontal" className="h-9 sm:h-10 w-auto" />
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium tracking-[0.01em] text-[#F7F2EA]/78 transition-colors duration-150 hover:text-[#F7F2EA] focus:outline-none focus-visible:text-[#FCC221]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <a
            href="#contato"
            className="btn-press hover-arrow inline-flex items-center gap-1.5 rounded-full bg-[#FCC221] px-4.5 py-2 text-[13.5px] font-semibold text-[#140407] hover:bg-[#FFD447] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Agendar Consulta</span>
            <ArrowUpRight className="arrow-shift h-4 w-4" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="btn-press inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#F7F2EA]/16 bg-[#1D060B]/80 text-[#F7F2EA] hover:border-[#FCC221]/50 hover:text-[#FCC221] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FCC221]"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
        </button>
      </div>

      {/* Mobile Floating Rounded Drawer (asymmetric enter 240ms / exit 160ms — Emil Kowalski standard) */}
      <div
        id="mobile-nav-drawer"
        className={`glass-chrome pointer-events-auto mx-auto mt-2.5 max-w-6xl lg:hidden origin-top grid overflow-hidden rounded-3xl transition-[grid-template-rows,opacity,transform] ease-[var(--ease-drawer)] ${
          mobileOpen
            ? 'grid-rows-[1fr] opacity-100 scale-100 duration-[240ms] border border-[#F7F2EA]/14 bg-[#140407]/94 shadow-[0_24px_60px_rgba(0,0,0,0.65)]'
            : 'grid-rows-[0fr] opacity-0 scale-[0.98] duration-[160ms] border border-transparent pointer-events-none'
        }`}
      >
        <nav aria-label="Navegação mobile" className="overflow-hidden">
          <div className="flex flex-col p-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-[15px] font-medium text-[#F7F2EA]/88 transition-colors duration-150 hover:bg-[#F7F2EA]/[0.06] hover:text-[#FCC221]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 opacity-45" />
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setMobileOpen(false)}
              className="btn-press mt-3 flex items-center justify-center gap-2 rounded-full bg-[#FCC221] px-6 py-3.5 text-sm font-semibold text-[#140407] hover:bg-[#FFD447]"
            >
              <span>Agendar Consulta Jurídica</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};
