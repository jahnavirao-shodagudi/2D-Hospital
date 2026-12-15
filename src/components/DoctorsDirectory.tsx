import React, { useState } from 'react';
import { DOCTORS } from '../data/hospitalData';
import { Star, ArrowRight, Search } from 'lucide-react';

interface DoctorsDirectoryProps {
  onBookDoctor: (department: string, doctorName: string) => void;
}

export function DoctorsDirectory({ onBookDoctor }: DoctorsDirectoryProps) {
  const [selectedDept, setSelectedDept] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [failedPortraits, setFailedPortraits] = useState<Record<string, boolean>>({});

  const departments = ['All', ...new Set(DOCTORS.map((d) => d.department))];

  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchesDept = selectedDept === 'All' || doc.department === selectedDept;
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !query ||
      doc.name.toLowerCase().includes(query) ||
      doc.title.toLowerCase().includes(query) ||
      doc.department.toLowerCase().includes(query);
    return matchesDept && matchesSearch;
  });

  return (
    <section id="doctors" className="py-16 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-800 mb-2">
            Medical Faculty
          </p>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
            Find a Board-Certified Specialist
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Filter by clinical institute or search by physician name to schedule an in-person or video consultation.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search physician or specialty..."
            className="w-full bg-white border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-700 transition-colors"
          />
        </div>
      </div>

      {/* Interactive Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 mb-8 w-fit max-w-full overflow-x-auto">
        {departments.map((dept) => (
          <button
            key={dept}
            type="button"
            onClick={() => setSelectedDept(dept)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              selectedDept === dept
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {dept === 'All' ? 'All Institutes' : dept.replace(' & ', ' · ')}
          </button>
        ))}
      </div>

      {/* Doctors Grid */}
      {filteredDoctors.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
          <p className="text-sm font-semibold text-slate-900">No specialists match your search.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedDept('All');
              setSearchTerm('');
            }}
            className="mt-3 text-xs font-semibold text-teal-800 hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doc) => {
            const showPhoto = Boolean(doc.image) && !failedPortraits[doc.id];

            return (
              <div
                key={doc.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    {showPhoto ? (
                      <div className="group w-16 h-16 rounded-xl border border-slate-200 shrink-0 overflow-hidden">
                        <img
                          src={doc.image}
                          alt={doc.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedPortraits((prev) => ({ ...prev, [doc.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      </div>
                    ) : (
                      <div
                        className={`w-16 h-16 rounded-xl border flex items-center justify-center font-bold text-lg shrink-0 ${doc.avatarColor}`}
                      >
                        {doc.initials}
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-slate-900 leading-snug">{doc.name}</h3>
                      <p className="text-xs font-medium text-teal-800 mt-0.5">{doc.title}</p>
                      <p className="text-xs text-slate-500 mt-1">{doc.department}</p>
                    </div>
                  </div>

                  {/* Unboxed Tabular Metrics */}
                  <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 text-xs">
                    <div>
                      <span className="text-slate-500 block">Rating</span>
                      <span className="font-bold text-slate-900 font-mono tabular-nums flex items-center gap-1 mt-0.5">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        {doc.rating.toFixed(1)}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Patients</span>
                      <span className="font-bold text-slate-900 font-mono tabular-nums mt-0.5 block">
                        {doc.patients}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Experience</span>
                      <span className="font-bold text-slate-900 font-mono tabular-nums mt-0.5 block">
                        {doc.experience}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">{doc.bio}</p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Clinic Days: {doc.availableDays.join(' · ')}</span>
                    <span>{doc.languages.join(', ')}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookDoctor(doc.department, doc.name)}
                    className="w-full py-2.5 px-4 bg-slate-900 hover:bg-teal-700 text-white text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Book Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
