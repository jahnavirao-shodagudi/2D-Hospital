import React, { useState } from 'react';
import {
  INITIAL_BED_STATUS,
  LAB_REPORTS,
  INITIAL_PRESCRIPTIONS,
  INSURANCE_PLANS,
} from '../data/hospitalData';
import {
  FileText,
  Pill,
  CheckCircle2,
  Calendar,
  ShieldCheck,
  X,
  RefreshCw,
} from 'lucide-react';
import { Appointment, LabReport, Prescription } from '../types';

export type PortalTab = 'status' | 'appointments' | 'records' | 'prescriptions' | 'insurance';

interface PatientPortalProps {
  appointments: Appointment[];
  onCancelAppointment: (id: string) => void;
  onRescheduleAppointment: (id: string, newDate: string, newTime: string) => void;
  onOpenBooking: () => void;
  activeTab: PortalTab;
  onTabChange: (tab: PortalTab) => void;
}

export function PatientPortal({
  appointments,
  onCancelAppointment,
  onRescheduleAppointment,
  onOpenBooking,
  activeTab,
  onTabChange,
}: PatientPortalProps) {

  const [prescriptions, setPrescriptions] = useState<Prescription[]>(INITIAL_PRESCRIPTIONS);
  const [refilledIds, setRefilledIds] = useState<Record<string, boolean>>({});
  const [selectedReport, setSelectedReport] = useState<LabReport | null>(null);
  const [reschedulingId, setReschedulingId] = useState<string | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState('2026-12-22');
  const [rescheduleTime, setRescheduleTime] = useState('10:30 AM');
  const [bedRefreshTime, setBedRefreshTime] = useState('Just now');
  const [selectedInsurerId, setSelectedInsurerId] = useState<string>(INSURANCE_PLANS[0].id);

  const handleRequestRefill = (id: string) => {
    setPrescriptions((prev) =>
      prev.map((rx) =>
        rx.id === id && rx.refillsLeft > 0
          ? { ...rx, refillsLeft: rx.refillsLeft - 1 }
          : rx
      )
    );
    setRefilledIds((prev) => ({ ...prev, [id]: true }));
  };

  const selectedInsurer =
    INSURANCE_PLANS.find((plan) => plan.id === selectedInsurerId) || INSURANCE_PLANS[0];

  return (
    <section id="portal" className="py-16 max-w-7xl mx-auto px-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10">
        {/* Header + Tabs */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 pb-6 border-b border-slate-200 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-800 mb-1">
              Patient Portal
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Clinical Records, Wait Times & Insurance
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 w-fit">
            {[
              { id: 'status', label: 'ER & Beds' },
              { id: 'appointments', label: `Visits (${appointments.length})` },
              { id: 'records', label: 'Lab Results' },
              { id: 'prescriptions', label: 'Prescriptions' },
              { id: 'insurance', label: 'Insurance' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id as PortalTab)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Live ER & Ward Capacity */}
        {activeTab === 'status' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-slate-600">
                Real-time ward capacity and emergency triage wait times across Apex Care wings.
              </p>
              <button
                type="button"
                onClick={() =>
                  setBedRefreshTime(
                    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:text-teal-900 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Refresh Status · Updated {bedRefreshTime}</span>
              </button>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-4">Clinical Ward</th>
                    <th className="py-3.5 px-4">Location</th>
                    <th className="py-3.5 px-4">Total Beds</th>
                    <th className="py-3.5 px-4">Occupied</th>
                    <th className="py-3.5 px-4">ICU Available</th>
                    <th className="py-3.5 px-4">Est. Wait</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                  {INITIAL_BED_STATUS.map((row) => (
                    <tr key={row.department} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-4 px-4 font-semibold text-slate-900">{row.department}</td>
                      <td className="py-4 px-4 text-slate-500">{row.floor}</td>
                      <td className="py-4 px-4 font-mono tabular-nums">{row.totalBeds}</td>
                      <td className="py-4 px-4 font-mono tabular-nums">{row.occupiedBeds}</td>
                      <td className="py-4 px-4 font-mono tabular-nums text-teal-800 font-semibold">
                        {row.icuAvailable} open
                      </td>
                      <td className="py-4 px-4 font-mono tabular-nums font-semibold text-slate-900">
                        {row.erWaitMinutes} mins
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Scheduled Appointments */}
        {activeTab === 'appointments' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Scheduled Visits</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Manage upcoming campus consultations or telehealth sessions.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Schedule New Visit
              </button>
            </div>

            {appointments.length === 0 ? (
              <div className="text-center py-14 border border-slate-200 rounded-xl bg-slate-50/50">
                <Calendar className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                <p className="text-sm font-semibold text-slate-900">No upcoming visits scheduled</p>
                <p className="text-xs text-slate-500 mt-1">
                  Book an in-person consultation or video telehealth visit anytime.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                {appointments.map((apt) => (
                  <div key={apt.id} className="p-5 bg-white space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-teal-800">{apt.department}</span>
                          <span aria-hidden="true">·</span>
                          <span>{apt.visitType}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums text-slate-700">
                            {apt.date} at {apt.time}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-slate-900">{apt.doctorName}</h4>
                        <p className="text-xs text-slate-500">
                          Patient: {apt.patientName}
                          {apt.insurance ? ` · Coverage: ${apt.insurance}` : ''}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-xs font-semibold text-teal-800">
                          Status: {apt.status}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setReschedulingId(reschedulingId === apt.id ? null : apt.id);
                            setRescheduleDate(apt.date);
                            setRescheduleTime(apt.time);
                          }}
                          className="px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                        >
                          Reschedule
                        </button>
                        <button
                          type="button"
                          onClick={() => onCancelAppointment(apt.id)}
                          className="px-3 py-1.5 bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>

                    {reschedulingId === apt.id && (
                      <div className="pt-4 border-t border-slate-100 flex flex-wrap items-end gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            New Date
                          </label>
                          <input
                            type="date"
                            value={rescheduleDate}
                            onChange={(e) => setRescheduleDate(e.target.value)}
                            className="border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            New Time
                          </label>
                          <select
                            value={rescheduleTime}
                            onChange={(e) => setRescheduleTime(e.target.value)}
                            className="border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 bg-white"
                          >
                            <option value="09:00 AM">09:00 AM</option>
                            <option value="10:30 AM">10:30 AM</option>
                            <option value="01:15 PM">01:15 PM</option>
                            <option value="03:00 PM">03:00 PM</option>
                          </select>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            onRescheduleAppointment(apt.id, rescheduleDate, rescheduleTime);
                            setReschedulingId(null);
                          }}
                          className="px-4 py-1.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-lg cursor-pointer"
                        >
                          Save Time
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Lab & Diagnostic Results */}
        {activeTab === 'records' && (
          <div className="space-y-4">
            <div className="mb-4">
              <h3 className="text-lg font-bold text-slate-900">Laboratory & Imaging Reports</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Select any diagnostic panel to inspect quantitative clinical metrics.
              </p>
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {LAB_REPORTS.map((rec) => (
                <div
                  key={rec.id}
                  className="p-5 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-slate-50 text-teal-800 rounded-lg border border-slate-200 shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{rec.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Ordered by {rec.doctor} ·{' '}
                        <span className="font-mono tabular-nums">{rec.date}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-xs font-semibold text-teal-800">
                      Result: {rec.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedReport(rec)}
                      className="px-4 py-2 bg-slate-900 hover:bg-teal-700 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      View Report
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Active Prescriptions */}
        {activeTab === 'prescriptions' && (
          <div className="space-y-4">
            <div className="mb-4">
              <h3 className="text-lg font-bold text-slate-900">Active Prescriptions</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Request express pickup at our Level 1 Outpatient Pharmacy (Suite 104).
              </p>
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {prescriptions.map((rx) => {
                const isRequested = Boolean(refilledIds[rx.id]);
                return (
                  <div
                    key={rx.id}
                    className="p-5 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 bg-slate-50 text-teal-800 rounded-lg border border-slate-200 shrink-0">
                        <Pill className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-900">
                          {rx.name} · <span className="font-normal text-slate-600">{rx.dosage}</span>
                        </h4>
                        <p className="text-xs text-slate-600">{rx.instructions}</p>
                        <p className="text-xs text-slate-500">
                          Prescribed by {rx.doctor} · Last filled {rx.lastFilled}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <span className="text-xs text-slate-600 font-mono tabular-nums">
                        {rx.refillsLeft} refills left
                      </span>

                      {isRequested ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Refill Queued · Ready in 2 hrs</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={rx.refillsLeft === 0}
                          onClick={() => handleRequestRefill(rx.id)}
                          className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-lg transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap"
                        >
                          Request Refill
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 5: Insurance & Pre-Check */}
        {activeTab === 'insurance' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-lg font-bold text-slate-900">In-Network Coverage Checker</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Select your insurance carrier to review standard in-network copayments for Emergency visits, Specialist consultations, and Telehealth.
              </p>

              <div className="space-y-2 pt-2">
                {INSURANCE_PLANS.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedInsurerId(plan.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl border transition-colors flex items-center justify-between cursor-pointer ${
                      selectedInsurerId === plan.id
                        ? 'bg-teal-50/60 border-teal-700 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-sm font-semibold">{plan.provider}</span>
                    <span className="text-xs font-medium text-teal-800">{plan.status}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 border border-slate-200 rounded-2xl p-6 bg-[#FAFBFD] space-y-6">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                  <p className="text-xs font-medium text-teal-800">Verified In-Network Carrier</p>
                  <h4 className="text-xl font-bold text-slate-900 mt-0.5">
                    {selectedInsurer.provider}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Accepted Plans: {selectedInsurer.planTypes.join(' · ')}
                  </p>
                </div>
                <ShieldCheck className="w-6 h-6 text-teal-700 shrink-0" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs text-slate-500">Emergency Room</p>
                  <p className="text-xl font-bold text-slate-900 font-mono tabular-nums mt-1">
                    {selectedInsurer.erCopay}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs text-slate-500">Specialist Consult</p>
                  <p className="text-xl font-bold text-slate-900 font-mono tabular-nums mt-1">
                    {selectedInsurer.specialistCopay}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs text-slate-500">Video Telehealth</p>
                  <p className="text-xl font-bold text-teal-800 font-mono tabular-nums mt-1">
                    {selectedInsurer.telehealthCopay}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-slate-500">
                  Financial counseling available Mon–Fri, 8:00 AM – 6:00 PM at Main Atrium Desk.
                </p>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-lg cursor-pointer"
                >
                  Book with Insurance
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Lab Report Detail Viewer Modal */}
      {selectedReport && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-mono text-teal-800 font-semibold">
                  Clinical Diagnostic Report · {selectedReport.date}
                </p>
                <h3 className="text-xl font-bold text-slate-900 mt-1">{selectedReport.title}</h3>
                <p className="text-xs text-slate-500 mt-1">
                  {selectedReport.department} · Reviewing Physician: {selectedReport.doctor}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close report"
                onClick={() => setSelectedReport(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">{selectedReport.summary}</p>

            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <th className="py-2.5 px-4 font-semibold">Metric</th>
                    <th className="py-2.5 px-4 font-semibold">Measured</th>
                    <th className="py-2.5 px-4 font-semibold">Reference Range</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {selectedReport.metrics.map((m) => (
                    <tr key={m.label}>
                      <td className="py-2.5 px-4 font-medium text-slate-900">{m.label}</td>
                      <td className="py-2.5 px-4 font-mono tabular-nums font-bold text-teal-800">
                        {m.value}
                      </td>
                      <td className="py-2.5 px-4 font-mono tabular-nums text-slate-500">
                        {m.range}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs font-semibold rounded-lg cursor-pointer"
              >
                Print Summary
              </button>
              <button
                type="button"
                onClick={() => setSelectedReport(null)}
                className="px-5 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
