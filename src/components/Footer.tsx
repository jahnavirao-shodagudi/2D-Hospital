import React from 'react';
import { PhoneCall, Mail, MapPin, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-14 text-slate-600 text-sm">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
        <div className="space-y-3">
          <p className="text-lg font-bold text-slate-900 font-display tracking-tight">Apex Care</p>
          <p className="text-xs text-slate-500 leading-relaxed">
            Apex Care Medical Center delivers Level 1 Trauma emergency medicine, specialized clinical institutes, and restorative healing environments in Palo Alto.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-3">
            Clinical Institutes
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <a href="#departments" className="hover:text-teal-800 transition-colors">
                Cardiology & Vascular
              </a>
            </li>
            <li>
              <a href="#departments" className="text-teal-900 hover:text-teal-950 transition-colors">
                Neurology & Neurosurgery
              </a>
            </li>
            <li>
              <a href="#departments" className="text-teal-900 hover:text-teal-950 transition-colors">
                Emergency & Trauma Level 1
              </a>
            </li>
            <li>
              <a href="#departments" className="text-teal-900 hover:text-teal-950 transition-colors">
                Orthopedics & Joint Restoration
              </a>
            </li>
            <li>
              <a href="#departments" className="text-teal-900 hover:text-teal-950 transition-colors">
                Pediatrics & Level IV NICU
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-3">
            Patient Navigation
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <a href="#campus-map" className="hover:text-teal-800 transition-colors">
                2D Campus Floorplan
              </a>
            </li>
            <li>
              <a href="#triage" className="hover:text-teal-800 transition-colors">
                AI Symptom Triage
              </a>
            </li>
            <li>
              <a href="#doctors" className="hover:text-teal-800 transition-colors">
                Find a Specialist
              </a>
            </li>
            <li>
              <a href="#portal" className="hover:text-teal-800 transition-colors">
                Lab Results & Prescriptions
              </a>
            </li>
            <li>
              <a href="#portal" className="hover:text-teal-800 transition-colors">
                Insurance Coverage Checker
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-3">
            Campus & Emergency
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li className="flex items-center gap-2 text-slate-700">
              <PhoneCall className="w-3.5 h-3.5 text-rose-700 shrink-0" />
              <span>Emergency 24/7: Dial 911 or (650) 555-0199</span>
            </li>
            <li className="flex items-center gap-2 text-slate-600">
              <MapPin className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              <span>750 Medical Center Dr, Palo Alto, CA</span>
            </li>
            <li className="flex items-center gap-2 text-slate-600">
              <Clock className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              <span>Visiting Hours: Daily 8:00 AM – 9:00 PM</span>
            </li>
            <li className="flex items-center gap-2 text-slate-600">
              <Mail className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              <span>care@apexcarehospital.org</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>© 2026 Apex Care Medical Center. JCI Gold Seal Accredited · HIPAA Compliant.</p>
        <div className="flex items-center gap-6">
          <a href="#portal" className="hover:text-slate-800 transition-colors">
            Patient Rights
          </a>
          <a href="#portal" className="hover:text-slate-800 transition-colors">
            Notice of Privacy Practices
          </a>
          <a href="#campus-map" className="hover:text-slate-800 transition-colors">
            Campus Accessibility
          </a>
        </div>
      </div>
    </footer>
  );
}
