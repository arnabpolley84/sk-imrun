import React from 'react';
import { CheckCircle2, Phone, Calendar } from 'lucide-react';
import {
  CLINIC_INFO,
  IMAGES,
  PROCESS_STEPS,
  SMILE_BENEFITS,
} from '../data/clinicData';
import { TypewriterText } from './TypewriterText';
import { BeforeCareIllustration, ClinicImage } from './ClinicVisuals';

interface ProcessAndTransformationProps {
  onBookAppointment: () => void;
}

export const ProcessAndTransformation: React.FC<ProcessAndTransformationProps> = ({
  onBookAppointment,
}) => {
  return (
    <>
      {/* Step-by-Step Dental Care Process */}
      <section id="process" className="py-14 lg:py-20 bg-[#f8fafb] border-t border-slate-200/70">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-cursive text-xl sm:text-2xl text-[#0d9488] mb-1.5">
              <TypewriterText text="Attentive · Structured · Patient-Focused" />
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#2c3145] leading-snug text-balance">
              <TypewriterText text="Our Step-by-Step Dental Care Process" delay={120} block />
            </h2>
          </div>

          <div className="relative">
            {/* Desktop connecting line behind the 4 step cards */}
            <div
              className="hidden lg:block absolute top-24 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-[#0d9488]/25 via-[#185ba2]/40 to-[#0d9488]/25"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((step, index) => (
                <article
                  key={step.stepNumber}
                  className="bg-white rounded-[14px] shadow-[0_4px_16px_rgba(44,49,69,0.07)] border border-slate-100 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="relative h-48 bg-slate-100 overflow-hidden">
                    <ClinicImage
                      src={step.image}
                      alt={step.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackLabel={step.title}
                    />
                    <span
                      className="absolute top-3.5 left-3.5 w-10 h-10 rounded-full bg-[#0d9488] text-white text-sm font-bold flex items-center justify-center shadow-md tabular-nums"
                      aria-hidden="true"
                    >
                      {step.stepNumber}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs font-semibold text-[#185ba2] mb-1 tabular-nums">
                      <TypewriterText
                        text={`Step ${index + 1}`}
                        delay={index * 70}
                        showCursor={false}
                      />
                    </p>
                    <h3 className="text-lg font-bold text-[#2c3145] mb-2 leading-snug">
                      <TypewriterText text={step.title} delay={index * 70 + 70} block />
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      <TypewriterText text={step.description} delay={index * 70 + 130} block />
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mid-Page Contrasting Banner matching reference .pitch-section */}
      <section className="py-10 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-[#124e66] via-[#155e75] to-[#0f766e] text-white p-7 sm:p-10 lg:p-12 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-2.5 text-balance">
                  <TypewriterText text="Care for Your Teeth Before Discomfort Grows" block />
                </h2>
                <p className="text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">
                  <TypewriterText
                    text="Have questions about tooth pain, sensitivity, or a routine dental checkup? Speak directly with DR SK IMRAN at Santoshpur, Kolkata."
                    delay={120}
                    block
                  />
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                <a
                  href={CLINIC_INFO.phoneTel}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-white text-[#124e66] hover:bg-slate-100 text-sm font-bold transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <TypewriterText text={`Call ${CLINIC_INFO.phoneDisplay}`} showCursor={false} />
                </a>
                <button
                  type="button"
                  onClick={onBookAppointment}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#0d9488] hover:bg-[#0f766e] border border-white/30 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <TypewriterText text="Book Appointment" showCursor={false} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dental Smile Transformation Section matching reference .results */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-cursive text-xl sm:text-2xl text-[#0d9488] mb-1.5">
              <TypewriterText text="Oral Health & Everyday Confidence" />
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#2c3145] leading-snug text-balance mb-3">
              <TypewriterText text="Restore Your Smile and Confidence" delay={120} block />
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              <TypewriterText
                text="Maintaining your dental health can help you enjoy a healthier smile and greater confidence in everyday life."
                delay={220}
                block
              />
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left Comparison Card — Clearly Labelled Illustrative Before Visual */}
            <div className="lg:col-span-4 rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm flex flex-col">
              <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs font-semibold text-[#2c3145]">
                <TypewriterText text="Before Dental Care" showCursor={false} />
                <span className="text-slate-500 font-medium">Illustrative Visual</span>
              </div>
              <div className="flex-1 min-h-[260px]">
                <BeforeCareIllustration />
              </div>
            </div>

            {/* Center General Dental Care Benefits Checklist matching reference .feature-box */}
            <div className="lg:col-span-4 flex flex-col justify-center bg-[#f8fafb] rounded-2xl p-6 border border-slate-200/80">
              <h3 className="text-xl font-bold text-[#2c3145] text-center mb-1">
                <TypewriterText text="General Dental Care Benefits" block />
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 text-center mb-5">
                <TypewriterText text="Everyday goals of attentive oral care" delay={80} block />
              </p>

              <div className="space-y-3.5">
                {SMILE_BENEFITS.map((benefit, idx) => (
                  <div
                    key={benefit}
                    className="bg-[#f0fdf4] border border-[#b0f7c8] text-[#14532d] rounded-lg px-4 py-3 flex items-center gap-3 text-sm font-medium"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0d9488] shrink-0" aria-hidden="true" />
                    <span>
                      <TypewriterText text={benefit} delay={idx * 70} />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Comparison Card — Clearly Labelled Illustrative Healthy Smile Visual */}
            <div className="lg:col-span-4 rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm flex flex-col">
              <div className="px-4 py-2.5 bg-[#e4f5f4] border-b border-[#c5e8e5] flex items-center justify-between text-xs font-semibold text-[#0f766e]">
                <TypewriterText text="Healthy Smile Goal" showCursor={false} />
                <span className="text-[#0f766e]/80 font-medium">Illustrative Image</span>
              </div>
              <div className="flex-1 min-h-[220px] bg-slate-100">
                <ClinicImage
                  src={IMAGES.smileIllustrative}
                  alt="Illustrative healthy smile photograph showing clean natural teeth"
                  className="w-full h-full object-cover"
                  fallbackLabel="Illustrative Healthy Smile"
                />
              </div>
              <p className="px-4 py-2.5 text-xs text-slate-500 bg-slate-50 border-t border-slate-100 text-center">
                <TypewriterText
                  text="Illustrative stock imagery only — does not represent an actual patient treated by DR SK IMRAN."
                  delay={180}
                  block
                />
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
