import React from 'react';
import { Calendar, Phone, MapPin } from 'lucide-react';
import { CLINIC_INFO, IMAGES } from '../data/clinicData';
import { TypewriterText } from './TypewriterText';
import { ClinicImage } from './ClinicVisuals';

interface HeroSectionProps {
  onBookAppointment: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onBookAppointment }) => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#e4f5f4] via-[#f1f8fd] to-white pt-10 pb-14 lg:py-16 border-b border-slate-200/70"
    >
      {/* Subtle atmospheric dental wash */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#0d9488]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#0284c7]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left / Main Editorial Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="font-cursive text-xl sm:text-2xl text-[#0d9488] mb-2">
              <TypewriterText text="Your Smile, Our Priority" immediate delay={40} />
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#2c3145] leading-[1.2] tracking-tight text-balance mb-3">
              <TypewriterText
                text="Complete Dental Care for a Healthy, Confident Smile"
                immediate
                delay={140}
                block
              />
            </h1>

            <h2 className="text-base sm:text-lg font-semibold text-[#185ba2] mb-4">
              <TypewriterText
                text="Expert Attention. Comfortable Care. Healthier Smiles."
                immediate
                delay={300}
                block
              />
            </h2>

            <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed mb-7 max-w-xl">
              <TypewriterText
                text="Discover patient-focused dental care with DR SK IMRAN at Santoshpur, Kolkata. Take the next step towards maintaining healthy teeth, better oral hygiene, and a confident smile."
                immediate
                delay={420}
                block
              />
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-7">
              <button
                type="button"
                onClick={onBookAppointment}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-lg bg-[#0d9488] hover:bg-[#0f766e] text-white text-sm font-semibold shadow-md shadow-[#0d9488]/20 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d9488]"
              >
                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                <TypewriterText text="Book an Appointment" immediate delay={520} showCursor={false} />
              </button>

              <a
                href={CLINIC_INFO.phoneTel}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-lg bg-white hover:bg-[#eef6fc] text-[#185ba2] border border-[#185ba2]/30 text-sm font-semibold shadow-sm transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#185ba2]"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <TypewriterText text={`Call Now · ${CLINIC_INFO.phoneDisplay}`} immediate delay={580} showCursor={false} />
              </a>
            </div>

            {/* Verified Clinic Location Strip */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 border-t border-slate-200/80 text-xs sm:text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#2c3145]">
                <MapPin className="w-4 h-4 text-[#0d9488] shrink-0" aria-hidden="true" />
                <TypewriterText text="Santoshpur, Kolkata 700099" immediate delay={640} showCursor={false} />
              </span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="font-bengali text-[#185ba2] font-medium">
                <TypewriterText text={`${CLINIC_INFO.name} (${CLINIC_INFO.bengaliName})`} immediate delay={690} showCursor={false} />
              </span>
            </div>
          </div>

          {/* Right Column: High-Resolution Dental Clinic Consultation Photograph */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-xl border border-white/80 bg-white min-h-[280px] lg:min-h-[420px]">
              <ClinicImage
                src={IMAGES.heroConsultation}
                alt="Dentist consulting with a smiling patient in a bright modern dental clinic"
                className="w-full h-full object-cover"
                fallbackLabel="Dental Consultation at DR SK IMRAN"
              />
              <div
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1b2b42]/85 via-[#1b2b42]/45 to-transparent p-5 sm:p-6 text-white"
              >
                <p className="text-xs font-medium text-[#a7f3d0] mb-0.5">
                  <TypewriterText text={CLINIC_INFO.category} immediate delay={600} showCursor={false} />
                </p>
                <p className="text-base sm:text-lg font-semibold">
                  <TypewriterText
                    text={`${CLINIC_INFO.name} · ${CLINIC_INFO.shortAddress}`}
                    immediate
                    delay={660}
                    showCursor={false}
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
