import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Phone,
  Calendar,
  MessageCircle,
  MapPin,
} from 'lucide-react';
import { CLINIC_INFO, DENTAL_CARE_AREAS } from '../data/clinicData';
import { TypewriterText } from './TypewriterText';
import { ClinicImage } from './ClinicVisuals';

interface CareCarouselAndCtaProps {
  onBookAppointment: () => void;
}

export const CareCarouselAndCta: React.FC<CareCarouselAndCtaProps> = ({
  onBookAppointment,
}) => {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const maxStart = Math.max(0, DENTAL_CARE_AREAS.length - visibleCount);
  const clampedStart = Math.min(startIndex, maxStart);

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  const whatsappDirectUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${CLINIC_INFO.name}, I would like to inquire about a dental consultation.`
  )}`;

  return (
    <>
      {/* Types of Dental Care Carousel matching reference .imageGallery */}
      <section className="py-14 lg:py-20 bg-[#f8fafb] border-t border-slate-200/70">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-cursive text-xl sm:text-2xl text-[#0d9488] mb-1">
                <TypewriterText text="Areas of Dental Focus" />
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#2c3145] leading-snug text-balance">
                <TypewriterText text="Explore Different Areas of Dental Care" delay={100} block />
              </h2>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous dental care area"
                className="w-11 h-11 rounded-full bg-white border border-slate-200 text-[#2c3145] hover:bg-[#0d9488] hover:text-white hover:border-[#0d9488] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next dental care area"
                className="w-11 h-11 rounded-full bg-white border border-slate-200 text-[#2c3145] hover:bg-[#0d9488] hover:text-white hover:border-[#0d9488] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Smooth Sliding Track */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${(clampedStart * 100) / visibleCount}%)`,
              }}
            >
              {DENTAL_CARE_AREAS.map((area, idx) => (
                <div
                  key={area.id}
                  className="shrink-0 px-2.5"
                  style={{ width: `${100 / visibleCount}%` }}
                >
                  <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-200/80 h-full flex flex-col">
                    <div className="h-56 rounded-lg overflow-hidden bg-slate-100">
                      <ClinicImage
                        src={area.image}
                        alt={area.imageAlt}
                        className="w-full h-full object-cover"
                        fallbackLabel={area.title}
                      />
                    </div>
                    <div className="pt-3.5 pb-1.5 px-1 text-center">
                      <h3 className="text-base font-bold text-[#2c3145] mb-1">
                        <TypewriterText text={area.title} delay={idx * 50} />
                      </h3>
                      <p className="text-xs text-slate-600">
                        <TypewriterText text={area.caption} delay={idx * 50 + 70} block />
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {Array.from({ length: maxStart + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setStartIndex(idx)}
                aria-label={`View slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  clampedStart === idx
                    ? 'w-7 bg-[#0d9488]'
                    : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Prominent Call-to-Action Section matching reference .call-action */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[22px] bg-gradient-to-br from-[#1b2b42] via-[#164a66] to-[#0f766e] text-white p-8 sm:p-10 lg:p-14 shadow-xl">
            <div className="max-w-3xl">
              <p className="font-cursive text-xl sm:text-2xl text-[#99f6e4] mb-2">
                <TypewriterText text="Reach Out Today" />
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-white leading-snug mb-3 text-balance">
                <TypewriterText
                  text="Take the First Step Towards a Healthier Smile"
                  delay={100}
                  block
                />
              </h2>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed mb-6">
                <TypewriterText
                  text="Your dental health deserves attention. Contact DR SK IMRAN to discuss your dental concerns and appointment requirements."
                  delay={200}
                  block
                />
              </p>

              {/* Contact info strip */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/90 mb-8 pb-6 border-b border-white/15">
                <a
                  href={CLINIC_INFO.phoneTel}
                  className="inline-flex items-center gap-2 hover:text-[#99f6e4] transition-colors font-medium"
                >
                  <Phone className="w-4 h-4 text-[#5eead4] shrink-0" aria-hidden="true" />
                  <span>
                    <TypewriterText text={`Call Us: ${CLINIC_INFO.phoneDisplay}`} showCursor={false} />
                  </span>
                </a>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#99f6e4] transition-colors font-medium"
                >
                  <MapPin className="w-4 h-4 text-[#5eead4] shrink-0" aria-hidden="true" />
                  <span>
                    <TypewriterText text={CLINIC_INFO.shortAddress} showCursor={false} />
                  </span>
                </a>
              </div>

              {/* Three Prominent Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={CLINIC_INFO.phoneTel}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-lg bg-white text-[#1b2b42] hover:bg-slate-100 text-sm font-bold shadow-sm transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <TypewriterText text="Call Now" showCursor={false} />
                </a>

                <button
                  type="button"
                  onClick={onBookAppointment}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-lg bg-[#0d9488] hover:bg-[#0f766e] text-white border border-white/25 text-sm font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <TypewriterText text="Book Appointment" showCursor={false} />
                </button>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-lg bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <TypewriterText text="WhatsApp Us" showCursor={false} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
