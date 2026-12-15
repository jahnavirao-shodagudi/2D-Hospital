import React, { useEffect, useState } from 'react';
import { X, Calendar, CheckCircle2 } from 'lucide-react';
import { DEPARTMENTS, DOCTORS, INSURANCE_PLANS } from '../data/hospitalData';
import { Appointment } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDepartment?: string;
  initialDoctor?: string;
  onAddAppointment: (appointment: Appointment) => void;
}

export function BookingModal({
  isOpen,
  onClose,
  initialDepartment = '',
  initialDoctor = '',
  onAddAppointment,
}: BookingModalProps) {
  const [department, setDepartment] = useState(initialDepartment || DEPARTMENTS[0].name);
  const [doctorName, setDoctorName] = useState(initialDoctor || DOCTORS[0].name);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [visitType, setVisitType] = useState<'In-Person Visit' | 'Video Telehealth'>(
    'In-Person Visit'
  );
  const [insurance, setInsurance] = useState(INSURANCE_PLANS[0].provider);
  const [date, setDate] = useState('2026-12-20');
  const [time, setTime] = useState('10:30 AM');
  const [confirmedApt, setConfirmedApt] = useState<Appointment | null>(null);

  useEffect(() => {
    if (isOpen) {
      setConfirmedApt(null);
      if (initialDepartment) {
        setDepartment(initialDepartment);
      }
      if (initialDoctor) {
        setDoctorName(initialDoctor);
      } else if (initialDepartment) {
        const match = DOCTORS.find((d) => d.department === initialDepartment);
        if (match) setDoctorName(match.name);
      }
    }
  }, [isOpen, initialDepartment, initialDoctor]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;

    const newApt: Appointment = {
      id: `apt-${Date.now().toString().slice(-6)}`,
      patientName: patientName.trim(),
      doctorName,
      department,
      date,
      time,
      visitType,
      insurance,
      status: 'Confirmed',
    };

    onAddAppointment(newApt);
    setConfirmedApt(newApt);
  };

  const handleClose = () => {
    setConfirmedApt(null);
    setPatientName('');
    setPatientPhone('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          aria-label="Close booking dialog"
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
                  Confirmation #{confirmedApt.id.toUpperCase()}
                </p>
                <h3 className="text-xl font-bold text-slate-900">Appointment Confirmed</h3>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-5 bg-[#FAFBFD] space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Patient</span>
                <span className="font-semibold text-slate-900">{confirmedApt.patientName}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Specialist</span>
                <span className="font-semibold text-slate-900">{confirmedApt.doctorName}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Institute</span>
                <span className="font-medium text-slate-800 text-right">{confirmedApt.department}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Date & Time</span>
                <span className="font-mono tabular-nums font-semibold text-teal-800">
                  {confirmedApt.date} · {confirmedApt.time}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Format</span>
                <span className="font-medium text-slate-800">{confirmedApt.visitType}</span>
              </div>
            </div>

            <p className="text-xs text-slate-500">
              Your visit has been added to the Patient Portal under Scheduled Visits, where you can reschedule or cancel anytime.
            </p>

            <button
              type="button"
              onClick={handleClose}
              className="w-full py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Return to Apex Care
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-teal-50 text-teal-800 rounded-xl border border-teal-200">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Schedule Consultation</h3>
                <p className="text-xs text-slate-500">
                  Reserve an in-person campus visit or telehealth appointment.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Visit Type Segmented Control */}
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200">
                {(['In-Person Visit', 'Video Telehealth'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setVisitType(type)}
                    className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      visitType === type
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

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
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="(650) 555-0142"
                    className="w-full bg-[#FAFBFD] border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Clinical Institute
                </label>
                <select
                  value={department}
                  onChange={(e) => {
                    const nextDept = e.target.value;
                    setDepartment(nextDept);
                    const matchingDoc = DOCTORS.find((d) => d.department === nextDept);
                    if (matchingDoc) setDoctorName(matchingDoc.name);
                  }}
                  className="w-full bg-[#FAFBFD] border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-teal-700"
                >
                  {DEPARTMENTS.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Specialist Physician
                </label>
                <select
                  value={doctorName}
                  onChange={(e) => setDoctorName(e.target.value)}
                  className="w-full bg-[#FAFBFD] border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-teal-700"
                >
                  {DOCTORS.map((doc) => (
                    <option key={doc.id} value={doc.name}>
                      {doc.name} — {doc.title}
                    </option>
                  ))}
                </select>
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
                    Time Slot
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-[#FAFBFD] border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-teal-700"
                  >
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:30 AM">10:30 AM</option>
                    <option value="01:15 PM">01:15 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="04:30 PM">04:30 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Insurance Carrier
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
                  <option value="Self-Pay / Uninsured">Self-Pay / Financial Counseling</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Confirm Appointment
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
