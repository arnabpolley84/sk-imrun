import React, { useState } from 'react';
import { DentalProblemItem } from '../data/clinicData';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const ClinicImage: React.FC<ClinicImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#e4f5f4] via-[#eef6fc] to-[#d9eceb] text-[#2c3145] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="w-12 h-12 text-[#0d9488] mb-2 opacity-80"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16 10c-4.5 0-8 3.6-8 8.4 0 5.4 2.4 10.6 4.8 17.2.9 2.4 2.8 4.4 4.4 4.4 1.8 0 2.5-3.2 4-7.6.7-2 1.6-3.2 2.8-3.2s2.1 1.2 2.8 3.2c1.5 4.4 2.2 7.6 4 7.6 1.6 0 3.5-2 4.4-4.4C37.6 29 40 23.8 40 18.4 40 13.6 36.5 10 32 10c-2.8 0-5.4 1.3-8 1.3S18.8 10 16 10Z"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-xs font-medium text-[#2c3145]/80">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
};

export const DentalProblemIllustration: React.FC<{
  variant: DentalProblemItem['variant'];
}> = ({ variant }) => {
  const accentMap: Record<DentalProblemItem['variant'], { bg: string; stroke: string; detail: string }> = {
    decay: { bg: '#eef6fc', stroke: '#185ba2', detail: '#0284c7' },
    sensitivity: { bg: '#e4f5f4', stroke: '#0d9488', detail: '#0284c7' },
    gum: { bg: '#eef6fc', stroke: '#0f766e', detail: '#185ba2' },
    broken: { bg: '#f1f5f9', stroke: '#2c3145', detail: '#0284c7' },
    plaque: { bg: '#e4f5f4', stroke: '#0d9488', detail: '#0f766e' },
    hygiene: { bg: '#eef6fc', stroke: '#185ba2', detail: '#0d9488' },
  };

  const palette = accentMap[variant];

  return (
    <div
      className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0 border border-[#d6e8eb]"
      style={{ backgroundColor: palette.bg }}
      aria-hidden="true"
    >
      <svg className="w-9 h-9" viewBox="0 0 48 48" fill="none">
        {/* Clean anatomical tooth outline */}
        <path
          d="M16 10c-4.2 0-7.5 3.4-7.5 8 0 5.2 2.3 10.2 4.5 16.5.8 2.3 2.5 4.2 4 4.2 1.7 0 2.4-3.1 3.8-7.2.6-1.9 1.5-3 3.2-3s2.6 1.1 3.2 3c1.4 4.1 2.1 7.2 3.8 7.2 1.5 0 3.2-1.9 4-4.2 2.2-6.3 4.5-11.3 4.5-16.5 0-4.6-3.3-8-7.5-8-2.6 0-5.1 1.2-8 1.2S18.6 10 16 10Z"
          fill="#ffffff"
          stroke={palette.stroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {variant === 'decay' && (
          <circle cx="29" cy="18" r="3.4" fill={palette.detail} fillOpacity="0.28" stroke={palette.detail} strokeWidth="1.8" />
        )}
        {variant === 'sensitivity' && (
          <path
            d="M25 14l-3 5h4l-3 5"
            stroke={palette.detail}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {variant === 'gum' && (
          <path
            d="M9 22c3.5-2.5 7-2.5 10.5 0 3 2.2 6 2.2 9 0 3.5-2.5 7-2.5 10.5 0"
            stroke={palette.detail}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        )}
        {variant === 'broken' && (
          <path
            d="M27 11l-4 6 4 3-3 5"
            stroke={palette.detail}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {variant === 'plaque' && (
          <path
            d="M14 23c3.5 1.8 16.5 1.8 20 0"
            stroke={palette.detail}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="2 4"
          />
        )}
        {variant === 'hygiene' && (
          <path
            d="M32 14l1.5 3.5L37 19l-3.5 1.5L32 24l-1.5-3.5L27 19l3.5-1.5L32 14Z"
            fill={palette.detail}
          />
        )}
      </svg>
    </div>
  );
};

export const BeforeCareIllustration: React.FC = () => (
  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#f1f5f9] to-[#e2e8f0] p-6 text-center">
    <svg className="w-32 h-32 mb-4" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      <path
        d="M42 30c-9 0-16 7.5-16 17.5 0 11 4.8 21.5 9.6 34.5 1.8 4.8 5.4 8.5 8.6 8.5 3.6 0 5.1-6.5 8-15 1.3-3.8 3.2-6 7.8-6s6.5 2.2 7.8 6c2.9 8.5 4.4 15 8 15 3.2 0 6.8-3.7 8.6-8.5C89.2 69 94 58.5 94 47.5 94 37.5 87 30 78 30c-5.6 0-10.8 2.6-18 2.6S47.6 30 42 30Z"
        fill="#f8fafc"
        stroke="#475569"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Illustrative plaque/cavity indicators */}
      <circle cx="71" cy="46" r="6" fill="#94a3b8" fillOpacity="0.45" stroke="#475569" strokeWidth="2" />
      <path d="M36 58c8 4 40 4 48 0" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" strokeDasharray="3 6" />
      <path d="M56 38l-4 7h6l-4 7" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <p className="text-sm font-semibold text-[#2c3145]">
      Illustrative Diagram: Untreated Plaque &amp; Enamel Wear
    </p>
    <p className="text-xs text-slate-600 mt-1 max-w-[240px]">
      Educational visual only — does not depict an actual patient.
    </p>
  </div>
);
