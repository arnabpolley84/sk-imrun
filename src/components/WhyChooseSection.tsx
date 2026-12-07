import React from 'react';
import {
  UserCheck,
  HeartHandshake,
  Sparkles,
  ClipboardList,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { IMAGES, WHY_CHOOSE_FEATURES, WhyChooseFeature } from '../data/clinicData';
import { TypewriterText } from './TypewriterText';
import { ClinicImage } from './ClinicVisuals';

const ICON_MAP: Record<WhyChooseFeature['iconName'], React.ReactNode> = {
  'user-check': <UserCheck className="w-6 h-6" aria-hidden="true" />,
  'heart-handshake': <HeartHandshake className="w-6 h-6" aria-hidden="true" />,
  sparkles: <Sparkles className="w-6 h-6" aria-hidden="true" />,
  'clipboard-list': <ClipboardList className="w-6 h-6" aria-hidden="true" />,
  'message-circle': <MessageCircle className="w-6 h-6" aria-hidden="true" />,
  'shield-check': <ShieldCheck className="w-6 h-6" aria-hidden="true" />,
};

export const WhyChooseSection: React.FC = () => {
  return (
    <section
      id="why-choose"
      className="py-14 lg:py-20 bg-gradient-to-br from-[#eef7f8] via-[#e4f5f4]/70 to-[#f2f8fc] border-y border-slate-200/70"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Visual & Section Lead */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <p className="font-cursive text-xl sm:text-2xl text-[#0d9488] mb-1.5">
                <TypewriterText text="Attentive Dental Care in Santoshpur" />
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#2c3145] leading-snug text-balance mb-3">
                <TypewriterText
                  text="Why Choose DR SK IMRAN for Your Dental Care?"
                  delay={120}
                  block
                />
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                <TypewriterText
                  text="Good dental care starts with understanding your concerns and choosing appropriate care for your oral health."
                  delay={240}
                  block
                />
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-md border border-white bg-white flex-1 min-h-[240px]">
              <ClinicImage
                src={IMAGES.clinicInterior}
                alt="Clean and welcoming dental clinic room at DR SK IMRAN"
                className="w-full h-full object-cover"
                fallbackLabel="Clean Dental Consultation Environment"
              />
            </div>
          </div>

          {/* Right Column: 6 Feature Blocks matching reference .extraordinary-section */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_CHOOSE_FEATURES.map((feature, index) => (
              <div
                key={feature.id}
                className="bg-white rounded-xl p-5 shadow-sm border border-slate-200/80 flex items-start gap-4 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="w-12 h-12 rounded-full bg-[#185ba2] text-white flex items-center justify-center shrink-0 shadow-sm">
                  {ICON_MAP[feature.iconName]}
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#2c3145] mb-1.5 leading-snug">
                    <TypewriterText text={feature.title} delay={index * 60} block />
                  </h3>
                  <p className="text-[13px] sm:text-sm text-slate-600 leading-relaxed">
                    <TypewriterText text={feature.description} delay={index * 60 + 90} block />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
