import React from 'react';
import { Phone, MapPin, Navigation, MessageCircle, Calendar, User } from 'lucide-react';
import { CLINIC_INFO, IMAGES } from '../data/clinicData';
import { TypewriterText } from './TypewriterText';
import { ClinicImage } from './ClinicVisuals';

interface ClinicDoctorSectionProps {
  onBookAppointment: () => void;
}

export const ClinicDoctorSection: React.FC<ClinicDoctorSectionProps> = ({
  onBookAppointment,
}) => {
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${CLINIC_INFO.name}, I would like to request a dental consultation.`
  )}`;

  return (
    <>
      {/* Clinic Information & Google Maps Section matching reference .our-clinic */}
      <section
        id="contact"
        className="py-14 lg:py-20 bg-[#f9fafb] border-y border-slate-200/80"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="font-cursive text-xl sm:text-2xl text-[#0d9488] mb-1.5">
              <TypewriterText text="Clinic Location & Contact" />
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#2c3145] leading-snug text-balance">
              <TypewriterText text="Visit DR SK IMRAN – Santoshpur, Kolkata" delay={100} block />
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Clinic Location Card */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-5 sm:p-6 shadow-[0_10px_25px_rgba(44,49,69,0.08)] border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="h-48 rounded-xl overflow-hidden bg-slate-100 mb-5">
                  <ClinicImage
                    src={IMAGES.clinicInterior}
                    alt="DR SK IMRAN Dental Clinic in Santoshpur, Kolkata"
                    className="w-full h-full object-cover"
                    fallbackLabel="DR SK IMRAN Dental Clinic"
                  />
                </div>

                <div className="mb-4">
                  <h3 className="text-xl font-bold text-[#2c3145]">
                    <TypewriterText text={CLINIC_INFO.name} />
                  </h3>
                  <p className="text-sm font-semibold text-[#0d9488] font-bengali mt-0.5">
                    <TypewriterText text={CLINIC_INFO.bengaliName} delay={80} />
                  </p>
                  <p className="text-xs font-medium text-slate-500 mt-1">
                    <TypewriterText text={CLINIC_INFO.category} delay={130} showCursor={false} />
                  </p>
                </div>

                <div className="space-y-3 text-sm text-slate-700 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#0d9488] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="leading-relaxed">
                        <TypewriterText text={CLINIC_INFO.address} delay={160} block />
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        <TypewriterText
                          text={`Google Maps Plus Code: ${CLINIC_INFO.plusCode}`}
                          delay={240}
                          block
                        />
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#185ba2] shrink-0" aria-hidden="true" />
                    <a
                      href={CLINIC_INFO.phoneTel}
                      className="font-semibold text-[#185ba2] hover:text-[#0d9488] transition-colors"
                    >
                      <TypewriterText text={CLINIC_INFO.phoneDisplay} delay={280} showCursor={false} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4 border-t border-slate-100">
                <a
                  href={CLINIC_INFO.phoneTel}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] rounded-lg bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <TypewriterText text="Call Now" showCursor={false} />
                </a>

                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] rounded-lg border border-[#185ba2] text-[#185ba2] hover:bg-[#eef6fc] text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <TypewriterText text="Get Directions" showCursor={false} />
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] rounded-lg bg-[#16a34a] hover:bg-[#15803d] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <TypewriterText text="WhatsApp" showCursor={false} />
                </a>
              </div>
            </div>

            {/* Embedded Google Map corresponding to Plus Code F9WX+VW Kolkata */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden shadow-[0_10px_25px_rgba(44,49,69,0.08)] border border-slate-200 bg-white flex flex-col min-h-[340px]">
              <div className="px-5 py-3.5 bg-white border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#2c3145]">
                  <TypewriterText text="Santoshpur Clinic Map · F9WX+VW Kolkata" showCursor={false} />
                </span>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#185ba2] hover:text-[#0d9488] underline underline-offset-2 whitespace-nowrap"
                >
                  Open in Google Maps
                </a>
              </div>
              <iframe
                title="Google Maps location for DR SK IMRAN Dental Clinic, Santoshpur, Kolkata"
                src={CLINIC_INFO.googleMapsEmbedUrl}
                className="w-full flex-1 min-h-[300px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Profile Section matching reference .meet-doctor */}
      <section id="about" className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="font-cursive text-xl sm:text-2xl text-[#0d9488] mb-1.5">
              <TypewriterText text="Dental Care in Santoshpur" />
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#2c3145] leading-snug">
              <TypewriterText text="Meet Your Dentist" delay={100} block />
            </h2>
          </div>

          <div className="bg-[#f8fafb] rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center md:items-stretch gap-7">
            {/* Professional Dentist Portrait Placeholder (ready to replace with real photo) */}
            <div className="w-52 sm:w-56 shrink-0 rounded-xl border-2 border-dashed border-[#0d9488]/40 bg-gradient-to-b from-[#e4f5f4] to-[#eef6fc] flex flex-col items-center justify-center p-6 text-center min-h-[240px]">
              <div className="w-20 h-20 rounded-full bg-white text-[#0d9488] shadow-sm flex items-center justify-center mb-3 border border-[#0d9488]/20">
                <User className="w-10 h-10" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold text-[#2c3145]">
                <TypewriterText text="Doctor Portrait Placeholder" showCursor={false} />
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                <TypewriterText text="Ready for DR SK IMRAN's clinic photograph" delay={90} block />
              </p>
            </div>

            {/* Strictly Verified Doctor Details */}
            <div className="flex-1 flex flex-col justify-center text-center md:text-left">
              <p className="text-xs font-semibold text-[#0d9488] uppercase tracking-wider mb-1">
                <TypewriterText text={CLINIC_INFO.category} showCursor={false} />
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#2c3145]">
                <TypewriterText text={CLINIC_INFO.name} delay={80} />
              </h3>
              <p className="text-base sm:text-lg font-semibold text-[#185ba2] font-bengali mt-0.5 mb-4">
                <TypewriterText text={CLINIC_INFO.bengaliName} delay={150} />
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6 max-w-xl">
                <TypewriterText
                  text="DR SK IMRAN welcomes patients seeking dental consultation and care at Santoshpur, Kolkata."
                  delay={220}
                  block
                />
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <button
                  type="button"
                  onClick={onBookAppointment}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#0d9488] hover:bg-[#0f766e] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <TypewriterText text="Request Appointment" showCursor={false} />
                </button>
                <a
                  href={CLINIC_INFO.phoneTel}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-white border border-slate-300 hover:border-[#185ba2] text-[#2c3145] hover:text-[#185ba2] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <TypewriterText text={CLINIC_INFO.phoneDisplay} showCursor={false} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
