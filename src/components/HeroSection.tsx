import React, { useState } from 'react';
import { ArrowRight, PhoneCall, ShieldCheck, Building2, HeartPulse, Map } from 'lucide-react';
import { HOSPITAL_IMAGES } from '../data/hospitalData';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onOpenBodyCheckup: () => void;
  onOpenInsurance: () => void;
  onJumpToSection: (id: string) => void;
}

export function HeroSection({
  onOpenBooking,
  onOpenBodyCheckup,
  onOpenInsurance,
  onJumpToSection,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="pt-10 pb-16 max-w-7xl mx-auto px-6">
      {/* 2-Column Editorial Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left Column: Value Proposition & Primary Actions */}
        <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>JCI Gold Accredited</span>
              <span aria-hidden="true">·</span>
              <span>Level 1 Trauma Center</span>
              <span aria-hidden="true">·</span>
              <span>Palo Alto, CA</span>
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-teal-900 tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Precision medicine designed around calm, human recovery.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Apex Care Medical Center brings together 142 board-certified specialists, real-time emergency triage, and sunlit healing suites under one roof. Explore our 2D campus map, assess symptoms immediately, or schedule your visit online.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded-lg transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenBodyCheckup}
                className="px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold rounded-lg border border-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
              >
                <HeartPulse className="w-4 h-4 text-teal-700" aria-hidden="true" />
                Complete Body Checkup
              </button>

              <button
                type="button"
                onClick={onOpenInsurance}
                className="px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold rounded-lg border border-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
              >
                <ShieldCheck className="w-4 h-4 text-teal-700" aria-hidden="true" />
                Insurance
              </button>

              <button
                type="button"
                onClick={() => onJumpToSection('triage')}
                className="px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold rounded-lg border border-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-2"
              >
                <HeartPulse className="w-4 h-4 text-teal-700" aria-hidden="true" />
                Symptom Triage
              </button>
            </div>
          </div>

          {/* Direct Emergency & Wayfinding Strip */}
          <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-3">
              <PhoneCall className="w-4 h-4 text-rose-700 shrink-0" />
              <span className="text-slate-600">
                24/7 Emergency Triage:{' '}
                <a href="tel:911" className="font-semibold text-slate-900 hover:text-rose-700 tabular-nums">
                  Dial 911
                </a>{' '}
                or{' '}
                <span className="font-mono text-xs text-slate-700 tabular-nums">(650) 555-0199</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => onJumpToSection('campus-map')}
              className="text-black font-semibold hover:underline cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5"
            >
              <Map className="w-4 h-4" aria-hidden="true" />
              Open 2D Campus Map
            </button>
          </div>
        </div>

        {/* Right Column: Full-bleed Architectural Hospital Atrium */}
        <div className="lg:col-span-6">
          <div className="group relative w-full h-80 sm:h-96 lg:h-full min-h-[380px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
            {!imgError ? (
              <img
                src={HOSPITAL_IMAGES.heroAtrium}
                alt="Sunlit limestone atrium inside Apex Care Medical Center pavilion with reception desk and olive courtyard"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-slate-100 via-teal-50 to-slate-200 flex flex-col items-center justify-center p-8 text-center">
                <Building2 className="w-12 h-12 text-teal-700 mb-3" />
                <p className="text-sm font-semibold text-slate-800">Apex Care Main Atrium Pavilion</p>
                <p className="text-xs text-slate-500 mt-1">750 Medical Center Drive · Open 24/7</p>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-6 text-white">
              <p className="text-xs font-medium text-teal-200">Main Pavilion · Ground Level</p>
              <p className="text-sm font-semibold mt-0.5">
                Daylit surgical & outpatient campus with direct courtyard access
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Clinical KPI Strip */}
      <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-2xl bg-white divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        <div className="p-6">
          <p className="text-xs font-medium text-slate-500">Current ER Wait Time</p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1 font-mono tabular-nums">6 min</p>
          <p className="text-xs text-teal-800 mt-1">Updated every 5 minutes · Level 1 Trauma</p>
        </div>
        <div className="p-6">
          <p className="text-xs font-medium text-slate-500">Board-Certified Faculty</p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1 font-mono tabular-nums">142</p>
          <p className="text-xs text-slate-600 mt-1">Across 6 specialized clinical institutes</p>
        </div>
        <div className="p-6">
          <p className="text-xs font-medium text-slate-500">Open ICU & Trauma Beds</p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1 font-mono tabular-nums">22 / 120</p>
          <p className="text-xs text-slate-600 mt-1">Ready for immediate inpatient admission</p>
        </div>
        <div className="p-6">
          <p className="text-xs font-medium text-slate-500">Clinical Safety & Outcomes</p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1 font-mono tabular-nums">99.4%</p>
          <p className="text-xs text-slate-600 mt-1 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-700 shrink-0" />
            <span>Zero-harm surgical accreditation</span>
          </p>
        </div>
      </div>
    </section>
  );
}
