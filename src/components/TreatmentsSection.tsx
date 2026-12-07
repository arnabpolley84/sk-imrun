import React, { useState } from 'react';
import { ArrowRight, Calendar, X, Check } from 'lucide-react';
import { TREATMENT_CARDS, TreatmentCardItem } from '../data/clinicData';
import { TypewriterText } from './TypewriterText';
import { ClinicImage } from './ClinicVisuals';

interface TreatmentsSectionProps {
  onSelectTreatmentBooking: (treatmentTitle: string) => void;
}

export const TreatmentsSection: React.FC<TreatmentsSectionProps> = ({
  onSelectTreatmentBooking,
}) => {
  const [activeTreatment, setActiveTreatment] = useState<TreatmentCardItem | null>(null);

  return (
    <section id="treatments" className="py-14 lg:py-20 bg-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Reference-style centered section heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-cursive text-xl sm:text-2xl text-[#0d9488] mb-1.5">
            <TypewriterText text="Personalized Attention for Your Dental Health" />
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#2c3145] leading-snug text-balance mb-3">
            <TypewriterText text="Comprehensive Dental Care" delay={120} block />
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
            <TypewriterText
              text="Explore the dental consultation and care areas below. Specific treatment options are discussed individually with DR SK IMRAN following an examination."
              delay={240}
              block
            />
          </p>
        </div>

        {/* 6 Overlapping Image-Based Treatment Cards matching La Derma .treatment-areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
          {TREATMENT_CARDS.map((card, index) => (
            <article
              key={card.id}
              className="group flex flex-col"
            >
              <div className="w-full h-60 rounded-[12px] overflow-hidden shadow-sm bg-slate-100">
                <ClinicImage
                  src={card.image}
                  alt={card.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  fallbackLabel={card.title}
                />
              </div>

              <div className="relative z-10 -mt-14 mx-auto w-[91%] flex-1 flex flex-col justify-between bg-white rounded-[10px] shadow-[0_6px_22px_rgba(44,49,69,0.09)] border border-slate-100 p-5 transition-transform duration-200 group-hover:-translate-y-1">
                <div>
                  <h3 className="text-lg font-bold text-[#2c3145] mb-2 leading-snug">
                    <TypewriterText text={card.title} delay={index * 70} block />
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    <TypewriterText text={card.shortDescription} delay={index * 70 + 100} block />
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTreatment(card)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#185ba2] hover:text-[#0d9488] py-2 px-1 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#185ba2]"
                  >
                    <TypewriterText text="Learn More" delay={index * 70 + 160} showCursor={false} />
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectTreatmentBooking(card.title)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-md bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d9488]"
                  >
                    <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <TypewriterText text="Book Appointment" delay={index * 70 + 190} showCursor={false} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Transparent Editable Consultation Note */}
        <p className="mt-10 text-center text-xs text-slate-500 max-w-2xl mx-auto">
          <TypewriterText
            text="Note: Listed categories represent general dental care areas for consultation inquiry. Availability and suitability of any procedure are confirmed directly during examination at the clinic."
            delay={200}
            block
          />
        </p>
      </div>

      {/* Informative Treatment Detail Modal */}
      {activeTreatment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1b2b42]/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-modal-title"
          onClick={() => setActiveTreatment(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 bg-slate-100">
              <ClinicImage
                src={activeTreatment.image}
                alt={activeTreatment.imageAlt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveTreatment(null)}
                aria-label="Close treatment details"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-[#2c3145] hover:bg-white flex items-center justify-center shadow-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <h3
                id="treatment-modal-title"
                className="text-xl font-bold text-[#2c3145] mb-2"
              >
                <TypewriterText text={activeTreatment.title} immediate block />
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                <TypewriterText text={activeTreatment.detailedNote} immediate delay={80} block />
              </p>
              <div className="space-y-2 mb-6">
                {activeTreatment.consultationFocus.map((point, idx) => (
                  <div key={point} className="flex items-start gap-2.5 text-sm text-[#2c3145]">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#e4f5f4] text-[#0d9488] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      <TypewriterText text={point} immediate delay={150 + idx * 70} />
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveTreatment(null)}
                  className="px-4 py-2.5 min-h-[42px] rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <TypewriterText text="Close" immediate showCursor={false} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = activeTreatment.title;
                    setActiveTreatment(null);
                    onSelectTreatmentBooking(title);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg bg-[#0d9488] hover:bg-[#0f766e] text-white text-sm font-semibold cursor-pointer"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <TypewriterText text="Book Appointment" immediate showCursor={false} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
