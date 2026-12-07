import React, { useState } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { CLINIC_INFO, NAV_ITEMS } from '../data/clinicData';
import { TypewriterText } from './TypewriterText';

interface HeaderProps {
  onBookAppointment: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onBookAppointment }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo / Name */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d9488] rounded-md"
        >
          <span className="w-9 h-9 rounded-lg bg-[#0d9488] text-white flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M8.5 4.5C6.2 4.5 4.5 6.4 4.5 9c0 3 1.3 5.8 2.6 9.3.5 1.3 1.4 2.2 2.2 2.2.9 0 1.3-1.7 2.1-4 .3-1 .8-1.6 1.6-1.6s1.3.6 1.6 1.6c.8 2.3 1.2 4 2.1 4 .8 0 1.7-.9 2.2-2.2 1.3-3.5 2.6-6.3 2.6-9.3 0-2.6-1.7-4.5-4-4.5-1.5 0-2.9.7-4.5.7s-3-.7-4.5-.7Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="flex items-baseline gap-2 whitespace-nowrap">
            <span className="text-base sm:text-lg font-bold tracking-tight text-[#2c3145] whitespace-nowrap">
              <TypewriterText text={CLINIC_INFO.name} immediate showCursor={false} />
            </span>
            <span className="hidden sm:inline text-xs font-medium text-[#0d9488] font-bengali whitespace-nowrap">
              <TypewriterText text={CLINIC_INFO.bengaliName} immediate delay={120} showCursor={false} />
            </span>
          </span>
        </a>

        {/* Desktop Single-Line Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden xl:flex items-center gap-4 2xl:gap-5"
        >
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="text-[13px] font-medium text-[#2c3145]/85 hover:text-[#0d9488] transition-colors whitespace-nowrap shrink-0 py-1.5 border-b-2 border-transparent hover:border-[#0d9488] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d9488]"
            >
              <TypewriterText
                text={item.label}
                immediate
                delay={idx * 45}
                showCursor={false}
              />
            </a>
          ))}
        </nav>

        {/* Primary CTA & Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onBookAppointment}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d9488]"
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            <TypewriterText text="Book Appointment" immediate delay={180} showCursor={false} />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#2c3145] hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d9488]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 px-4 py-4 shadow-lg">
          <div className="sm:hidden pb-3 mb-3 border-b border-slate-100">
            <span className="text-sm font-semibold text-[#0d9488] font-bengali">
              <TypewriterText text={CLINIC_INFO.bengaliName} immediate showCursor={false} />
            </span>
          </div>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="px-3 py-2.5 min-h-[44px] flex items-center text-sm font-medium text-[#2c3145] hover:bg-[#e4f5f4]/60 hover:text-[#0d9488] rounded-lg transition-colors whitespace-nowrap"
              >
                <TypewriterText
                  text={item.label}
                  immediate
                  delay={idx * 25}
                  showCursor={false}
                />
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookAppointment();
              }}
              className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg bg-[#0d9488] hover:bg-[#0f766e] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <TypewriterText text="Book Appointment" immediate showCursor={false} />
            </button>
            <a
              href={CLINIC_INFO.phoneTel}
              className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg border border-[#185ba2] text-[#185ba2] hover:bg-[#eef6fc] text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <TypewriterText text={`Call ${CLINIC_INFO.phoneDisplay}`} immediate showCursor={false} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
