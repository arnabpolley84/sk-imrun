import React from 'react';
import { AlertCircle } from 'lucide-react';
import { DENTAL_PROBLEMS, IMAGES } from '../data/clinicData';
import { TypewriterText } from './TypewriterText';
import { ClinicImage, DentalProblemIllustration } from './ClinicVisuals';

export const DentalProblemsSection: React.FC = () => {
  return (
    <section className="py-14 lg:py-20 bg-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Introductory Row matching reference .section-hairfall */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-7">
            <p className="font-cursive text-xl sm:text-2xl text-[#0d9488] mb-1.5">
              <TypewriterText text="Before Treatment: Identify the Cause" />
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#2c3145] leading-snug text-balance mb-3">
              <TypewriterText text="Common Dental Problems You Should Not Ignore" delay={120} block />
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-2xl">
              <TypewriterText
                text="Many dental concerns start subtly before causing noticeable discomfort. Recognizing early warning signs helps you seek timely consultation and protect your oral health."
                delay={220}
                block
              />
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100 h-52 sm:h-60 bg-slate-50">
              <ClinicImage
                src={IMAGES.examinationProcess}
                alt="Dentist explaining common dental problems using a tooth model"
                className="w-full h-full object-cover"
                fallbackLabel="Dental Examination & Oral Health Education"
              />
            </div>
          </div>
        </div>

        {/* 6 Educational Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DENTAL_PROBLEMS.map((problem, index) => (
            <article
              key={problem.id}
              className="rounded-xl bg-[#f8fafb] border border-slate-200/80 p-5 flex flex-col justify-between transition-colors hover:bg-[#f2f9fc]"
            >
              <div>
                <div className="flex items-center gap-4 mb-3.5">
                  <DentalProblemIllustration variant={problem.variant} />
                  <h3 className="text-base sm:text-lg font-bold text-[#2c3145] leading-snug">
                    <TypewriterText text={problem.title} delay={index * 60} block />
                  </h3>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  <TypewriterText text={problem.explanation} delay={index * 60 + 90} block />
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/80">
                <p className="text-xs font-semibold text-[#185ba2] mb-2 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <TypewriterText text="Common Warning Signs" delay={index * 60 + 140} showCursor={false} />
                </p>
                <ul className="space-y-1.5">
                  {problem.symptoms.map((symptom, sIdx) => (
                    <li key={symptom} className="text-xs sm:text-[13px] text-slate-700 flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0d9488] shrink-0" aria-hidden="true" />
                      <span>
                        <TypewriterText
                          text={symptom}
                          delay={index * 60 + 180 + sIdx * 40}
                          showCursor={false}
                        />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
