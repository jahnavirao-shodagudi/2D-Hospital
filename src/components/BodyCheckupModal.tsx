import React, { useState } from 'react';
import { X, CheckCircle2, HeartPulse } from 'lucide-react';
import { INSURANCE_PLANS } from '../data/hospitalData';
import { Appointment } from '../types';

interface CheckupPackage {
  id: string;
  name: string;
  duration: string;
  biomarkers: string;
  price: string;
  physician: string;
  highlights: string[];
}

const CHECKUP_PACKAGES: CheckupPackage[] = [
  {
    id: 'pkg-essential',
    name: 'Essential Preventive Checkup',
    duration: '90 mins',
    biomarkers: '45 Biomarkers',
    price: '$240 (or $0 with Annual Preventive Coverage)',
    physician: 'Dr. Nadia Al-Mansoor, Ph.D.',
    highlights: [
      'Complete Blood Count & Comprehensive Metabolic Panel',
      'Lipid Profile, HbA1c Diabetes & Thyroid TSH Screen',
      'Resting 12-Lead ECG & Blood Pressure Evaluation',
    ],
  },
  {
    id: 'pkg-cardiac',
    name: 'Comprehensive Cardiac & Metabolic Panel',
    duration: '2.5 hrs',
    biomarkers: '82 Biomarkers',
    price: '$590',
    physician: 'Dr. Sarah Jenkins, FACC',
    highlights: [
      'Transthoracic Echocardiogram & Carotid Ultrasound',
      'Advanced ApoB, Lp(a), hs-CRP & Insulin Resistance',
      'Same-day Cardiologist Consultation & Action Plan',
    ],
  },
  {
    id: 'pkg-executive',
    name: 'Executive Full-Body & 3.0T MRI Screening',
    duration: 'Half Day',
    biomarkers: '115 Biomarkers',
    price: '$1,850',
    physician: 'Dr. Marcus Vance, M.D.',
    highlights: [
      'Non-Contrast 3.0T Brain, Chest & Abdominal MRI',
      'DEXA Body Composition & Bone Mineral Density Scan',
      '1-on-1 Multidisciplinary Physician Longevity Review',
    ],
  },
];

interface BodyCheckupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddAppointment: (appointment: Appointment) => void;
}

export function BodyCheckupModal({
  isOpen,
  onClose,
  onAddAppointment,
}: BodyCheckupModalProps) {
  const [selectedPkgId, setSelectedPkgId] = useState<string>(CHECKUP_PACKAGES[1].id);
  const [patientName, setPatientName] = useState('');
  const [date, setDate] = useState('2026-12-21');
  const [time, setTime] = useState('08:30 AM');
  const [insurance, setInsurance] = useState(INSURANCE_PLANS[0].provider);
  const [confirmedApt, setConfirmedApt] = useState<Appointment | null>(null);

  if (!isOpen) return null;

  const selectedPkg =
    CHECKUP_PACKAGES.find((p) => p.id === selectedPkgId) || CHECKUP_PACKAGES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;

    const newApt: Appointment = {
      id: `chk-${Date.now().toString().slice(-6)}`,
      patientName: patientName.trim(),
      doctorName: `${selectedPkg.physician} (${selectedPkg.name})`,
      department: 'Preventive Diagnostics & Screening',
      date,
      time,
      visitType: 'In-Person Visit',
      insurance,
      status: 'Confirmed',
    };

    onAddAppointment(newApt);
    setConfirmedApt(newApt);
  };

  const handleClose = () => {
    setConfirmedApt(null);
    setPatientName('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          aria-label="Close complete body checkup modal"
          onClick={handleClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 transition-colors p-2 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {confirmedApt ? (
          <div className="py-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-teal-50 text-teal-700 border border-teal-200 rounded-full flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-mono text-teal-800 font-semibold">
                  Checkup Booking #{confirmedApt.id.toUpperCase()}
                </p>
                <h3 className="text-xl font-bold text-slate-900">
                  Complete Body Checkup Scheduled
                </h3>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-5 bg-[#FAFBFD] space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Patient</span>
                <span className="font-semibold text-slate-900">{confirmedApt.patientName}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Selected Package</span>
                <span className="font-semibold text-slate-900 text-right">{selectedPkg.name}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Date & Arrival</span>
                <span className="font-mono tabular-nums font-semibold text-teal-800">
                  {confirmedApt.date} · {confirmedApt.time}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Check-In Location</span>
                <span className="font-medium text-slate-800">Level 1 · Rapid Lab (Suite 108)</span>
              </div>
            </div>

            <p className="text-xs text-slate-500">
              Please fast (water only) for 8 hours prior to your morning appointment. Your booking is visible in the Patient Portal.
            </p>

            <button
              type="button"
              onClick={handleClose}
              className="w-full py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center gap-3 pr-8">
              <div className="p-2.5 bg-teal-50 text-teal-800 rounded-xl border border-teal-200 shrink-0">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Complete Body Checkup Packages</h3>
                <p className="text-xs text-slate-500">
                  Same-day diagnostics, imaging, and physician review at our Palo Alto campus.
                </p>
              </div>
            </div>

            {/* Package Selection List */}
            <div className="space-y-3">
              {CHECKUP_PACKAGES.map((pkg) => {
                const isSelected = pkg.id === selectedPkgId;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPkgId(pkg.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-teal-50/50 border-teal-700'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900">{pkg.name}</span>
                      <span className="text-xs font-mono font-semibold text-teal-800">
                        {pkg.price}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {pkg.biomarkers} · {pkg.duration} · Lead: {pkg.physician}
                    </p>
                    <ul className="mt-2.5 space-y-1">
                      {pkg.highlights.map((item) => (
                        <li key={item} className="text-xs text-slate-600 flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </button>
                );
              })}
            </div>

            {/* Booking Form */}
            <form onSubmit={handleSubmit} className="pt-4 border-t border-slate-200 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Patient Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="e.g., Jane Doe"
                    className="w-full bg-[#FAFBFD] border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Insurance / Billing
                  </label>
                  <select
                    value={insurance}
                    onChange={(e) => setInsurance(e.target.value)}
                    className="w-full bg-[#FAFBFD] border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-teal-700"
                  >
                    {INSURANCE_PLANS.map((plan) => (
                      <option key={plan.id} value={plan.provider}>
                        {plan.provider}
                      </option>
                    ))}
                    <option value="Self-Pay / HSA / FSA">Self-Pay / HSA / FSA</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-[#FAFBFD] border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-teal-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Morning Arrival Slot
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-[#FAFBFD] border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-teal-700"
                  >
                    <option value="07:30 AM">07:30 AM (Fasting)</option>
                    <option value="08:30 AM">08:30 AM (Fasting)</option>
                    <option value="09:30 AM">09:30 AM (Fasting)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Book {selectedPkg.name}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
