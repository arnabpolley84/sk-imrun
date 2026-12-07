import React, { useEffect, useState } from 'react';
import {
  Phone,
  MapPin,
  MessageCircle,
  Calendar,
  Clock,
  CheckCircle2,
  ChevronDown,
  Navigation,
  Edit3,
} from 'lucide-react';
import {
  CLINIC_INFO,
  FAQ_ITEMS,
  FOOTER_QUICK_LINKS,
  TREATMENT_CARDS,
} from '../data/clinicData';
import { TypewriterText } from './TypewriterText';

interface AppointmentReviewsFaqFooterProps {
  preselectedConcern: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  dentalConcern: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  preferredDate?: string;
  preferredTime?: string;
  dentalConcern?: string;
}

const TIME_PREFERENCES = [
  'Morning (10:00 AM – 12:30 PM)',
  'Afternoon (12:30 PM – 4:00 PM)',
  'Evening (4:00 PM – 8:00 PM)',
];

const CONCERN_OPTIONS = [
  ...TREATMENT_CARDS.map((t) => t.title),
  'Other Dental Concern',
];

export const AppointmentReviewsFaqFooter: React.FC<
  AppointmentReviewsFaqFooterProps
> = ({ preselectedConcern }) => {
  const todayStr = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    dentalConcern: preselectedConcern || 'General Dental Consultation',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(
    null
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  useEffect(() => {
    if (preselectedConcern) {
      setForm((prev) => ({ ...prev, dentalConcern: preselectedConcern }));
      setSubmittedWhatsappUrl(null);
    }
  }, [preselectedConcern]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (form.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email.trim())) {
        nextErrors.email = 'Please enter a valid email address.';
      }
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    const normalizedTen =
      digitsOnly.length === 12 && digitsOnly.startsWith('91')
        ? digitsOnly.slice(2)
        : digitsOnly.length === 11 && digitsOnly.startsWith('0')
        ? digitsOnly.slice(1)
        : digitsOnly;

    if (!/^[6-9]\d{9}$/.test(normalizedTen)) {
      nextErrors.phone =
        'Please enter a valid 10-digit Indian mobile number.';
    }

    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    }

    if (!form.preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time.';
    }

    if (!form.dentalConcern) {
      nextErrors.dentalConcern = 'Please select a dental concern.';
    }

    return nextErrors;
  };

  const buildWhatsappUrl = (data: FormState) => {
    const lines = [
      `Hello ${CLINIC_INFO.name} (${CLINIC_INFO.bengaliName}),`,
      `I would like to request a dental appointment:`,
      ``,
      `Name: ${data.fullName.trim()}`,
      `Phone: ${data.phone.trim()}`,
      data.email.trim() ? `Email: ${data.email.trim()}` : null,
      `Preferred Date: ${data.preferredDate}`,
      `Preferred Time: ${data.preferredTime}`,
      `Dental Concern: ${data.dentalConcern}`,
      data.message.trim() ? `Message: ${data.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines
    )}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const url = buildWhatsappUrl(form);
    setSubmittedWhatsappUrl(url);
  };

  const quickWhatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${CLINIC_INFO.name}, I would like to request a dental appointment.`
  )}`;

  const scrollToAppointment = () => {
    const el = document.getElementById('appointment');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Appointment Scheduling Section matching reference .appointment-area (#e4f5f4) */}
      <section
        id="appointment"
        className="py-16 lg:py-20 bg-[#e4f5f4] border-y border-[#c7e6e3]"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Informational Column */}
            <div className="lg:col-span-6 lg:pt-4">
              <p className="font-cursive text-xl sm:text-2xl text-[#0d9488] mb-1.5">
                <TypewriterText text="Appointment Request" />
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#2c3145] leading-snug mb-3 text-balance">
                <TypewriterText
                  text="Book Your Dental Consultation Today"
                  delay={100}
                  block
                />
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-7 max-w-lg">
                <TypewriterText
                  text="Get in touch with DR SK IMRAN to discuss your dental concerns and appointment requirements."
                  delay={180}
                  block
                />
              </p>

              {/* Verified Clinic Contact Box (no fabricated hours) */}
              <div className="bg-white/85 backdrop-blur-xs rounded-2xl p-6 border border-[#c7e6e3] space-y-4 shadow-xs max-w-lg">
                <div>
                  <h3 className="text-base font-bold text-[#2c3145]">
                    <TypewriterText
                      text={`${CLINIC_INFO.name} (${CLINIC_INFO.bengaliName})`}
                      showCursor={false}
                    />
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    <TypewriterText text={CLINIC_INFO.category} showCursor={false} />
                  </p>
                </div>

                <div className="flex items-start gap-3 text-sm text-slate-700">
                  <MapPin className="w-4 h-4 text-[#0d9488] mt-1 shrink-0" aria-hidden="true" />
                  <p className="leading-relaxed">
                    <TypewriterText text={CLINIC_INFO.address} delay={120} block />
                  </p>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-[#185ba2] shrink-0" aria-hidden="true" />
                  <a
                    href={CLINIC_INFO.phoneTel}
                    className="font-semibold text-[#185ba2] hover:text-[#0d9488] transition-colors"
                  >
                    <TypewriterText text={`Phone: ${CLINIC_INFO.phoneDisplay}`} showCursor={false} />
                  </a>
                </div>

                <div className="pt-2 border-t border-slate-200/70">
                  <a
                    href={quickWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#15803d] hover:text-[#166534] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <TypewriterText text="Request Directly via WhatsApp" showCursor={false} />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Appointment Form Card matching .form-appointment */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-2xl shadow-[0_12px_32px_rgba(44,49,69,0.10)] border border-white p-6 sm:p-8 max-w-xl mx-auto lg:ml-auto">
                <div className="text-center mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#2c3145]">
                    <TypewriterText text="Make An Appointment" block />
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    <TypewriterText
                      text="Fill in your details to generate a WhatsApp appointment request."
                      delay={80}
                      block
                    />
                  </p>
                </div>

                {submittedWhatsappUrl ? (
                  <div className="rounded-xl bg-[#f0fdf4] border border-[#b0f7c8] p-5 text-left space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-6 h-6 text-[#15803d] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h4 className="text-base font-bold text-[#14532d]">
                          <TypewriterText text="Appointment Request Ready for WhatsApp" immediate block />
                        </h4>
                        <p className="text-xs sm:text-sm text-[#166534] mt-1 leading-relaxed">
                          <TypewriterText
                            text="Your details are formatted below. Click the button to send your request to DR SK IMRAN via WhatsApp to confirm scheduling."
                            immediate
                            delay={70}
                            block
                          />
                        </p>
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-3.5 border border-[#b0f7c8] text-xs sm:text-sm text-slate-700 space-y-1">
                      <p>
                        <strong className="text-[#2c3145]">Name:</strong> {form.fullName}
                      </p>
                      <p>
                        <strong className="text-[#2c3145]">Phone:</strong> {form.phone}
                      </p>
                      {form.email && (
                        <p>
                          <strong className="text-[#2c3145]">Email:</strong> {form.email}
                        </p>
                      )}
                      <p>
                        <strong className="text-[#2c3145]">Preferred Date:</strong>{' '}
                        {form.preferredDate}
                      </p>
                      <p>
                        <strong className="text-[#2c3145]">Preferred Time:</strong>{' '}
                        {form.preferredTime}
                      </p>
                      <p>
                        <strong className="text-[#2c3145]">Dental Concern:</strong>{' '}
                        {form.dentalConcern}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={submittedWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <TypewriterText text="Send Request via WhatsApp" immediate showCursor={false} />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedWhatsappUrl(null)}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[44px] rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Edit3 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <TypewriterText text="Edit Details" immediate showCursor={false} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs sm:text-sm font-medium text-[#2c3145] mb-1"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({ ...form, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        placeholder="Enter your full name"
                        className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-slate-300 text-sm text-[#2c3145] focus:outline-none focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/20"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs sm:text-sm font-medium text-[#2c3145] mb-1"
                        >
                          Phone Number <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => {
                            setForm({ ...form, phone: e.target.value });
                            if (errors.phone) setErrors({ ...errors, phone: undefined });
                          }}
                          placeholder="10-digit mobile number"
                          className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-slate-300 text-sm text-[#2c3145] focus:outline-none focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/20"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs sm:text-sm font-medium text-[#2c3145] mb-1"
                        >
                          Email Address <span className="text-slate-400 font-normal">(optional)</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-slate-300 text-sm text-[#2c3145] focus:outline-none focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/20"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="preferredDate"
                          className="block text-xs sm:text-sm font-medium text-[#2c3145] mb-1"
                        >
                          Preferred Date <span className="text-red-600">*</span>
                        </label>
                        <div className="relative">
                          <input
                            id="preferredDate"
                            type="date"
                            min={todayStr}
                            required
                            value={form.preferredDate}
                            onChange={(e) => {
                              setForm({ ...form, preferredDate: e.target.value });
                              if (errors.preferredDate)
                                setErrors({ ...errors, preferredDate: undefined });
                            }}
                            className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-slate-300 text-sm text-[#2c3145] focus:outline-none focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/20"
                          />
                        </div>
                        {errors.preferredDate && (
                          <p className="mt-1 text-xs text-red-600">{errors.preferredDate}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="preferredTime"
                          className="block text-xs sm:text-sm font-medium text-[#2c3145] mb-1"
                        >
                          Preferred Time <span className="text-red-600">*</span>
                        </label>
                        <div className="relative">
                          <select
                            id="preferredTime"
                            required
                            value={form.preferredTime}
                            onChange={(e) => {
                              setForm({ ...form, preferredTime: e.target.value });
                              if (errors.preferredTime)
                                setErrors({ ...errors, preferredTime: undefined });
                            }}
                            className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-slate-300 text-sm text-[#2c3145] bg-white focus:outline-none focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/20"
                          >
                            <option value="">Select preferred time</option>
                            {TIME_PREFERENCES.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>
                        {errors.preferredTime && (
                          <p className="mt-1 text-xs text-red-600">{errors.preferredTime}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="dentalConcern"
                        className="block text-xs sm:text-sm font-medium text-[#2c3145] mb-1"
                      >
                        Dental Concern <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="dentalConcern"
                        required
                        value={form.dentalConcern}
                        onChange={(e) => {
                          setForm({ ...form, dentalConcern: e.target.value });
                          if (errors.dentalConcern)
                            setErrors({ ...errors, dentalConcern: undefined });
                        }}
                        className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-slate-300 text-sm text-[#2c3145] bg-white focus:outline-none focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/20"
                      >
                        {CONCERN_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.dentalConcern && (
                        <p className="mt-1 text-xs text-red-600">{errors.dentalConcern}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs sm:text-sm font-medium text-[#2c3145] mb-1"
                      >
                        Additional Message <span className="text-slate-400 font-normal">(optional)</span>
                      </label>
                      <textarea
                        id="message"
                        rows={3}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Briefly describe your symptoms or question"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#2c3145] focus:outline-none focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/20"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] rounded-lg bg-[#0d9488] hover:bg-[#0f766e] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <TypewriterText text="Request Appointment" showCursor={false} />
                    </button>

                    <div className="pt-2 text-center">
                      <a
                        href={quickWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#15803d] hover:underline"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <TypewriterText text="Or start a quick WhatsApp appointment request" showCursor={false} />
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Testimonial Section matching reference .testimonials (Strictly NO fake reviews/names/ratings) */}
      <section
        id="reviews"
        className="py-14 lg:py-20 bg-gradient-to-b from-white to-[#f8fafb]"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="font-cursive text-xl sm:text-2xl text-[#0d9488] mb-1.5">
                <TypewriterText text="Patient Feedback" />
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#2c3145] leading-snug mb-3 text-balance">
                <TypewriterText
                  text="What Patients Say About Their Experience"
                  delay={100}
                  block
                />
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                <TypewriterText
                  text="Patient experiences help visitors understand the importance of comfortable and attentive dental care."
                  delay={190}
                  block
                />
              </p>
            </div>

            {/* Editable Verified Reviews Placeholder Container */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#e4f5f4] text-[#0d9488] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#2c3145] mb-1.5">
                      <TypewriterText text="Verified Patient Reviews Section" block />
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      <TypewriterText
                        text="Genuine patient reviews for DR SK IMRAN will appear in this section once verified feedback is published. We do not display placeholder ratings or unverified testimonials."
                        delay={110}
                        block
                      />
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={scrollToAppointment}
                        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <TypewriterText text="Schedule a Visit" showCursor={false} />
                      </button>
                      <a
                        href={CLINIC_INFO.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#185ba2] hover:text-[#0d9488]"
                      >
                        <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <TypewriterText text="View Clinic on Google Maps" showCursor={false} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section matching reference #faq */}
      <section id="faq" className="py-14 lg:py-20 bg-white border-t border-slate-200/70">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="font-cursive text-xl sm:text-2xl text-[#0d9488] mb-1.5">
              <TypewriterText text="Common Questions" />
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#2c3145] leading-snug text-balance">
              <TypewriterText
                text="Frequently Asked Questions About Dental Care"
                delay={100}
                block
              />
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-xl border transition-colors ${
                    isOpen
                      ? 'border-[#0d9488]/40 bg-[#f7fcfc]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full px-5 py-4 min-h-[52px] flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#2c3145] leading-snug">
                      <TypewriterText
                        text={`${idx + 1}. ${faq.question}`}
                        delay={idx * 35}
                        showCursor={false}
                      />
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0d9488] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-200/60">
                      <TypewriterText text={faq.answer} immediate block />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Footer matching reference .footer-section */}
      <footer className="bg-[#f8fafb] border-t border-slate-200 pt-14 pb-20 md:pb-10">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-200">
            {/* Clinic Identity */}
            <div className="md:col-span-5">
              <h3 className="text-xl font-bold text-[#2c3145]">
                <TypewriterText text={CLINIC_INFO.name} />
              </h3>
              <p className="text-sm font-semibold text-[#0d9488] font-bengali mt-0.5 mb-3">
                <TypewriterText text={CLINIC_INFO.bengaliName} delay={80} />
              </p>
              <p className="text-sm text-slate-600 leading-relaxed max-w-md mb-5">
                <TypewriterText
                  text="Providing dental consultation and patient-focused dental care in Santoshpur, Kolkata."
                  delay={140}
                  block
                />
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={CLINIC_INFO.phoneTel}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <TypewriterText text="Call Now" showCursor={false} />
                </a>
                <a
                  href={quickWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-[#16a34a] hover:bg-[#15803d] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <TypewriterText text="WhatsApp" showCursor={false} />
                </a>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-slate-300 bg-white hover:border-[#185ba2] text-[#2c3145] hover:text-[#185ba2] text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <TypewriterText text="Google Maps" showCursor={false} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h4 className="text-sm font-bold text-[#2c3145] uppercase tracking-wider mb-4">
                <TypewriterText text="Quick Links" showCursor={false} />
              </h4>
              <ul className="space-y-2">
                {FOOTER_QUICK_LINKS.map((link, idx) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-600 hover:text-[#0d9488] transition-colors"
                    >
                      <TypewriterText text={link.label} delay={idx * 40} showCursor={false} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Details */}
            <div className="md:col-span-4">
              <h4 className="text-sm font-bold text-[#2c3145] uppercase tracking-wider mb-4">
                <TypewriterText text="Contact Details" showCursor={false} />
              </h4>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#0d9488] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block text-xs font-semibold text-[#2c3145]">Phone</span>
                    <a
                      href={CLINIC_INFO.phoneTel}
                      className="hover:text-[#0d9488] font-medium transition-colors"
                    >
                      <TypewriterText text={CLINIC_INFO.phoneDisplay} showCursor={false} />
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#0d9488] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block text-xs font-semibold text-[#2c3145]">Address</span>
                    <p className="leading-relaxed">
                      <TypewriterText text={CLINIC_INFO.address} delay={80} block />
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      <TypewriterText text={`Plus Code: ${CLINIC_INFO.plusCode}`} delay={160} />
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <p>
              <TypewriterText text="© 2026 DR SK IMRAN. All Rights Reserved." showCursor={false} />
            </p>
            <p className="font-bengali">
              <TypewriterText
                text={`${CLINIC_INFO.name} · ${CLINIC_INFO.bengaliName}`}
                showCursor={false}
              />
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Quick Bar (<= 15% mobile viewport height) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-12 bg-[#1b2b42] text-white border-t border-white/15 grid grid-cols-3 divide-x divide-white/15 shadow-lg">
        <a
          href={CLINIC_INFO.phoneTel}
          className="flex items-center justify-center gap-1.5 text-xs font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <TypewriterText text="Call Now" immediate showCursor={false} />
        </a>
        <a
          href={quickWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-xs font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <TypewriterText text="WhatsApp" immediate showCursor={false} />
        </a>
        <button
          type="button"
          onClick={scrollToAppointment}
          className="flex items-center justify-center gap-1.5 text-xs font-semibold bg-[#0d9488] hover:bg-[#0f766e] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <TypewriterText text="Book" immediate showCursor={false} />
        </button>
      </div>
    </>
  );
};
