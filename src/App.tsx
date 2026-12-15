import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CampusFloorplan2D } from './components/CampusFloorplan2D';
import { AiTriageModal } from './components/AiTriageModal';
import { DepartmentsSection } from './components/DepartmentsSection';
import { DoctorsDirectory } from './components/DoctorsDirectory';
import { PatientPortal, PortalTab } from './components/PatientPortal';
import { BookingModal } from './components/BookingModal';
import { BodyCheckupModal } from './components/BodyCheckupModal';
import { Footer } from './components/Footer';
import { Appointment } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState('campus-map');
  const [portalTab, setPortalTab] = useState<PortalTab>('status');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isBodyCheckupOpen, setIsBodyCheckupOpen] = useState(false);
  const [bookingDept, setBookingDept] = useState('');
  const [bookingDoctor, setBookingDoctor] = useState('');

  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: 'apt-104821',
      patientName: 'Alex Mercer',
      doctorName: 'Dr. Sarah Jenkins, FACC',
      department: 'Cardiology & Vascular Institute',
      date: '2026-12-18',
      time: '10:30 AM',
      visitType: 'In-Person Visit',
      insurance: 'Blue Shield of California',
      status: 'Confirmed',
    },
  ]);

  const handleOpenBooking = (dept?: string, doctor?: string) => {
    setBookingDept(dept || '');
    setBookingDoctor(doctor || '');
    setIsBookingOpen(true);
  };

  const handleAddAppointment = (newApt: Appointment) => {
    setAppointments((prev) => [newApt, ...prev]);
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((apt) => apt.id !== id));
  };

  const handleRescheduleAppointment = (id: string, newDate: string, newTime: string) => {
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === id
          ? { ...apt, date: newDate, time: newTime, status: 'Rescheduled' }
          : apt
      )
    );
  };

  const handleJumpToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenInsurance = () => {
    setPortalTab('insurance');
    handleJumpToSection('portal');
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-slate-900 flex flex-col">
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        activeSection={activeSection}
        onNavigate={setActiveSection}
      />

      <main className="flex-1">
        <HeroSection
          onOpenBooking={() => handleOpenBooking()}
          onOpenBodyCheckup={() => setIsBodyCheckupOpen(true)}
          onOpenInsurance={handleOpenInsurance}
          onJumpToSection={handleJumpToSection}
        />

        <CampusFloorplan2D onBookDepartment={handleOpenBooking} />

        <AiTriageModal onBookAppointment={handleOpenBooking} />

        <DepartmentsSection onBookDepartment={handleOpenBooking} />

        <DoctorsDirectory onBookDoctor={handleOpenBooking} />

        <PatientPortal
          appointments={appointments}
          onCancelAppointment={handleCancelAppointment}
          onRescheduleAppointment={handleRescheduleAppointment}
          onOpenBooking={() => handleOpenBooking()}
          activeTab={portalTab}
          onTabChange={setPortalTab}
        />
      </main>

      <Footer />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialDepartment={bookingDept}
        initialDoctor={bookingDoctor}
        onAddAppointment={handleAddAppointment}
      />

      <BodyCheckupModal
        isOpen={isBodyCheckupOpen}
        onClose={() => setIsBodyCheckupOpen(false)}
        onAddAppointment={handleAddAppointment}
      />
    </div>
  );
}
