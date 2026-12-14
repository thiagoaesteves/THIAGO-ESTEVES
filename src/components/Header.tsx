import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useCms } from '../context/CmsContext';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showNameInNav, setShowNameInNav] = useState(false);
  const mobileMenuOpen = isOpen;
  const setMobileMenuOpen = setIsOpen;
  const { isEditMode, gridColumns, setGridColumns } = useCms();

  useEffect(() => {
    const heroElement = document.getElementById('home');

    if (!heroElement) {
      const handleScrollFallback = () => {
        setShowNameInNav(window.scrollY > window.innerHeight * 0.75);
      };
      window.addEventListener('scroll', handleScrollFallback, { passive: true });
      handleScrollFallback();
      return () => window.removeEventListener('scroll', handleScrollFallback);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowNameInNav(!entry.isIntersecting);
      },
      {
        threshold: 0.05,
      }
    );

    observer.observe(heroElement);
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    // 1. Fechamento automático e imediato do menu mobile
    setIsOpen(false);

    if (targetId === 'topo' || targetId === 'home') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
      window.history.pushState(null, '', '#home');
      return;
    }

    const element = document.getElementById(targetId);
    if (element) {
      // 2. Altura exata da navbar fixa fechada para encaixe perfeito no topo sem cortes
      const isSm = window.innerWidth >= 640;
      const closedNavbarHeight = isSm ? 73 : 69;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - closedNavbarHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      window.history.pushState(null, '', `#${targetId}`);
    } else {
      window.location.hash = targetId;
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#2340FF] text-[#F6F7F2] border-b border-[#3b55ff] transition-all shadow-md">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between gap-4 h-[68px] sm:h-[72px]">
          {/* Brand Logo */}
          <a
            id="brand-logo-link"
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center text-xl font-bold tracking-tight text-[#F6F7F2] hover:opacity-95 transition-opacity cursor-pointer select-none"
            aria-label="Thiago Esteves - Início"
          >
            <svg
              className="w-8 h-6 flex-shrink-0"
              viewBox="0 0 31.93 24"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="headerGrad" x1="47.97" x2="77.22" y1="21.49" y2="21.49" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#D4D4D0" />
                  <stop offset="0.15" stopColor="#E5E6E1" />
                  <stop offset="0.33" stopColor="#F1F2ED" />
                  <stop offset="1" stopColor="#F6F7F2" />
                </linearGradient>
              </defs>
              <g transform="translate(-2.109 -6.064) scale(0.44069)">
                <path
                  d="m16.65 14.92-11.29 11.21c-1.23 1.2-0.35 3.04 1.36 3.04h21.32c1.09 0 2.12-0.46 2.88-1.23l14.08-14.18h-25.71c-1.02 0-1.94 0.46-2.64 1.16z"
                  fill="#F6F7F2"
                />
                <path
                  d="m75.51 13.76h-25.59c-1.18 0-2.31 0.49-3.14 1.33l-11.64 11.67c-0.79 0.75-1.15 1.85-1.15 2.92v36.57c0 1.84 1.92 2.6 3.2 1.37l9.83-9.66c0.7-0.7 1-1.6 1-2.58v-26.21h14.67c1.13 0 2.15-0.54 2.95-1.35l11.04-10.97c1.15-1.14 0.39-3.09-1.17-3.09z"
                  fill="#F6F7F2"
                />
                <path
                  d="m75.51 13.76h-23.63c-2.17 0-3.9 1.74-3.9 4.05v11.36h14.71c1.13 0 2.15-0.54 2.95-1.35l11.04-10.97c1.15-1.14 0.39-3.09-1.17-3.09z"
                  fill="url(#headerGrad)"
                />
              </g>
            </svg>
            <span
              className={`font-disp tracking-[-0.02em] text-lg sm:text-xl font-bold whitespace-nowrap overflow-hidden transition-all duration-300 ease-out ${
                showNameInNav
                  ? 'max-w-[220px] opacity-100 ml-3 translate-x-0'
                  : 'max-w-0 opacity-0 ml-0 -translate-x-2 pointer-events-none'
              }`}
            >
              Thiago Esteves
            </span>
          </a>

          {/* Navigation Links Desktop */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7 font-mono-code text-xs uppercase tracking-wider">
            <a
              id="nav-lado-a"
              href="#lado-a"
              onClick={(e) => handleNavClick(e, 'lado-a')}
              className="text-[#F6F7F2] hover:text-[#D4FF3A] transition-colors font-medium cursor-pointer py-1"
            >
              Lado A
            </a>
            <a
              id="nav-lado-b"
              href="#lado-b"
              onClick={(e) => handleNavClick(e, 'lado-b')}
              className="text-[#F6F7F2] hover:text-[#FF4FA0] transition-colors font-medium cursor-pointer py-1"
            >
              Lado B
            </a>
            <a
              id="nav-bonus"
              href="#faixa-bonus"
              onClick={(e) => handleNavClick(e, 'faixa-bonus')}
              className="text-[#F6F7F2] hover:text-[#D4FF3A] transition-colors font-medium cursor-pointer py-1"
            >
              Bônus
            </a>
            <a
              id="nav-backstage"
              href="#backstage"
              onClick={(e) => handleNavClick(e, 'backstage')}
              className="text-[#F6F7F2] hover:text-[#D4FF3A] transition-colors font-medium cursor-pointer py-1"
            >
              Backstage
            </a>
            <a
              id="nav-headliner"
              href="#headliner"
              onClick={(e) => handleNavClick(e, 'headliner')}
              className="text-[#F6F7F2] hover:text-[#D4FF3A] transition-colors font-medium cursor-pointer py-1"
            >
              Headliner
            </a>

            {/* Seletor de Colunas Discreto no Cabeçalho (Modo Edição) */}
            {isEditMode && (
              <div className="hidden lg:flex items-center gap-1 bg-black/40 border border-white/20 rounded-md px-2 py-0.5 text-xs font-mono-code mr-1">
                <span className="text-[10px] text-[#AFC0FF] font-bold uppercase mr-1">Colunas:</span>
                {([1, 2, 3] as const).map((cols) => (
                  <button
                    key={cols}
                    type="button"
                    onClick={() => setGridColumns(cols)}
                    className={`px-1.5 py-0.5 rounded text-[11px] font-bold transition-all cursor-pointer ${
                      gridColumns === cols
                        ? 'bg-[#D4FF3A] text-[#0F1222] font-black'
                        : 'text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                    title={`Ajustar grid para ${cols} ${cols === 1 ? 'coluna' : 'colunas'}`}
                  >
                    {cols}
                  </button>
                ))}
              </div>
            )}

            <a
              id="nav-contato"
              href="#contato"
              onClick={(e) => handleNavClick(e, 'contato')}
              className="faixa-clip bg-[#D4FF3A] text-[#0F1222] transition-all transform hover:-translate-y-0.5 font-bold cursor-pointer ml-1"
            >
              Contato
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              id="btn-mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#F6F7F2] hover:bg-[#1B34D6] rounded min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer transition-colors"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navegação mobile"
            className="md:hidden pb-4 border-t border-[#6F85FF]/40 flex flex-col font-mono-code text-sm animate-fade-in"
          >
            <a
              href="#lado-a"
              onClick={(e) => handleNavClick(e, 'lado-a')}
              className="text-[#F6F7F2] py-3 min-h-[44px] flex items-center border-b border-white/10 active:text-[#D4FF3A]"
            >
              Lado A
            </a>
            <a
              href="#lado-b"
              onClick={(e) => handleNavClick(e, 'lado-b')}
              className="text-[#F6F7F2] py-3 min-h-[44px] flex items-center border-b border-white/10 active:text-[#FF4FA0]"
            >
              Lado B
            </a>
            <a
              href="#faixa-bonus"
              onClick={(e) => handleNavClick(e, 'faixa-bonus')}
              className="text-[#D4FF3A] py-3 min-h-[44px] flex items-center border-b border-white/10 font-bold"
            >
              Bônus
            </a>
            <a
              href="#backstage"
              onClick={(e) => handleNavClick(e, 'backstage')}
              className="text-[#F6F7F2] py-3 min-h-[44px] flex items-center border-b border-white/10 active:text-[#D4FF3A]"
            >
              Backstage
            </a>
            <a
              href="#headliner"
              onClick={(e) => handleNavClick(e, 'headliner')}
              className="text-[#F6F7F2] py-3 min-h-[44px] flex items-center border-b border-white/10 active:text-[#D4FF3A]"
            >
              Headliner
            </a>
            <div className="pt-3 pb-1">
              <a
                href="#contato"
                onClick={(e) => handleNavClick(e, 'contato')}
                className="faixa-clip bg-[#D4FF3A] text-[#0F1222] text-center block w-full py-3 min-h-[44px] font-bold"
              >
                Contato
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;