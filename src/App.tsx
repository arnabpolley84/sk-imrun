/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { DentalProblemsSection } from './components/DentalProblemsSection';
import { ProcessAndTransformation } from './components/ProcessAndTransformation';
import { CareCarouselAndCta } from './components/CareCarouselAndCta';
import { ClinicDoctorSection } from './components/ClinicDoctorSection';
import { AppointmentReviewsFaqFooter } from './components/AppointmentReviewsFaqFooter';

export default function App() {
  const [preselectedConcern, setPreselectedConcern] = useState<string>(
    'General Dental Consultation'
  );

  const scrollToAppointment = (concern?: string) => {
    if (concern) {
      setPreselectedConcern(concern);
    }
    const target = document.getElementById('appointment');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2c3145]">
      <Header onBookAppointment={() => scrollToAppointment()} />

      <main className="flex-1">
        <HeroSection onBookAppointment={() => scrollToAppointment()} />

        <TreatmentsSection
          onSelectTreatmentBooking={(treatmentTitle) =>
            scrollToAppointment(treatmentTitle)
          }
        />

        <WhyChooseSection />

        <DentalProblemsSection />

        <ProcessAndTransformation
          onBookAppointment={() => scrollToAppointment()}
        />

        <CareCarouselAndCta
          onBookAppointment={() => scrollToAppointment()}
        />

        <ClinicDoctorSection
          onBookAppointment={() => scrollToAppointment()}
        />

        <AppointmentReviewsFaqFooter
          preselectedConcern={preselectedConcern}
        />
      </main>
    </div>
  );
}
