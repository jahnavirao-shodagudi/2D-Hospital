import React, { useState } from 'react';
import { DEPARTMENTS } from '../data/hospitalData';
import { ArrowRight, Stethoscope } from 'lucide-react';

interface DepartmentsSectionProps {
  onBookDepartment: (departmentName: string, doctorName?: string) => void;
}

export function DepartmentsSection({ onBookDepartment }: DepartmentsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="departments" className="py-16 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-800 mb-2">
            Centers of Excellence
          </p>
          <h2 className="text-3xl font-bold text-teal-900 tracking-tight">
            Specialized Clinical Institutes
          </h2>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl">
            Every institute pairs subspecialty medical faculty with integrated diagnostic imaging and serene patient recovery environments.
          </p>
        </div>
      </div>

      {/* Asymmetric Bento Grid: Featured photo institutes + clean typographic institute cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DEPARTMENTS.map((dept, index) => {
          const hasImage = Boolean(dept.image) && !failedImages[dept.id];
          const isWideFeature = index === 0 || dept.id === 'neurology';

          return (
            <div
              key={dept.id}
              className={`bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-300 ${
                isWideFeature ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                {dept.image && (
                  <div className={`group relative w-full overflow-hidden bg-slate-100 ${isWideFeature ? 'h-56 sm:h-64' : 'h-48'}`}>
                    {hasImage ? (
                      <img
                        src={dept.image}
                        alt={dept.name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [dept.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-slate-100 to-teal-50 flex items-center justify-center">
                        <Stethoscope className="w-8 h-8 text-teal-700" />
                      </div>
                    )}
                    {dept.id === 'neurology' && hasImage && (
                      <div className="absolute bottom-2 right-2 rounded bg-slate-950/75 px-2 py-1 text-[10px] font-medium text-white">
                        <a
                          href="https://www.flickr.com/photos/53133240@N00/223220955"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          Big MRI by Muffet
                        </a>
                        {' · '}
                        <a
                          href="https://creativecommons.org/licenses/by/2.0/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          CC BY 2.0
                        </a>
                      </div>
                    )}
                    {dept.id === 'emergency' && hasImage && (
                      <div className="absolute bottom-2 right-2 max-w-[95%] rounded bg-slate-950/75 px-2 py-1 text-right text-[10px] font-medium text-white">
                        <a
                          href="https://commons.wikimedia.org/wiki/File:Emergencies_BlueNet_Hospitals_Los_Cabos.jpg"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          Emergency bay · BlueNet Hospitals
                        </a>
                        {' · '}
                        <a
                          href="https://creativecommons.org/licenses/by-sa/4.0/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          CC BY-SA 4.0
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <div className="p-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-medium text-teal-800">
                      0{index + 1}. {dept.floor}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{dept.waitTimeMinutes} min wait</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{dept.bedsAvailable} beds open</span>
                  </div>

                  <div>
                    <h3
                      className={`text-xl font-bold ${
                        dept.id === 'cardiology'
                          ? 'text-teal-900'
                          : dept.id === 'neurology'
                            ? 'text-teal-900'
                            : dept.id === 'emergency'
                              ? 'text-teal-900'
                              : dept.id === 'orthopedics'
                                ? 'text-teal-900'
                                : dept.id === 'pediatrics'
                                  ? 'text-teal-900'
                                  : dept.id === 'oncology'
                                    ? 'text-teal-900'
                                    : 'text-slate-900'
                      }`}
                    >
                      {dept.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Institute Lead: <span className="font-medium text-slate-800">{dept.head}</span>
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">{dept.description}</p>

                  <p className="text-xs text-slate-500 pt-1">
                    Capabilities: {dept.equipment.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-500">{dept.wingCode}</span>
                <button
                  type="button"
                  onClick={() => onBookDepartment(dept.name, dept.head)}
                  className="text-xs font-semibold text-teal-800 hover:text-teal-900 flex items-center gap-1.5 cursor-pointer group"
                >
                  <span>Consult Specialist</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
