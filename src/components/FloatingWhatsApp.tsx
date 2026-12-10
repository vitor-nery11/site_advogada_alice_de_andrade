import React from 'react';
import Magnet from './reactbits/Magnet';

const WHATSAPP_URL =
  'https://wa.me/5573991663676?text=Ol%C3%A1%2C%20Dra.%20Alice%20de%20Andrade!%20Gostaria%20de%20agendar%20uma%20consulta%20jur%C3%ADdica.';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40">
      <Magnet padding={36} magnetStrength={4} maxOffset={8}>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar pelo WhatsApp com a Dra. Alice de Andrade"
          className="group relative flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 sm:px-5 sm:py-3.5 text-white shadow-[0_12px_34px_rgba(0,0,0,0.35),0_4px_14px_rgba(37,211,102,0.4)] ring-2 ring-[#FAF6F0]/20 transition-all duration-300 hover:bg-[#1EBE5D] hover:scale-[1.04] hover:shadow-[0_16px_40px_rgba(0,0,0,0.42),0_6px_20px_rgba(37,211,102,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FCC221] focus-visible:ring-offset-2 focus-visible:ring-offset-[#180509]"
        >
          {/* Subtle animated pulse halo */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[#25D366]/45 animate-ping motion-reduce:animate-none [animation-duration:2.8s]"
          />

          {/* Crisp Official WhatsApp Icon SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            fill="currentColor"
            className="h-6 w-6 shrink-0"
            aria-hidden="true"
          >
            <path d="M16.004 2.667C8.64 2.667 2.67 8.636 2.67 16c0 2.35.615 4.645 1.783 6.666L2.667 29.333l6.835-1.792A13.27 13.27 0 0 0 16.004 29.333c7.363 0 13.33-5.97 13.33-13.333 0-7.364-5.967-13.333-13.33-13.333Zm0 24.42c-2.067 0-4.09-.556-5.853-1.606l-.42-.25-4.057 1.064 1.083-3.954-.274-.436A11.044 11.044 0 0 1 4.916 16c0-6.113 4.974-11.086 11.088-11.086 6.113 0 11.085 4.973 11.085 11.086 0 6.114-4.972 11.087-11.085 11.087Zm6.08-8.303c-.333-.167-1.973-.974-2.279-1.085-.305-.111-.528-.167-.75.167-.222.333-.861 1.084-1.055 1.307-.195.222-.389.25-.722.083-.333-.167-1.407-.519-2.68-1.654-.99-.884-1.66-1.976-1.854-2.31-.195-.333-.021-.513.146-.68.15-.149.333-.389.5-.583.166-.195.222-.333.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.807-1.028-2.474-.27-.65-.546-.562-.75-.572-.194-.01-.417-.012-.639-.012s-.583.083-.889.417c-.305.333-1.167 1.14-1.167 2.78s1.195 3.224 1.362 3.446c.166.222 2.35 3.588 5.694 5.032.796.344 1.417.549 1.901.703.799.254 1.526.218 2.1.132.641-.096 1.973-.807 2.25-1.585.278-.778.278-1.445.195-1.585-.083-.139-.306-.222-.639-.389Z" />
          </svg>

          <span className="hidden sm:inline text-sm font-semibold tracking-wide pr-0.5">
            WhatsApp
          </span>
        </a>
      </Magnet>
    </div>
  );
};
