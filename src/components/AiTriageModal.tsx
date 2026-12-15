import React, { useState } from 'react';
import { AlertCircle, Stethoscope, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { TriageResult } from '../types';

interface AiTriageModalProps {
  onBookAppointment: (department: string, doctorName: string) => void;
}

const SYMPTOM_PRESETS = [
  'Mild chest tightness and shortness of breath when climbing stairs',
  'Persistent migraine with light sensitivity for 2 days',
  'Twisted right ankle with swelling and pain on weight bearing',
];

export function AiTriageModal({ onBookAppointment }: AiTriageModalProps) {
  const [symptoms, setSymptoms] = useState('');
  const [age, setAge] = useState('');
  const [medicalHistory, setMedicalHistory] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TriageResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleTriageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/triage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptoms, age, medicalHistory }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to analyze symptoms');
      }
      setResult(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An error occurred during triage analysis';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="triage" className="py-16 max-w-7xl mx-auto px-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Clinical Intake */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-800 mb-2">
                Clinical Symptom Triage
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Not sure which department to visit?
              </h2>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                Enter your symptoms and brief history below. Our clinical triage assistant evaluates urgency, recommends the right specialist institute, and outlines immediate precautions.
              </p>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-700">Quick symptom examples:</p>
              <div className="space-y-2">
                {SYMPTOM_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSymptoms(preset)}
                    className="block w-full text-left text-xs text-slate-600 hover:text-teal-800 bg-slate-50 hover:bg-teal-50/60 border border-slate-200 rounded-lg px-3.5 py-2.5 transition-colors cursor-pointer"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Triage guidance supports care navigation and does not replace emergency medical intervention. For severe chest pain, stroke signs, or difficulty breathing, call 911 immediately.
            </p>
          </div>

          {/* Right Column: Form + Structured Output */}
          <div className="lg:col-span-7 space-y-6">
            <form onSubmit={handleTriageSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="triage-symptoms"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Primary Symptoms & Duration *
                </label>
                <textarea
                  id="triage-symptoms"
                  rows={3}
                  required
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Describe what you are experiencing, when it started, and severity..."
                  className="w-full bg-[#FAFBFD] border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-700 transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="triage-age"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Patient Age
                  </label>
                  <input
                    id="triage-age"
                    type="text"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="e.g., 42"
                    className="w-full bg-[#FAFBFD] border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-700 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="triage-history"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Relevant Medical History
                  </label>
                  <input
                    id="triage-history"
                    type="text"
                    value={medicalHistory}
                    onChange={(e) => setMedicalHistory(e.target.value)}
                    placeholder="e.g., Hypertension, Asthma"
                    className="w-full bg-[#FAFBFD] border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-700 transition-colors"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  disabled={loading || !symptoms.trim()}
                  className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Evaluating Symptoms...</span>
                    </>
                  ) : (
                    <>
                      <span>Assess Symptoms</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>

            {error && (
              <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm flex items-center gap-3">
                <AlertCircle className="w-5 h-5 shrink-0 text-rose-700" />
                <span>{error}</span>
              </div>
            )}

            {result && (
              <div className="border-t border-slate-200 pt-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500">Recommended Institute</p>
                    <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                      {result.recommendedDepartment}
                    </h3>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-semibold">
                    <span
                      className={
                        result.urgencyScore >= 7
                          ? 'text-rose-700'
                          : result.urgencyScore >= 4
                          ? 'text-amber-700'
                          : 'text-teal-800'
                      }
                    >
                      Urgency <span className="font-mono tabular-nums">{result.urgencyScore}/10</span>
                    </span>
                    <span className="text-slate-300" aria-hidden="true">
                      /
                    </span>
                    <span className="text-slate-900">{result.triageLevel}</span>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">{result.analysis}</p>

                {result.precautions && result.precautions.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-slate-900">Immediate Precautions</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {result.precautions.map((prec, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 px-3 py-2.5 rounded-lg border border-slate-200/80"
                        >
                          <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                          <span>{prec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <Stethoscope className="w-4 h-4 text-teal-700 shrink-0" />
                    <span>
                      Suggested Specialist:{' '}
                      <strong className="text-slate-900">{result.recommendedDoctor}</strong>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onBookAppointment(result.recommendedDepartment, result.recommendedDoctor)
                    }
                    className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Book Recommended Visit
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
