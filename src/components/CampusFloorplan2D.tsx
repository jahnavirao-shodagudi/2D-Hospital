import React, { useState } from 'react';
import { MapPin, Navigation, Clock, Users, ArrowRight, Search } from 'lucide-react';
import { HOSPITAL_FLOORS } from '../data/hospitalData';
import { FloorRoom } from '../types';

interface CampusFloorplan2DProps {
  onBookDepartment: (departmentName: string, doctorName?: string) => void;
}

const CATEGORY_STYLES: Record<FloorRoom['category'], { fill: string; stroke: string; activeFill: string; label: string }> = {
  emergency: {
    fill: '#FFF1F2',
    stroke: '#FDA4AF',
    activeFill: '#FFE4E6',
    label: 'Emergency & Trauma',
  },
  diagnostics: {
    fill: '#F0F9FF',
    stroke: '#7DD3FC',
    activeFill: '#E0F2FE',
    label: 'Diagnostics & Lab',
  },
  clinical: {
    fill: '#F0FDFA',
    stroke: '#5EEAD4',
    activeFill: '#CCFBF1',
    label: 'Clinical Institutes',
  },
  surgical: {
    fill: '#EEF2FF',
    stroke: '#A5B4FC',
    activeFill: '#E0E7FF',
    label: 'Surgical Suites',
  },
  amenities: {
    fill: '#F8FAFC',
    stroke: '#CBD5E1',
    activeFill: '#E2E8F0',
    label: 'Atrium, Pharmacy & Gardens',
  },
};

export function CampusFloorplan2D({ onBookDepartment }: CampusFloorplan2DProps) {
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [selectedRoomId, setSelectedRoomId] = useState<string>('f1-er');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const currentFloor = HOSPITAL_FLOORS.find((f) => f.level === selectedLevel) || HOSPITAL_FLOORS[0];
  const selectedRoom =
    currentFloor.rooms.find((r) => r.id === selectedRoomId) || currentFloor.rooms[0];

  const handleSelectFloor = (level: number) => {
    setSelectedLevel(level);
    const nextFloor = HOSPITAL_FLOORS.find((f) => f.level === level);
    if (nextFloor && nextFloor.rooms.length > 0) {
      setSelectedRoomId(nextFloor.rooms[0].id);
    }
  };

  const matchingRoomsAcrossFloors = searchQuery.trim()
    ? HOSPITAL_FLOORS.flatMap((floor) =>
        floor.rooms
          .filter(
            (room) =>
              room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              room.suite.toLowerCase().includes(searchQuery.toLowerCase()) ||
              room.description.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map((room) => ({ level: floor.level, room }))
      )
    : [];

  return (
    <section id="campus-map" className="py-16 max-w-7xl mx-auto px-6">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-800 mb-2">
            2D Campus Wayfinding
          </p>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
            Interactive Hospital Floorplan & Live Wait Times
          </h2>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl">
            Select a floor and click any wing or suite to inspect real-time room capacity, department leads, and turn-by-turn walking directions from the Main Atrium.
          </p>
        </div>

        {/* Quick Wing Search */}
        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Find MRI, Pharmacy, ICU, Suite..."
            className="w-full bg-white border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-700"
          />
          {matchingRoomsAcrossFloors.length > 0 && (
            <div className="absolute right-0 left-0 top-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg z-30 max-h-60 overflow-y-auto divide-y divide-slate-100">
              {matchingRoomsAcrossFloors.map(({ level, room }) => (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => {
                    setSelectedLevel(level);
                    setSelectedRoomId(room.id);
                    setSearchQuery('');
                  }}
                  className="w-full text-left px-4 py-2.5 hover:bg-slate-50 flex items-center justify-between gap-2 cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-900">{room.name}</p>
                    <p className="text-[11px] text-slate-500">
                      Level {level} · {room.suite}
                    </p>
                  </div>
                  <span className="text-[11px] font-medium text-teal-800">Go</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Floor Selector Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200">
          {HOSPITAL_FLOORS.map((floor) => (
            <button
              key={floor.level}
              type="button"
              onClick={() => handleSelectFloor(floor.level)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedLevel === floor.level
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {floor.label}
            </button>
          ))}
        </div>

        {/* Clean Color Key */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#FFE4E6] border border-[#FDA4AF]" />
            Emergency
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#E0F2FE] border border-[#7DD3FC]" />
            Diagnostics
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#CCFBF1] border border-[#5EEAD4]" />
            Clinical
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#E0E7FF] border border-[#A5B4FC]" />
            Surgical
          </span>
        </div>
      </div>

      {/* Main 2D Blueprint + Inspector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Architectural 2D Floorplan SVG */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100 mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">{currentFloor.label}</h3>
              <p className="text-xs text-slate-500">{currentFloor.subtitle}</p>
            </div>
            <span className="text-xs font-mono text-slate-500 hidden sm:inline">
              North ↑ · Scale 1:250
            </span>
          </div>

          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 800 480"
              className="w-full h-auto min-w-[540px] select-none"
              role="img"
              aria-label={`Interactive 2D floorplan for ${currentFloor.label}`}
            >
              {/* Architectural Grid Background */}
              <defs>
                <pattern id="blueprintGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="#F1F5F9"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect x="0" y="0" width="800" height="480" rx="12" fill="#FAFBFD" />
              <rect x="0" y="0" width="800" height="480" rx="12" fill="url(#blueprintGrid)" />

              {/* Building Outer Envelope */}
              <rect
                x="28"
                y="32"
                width="744"
                height="426"
                rx="14"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="2"
              />

              {/* Main Corridors */}
              <rect x="44" y="255" width="712" height="58" rx="6" fill="#F1F5F9" />
              <rect x="372" y="235" width="56" height="105" rx="4" fill="#F1F5F9" />
              <text
                x="400"
                y="289"
                textAnchor="middle"
                className="fill-slate-400 text-[10px] font-semibold tracking-widest uppercase"
              >
                CENTRAL CONCOURSE & ELEVATORS A–D
              </text>

              {/* Clickable Architectural Rooms */}
              {currentFloor.rooms.map((room) => {
                const isSelected = room.id === selectedRoom.id;
                const style = CATEGORY_STYLES[room.category];
                const centerX = room.x + room.width / 2;
                const centerY = room.y + room.height / 2;

                return (
                  <g
                    key={room.id}
                    onClick={() => setSelectedRoomId(room.id)}
                    className="cursor-pointer transition-opacity hover:opacity-95"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedRoomId(room.id);
                      }
                    }}
                  >
                    <rect
                      x={room.x}
                      y={room.y}
                      width={room.width}
                      height={room.height}
                      rx="10"
                      fill={isSelected ? style.activeFill : style.fill}
                      stroke={isSelected ? '#0F766E' : style.stroke}
                      strokeWidth={isSelected ? 2.5 : 1.5}
                    />

                    {/* Suite Number Label */}
                    <text
                      x={room.x + 14}
                      y={room.y + 24}
                      className="fill-slate-500 text-[11px] font-mono font-medium"
                    >
                      {room.suite}
                    </text>

                    {/* Wait Badge on Room if waitMinutes defined */}
                    {typeof room.waitMinutes === 'number' && room.waitMinutes > 0 && (
                      <text
                        x={room.x + room.width - 14}
                        y={room.y + 24}
                        textAnchor="end"
                        className="fill-teal-800 text-[11px] font-mono font-semibold"
                      >
                        {room.waitMinutes}m wait
                      </text>
                    )}

                    {/* Room Title */}
                    <text
                      x={centerX}
                      y={centerY + 4}
                      textAnchor="middle"
                      className="fill-slate-900 text-[13px] font-bold"
                    >
                      {room.name}
                    </text>

                    {/* Capacity Subtext */}
                    <text
                      x={centerX}
                      y={centerY + 24}
                      textAnchor="middle"
                      className="fill-slate-600 text-[11px]"
                    >
                      {room.capacityLabel}
                    </text>
                  </g>
                );
              })}

              {/* Wayfinding Route Path from Origin to Selected Room */}
              <polyline
                points={selectedRoom.pathPoints}
                fill="none"
                stroke="#0F766E"
                strokeWidth="3.5"
                strokeDasharray="7 5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Origin Marker */}
              <circle
                cx={currentFloor.originX}
                cy={currentFloor.originY}
                r="7"
                fill="#0F172A"
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              <text
                x={currentFloor.originX}
                y={currentFloor.originY + 22}
                textAnchor="middle"
                className="fill-slate-900 text-[11px] font-semibold"
              >
                You Are Here: {currentFloor.originLabel}
              </text>
            </svg>
          </div>
        </div>

        {/* Right: Selected Suite Details & Walking Directions */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <p className="text-xs font-mono text-teal-800 font-semibold">
                  Level {currentFloor.level} · {selectedRoom.suite}
                </p>
                <h3 className="text-xl font-bold text-slate-900 mt-1">{selectedRoom.name}</h3>
              </div>
              <MapPin className="w-5 h-5 text-teal-700 shrink-0 mt-1" />
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{selectedRoom.description}</p>

            {/* Quick Facts Row */}
            <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-100">
              <div>
                <p className="text-xs text-slate-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Estimated Wait</span>
                </p>
                <p className="text-base font-bold text-slate-900 font-mono tabular-nums mt-1">
                  {selectedRoom.waitMinutes ? `${selectedRoom.waitMinutes} mins` : 'Walk-In'}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span>Current Capacity</span>
                </p>
                <p className="text-sm font-semibold text-slate-900 mt-1">
                  {selectedRoom.capacityLabel}
                </p>
              </div>
            </div>

            {selectedRoom.leadPhysician && (
              <p className="text-xs text-slate-600">
                Clinical Lead:{' '}
                <span className="font-semibold text-slate-900">{selectedRoom.leadPhysician}</span>
              </p>
            )}

            {/* Turn-by-turn Walking Directions */}
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-teal-700" />
                <span>Walking Directions from {currentFloor.originLabel}</span>
              </p>
              <ol className="space-y-2">
                {selectedRoom.directions.map((step, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-xs text-slate-600">
                    <span className="font-mono font-semibold text-teal-800 shrink-0">
                      0{index + 1}.
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() =>
                onBookDepartment(
                  selectedRoom.departmentMatch || 'Cardiology & Vascular Institute',
                  selectedRoom.leadPhysician
                )
              }
              className="w-full py-3 px-4 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Book Visit in This Wing</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
