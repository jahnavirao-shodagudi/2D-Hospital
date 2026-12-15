export interface Doctor {
  id: string;
  name: string;
  title: string;
  department: string;
  rating: number;
  patients: string;
  experience: string;
  initials: string;
  avatarColor: string;
  image?: string;
  bio: string;
  availableDays: string[];
  languages: string[];
}

export interface Department {
  id: string;
  name: string;
  shortName: string;
  floor: string;
  wingCode: string;
  description: string;
  head: string;
  bedsAvailable: number;
  waitTimeMinutes: number;
  equipment: string[];
  image?: string;
}

export interface TriageResult {
  triageLevel: string;
  recommendedDepartment: string;
  analysis: string;
  urgencyScore: number;
  precautions: string[];
  recommendedDoctor: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  doctorName: string;
  department: string;
  date: string;
  time: string;
  visitType: 'In-Person Visit' | 'Video Telehealth';
  insurance?: string;
  status: 'Confirmed' | 'Completed' | 'Rescheduled';
}

export interface BedStatus {
  department: string;
  floor: string;
  totalBeds: number;
  occupiedBeds: number;
  icuAvailable: number;
  erWaitMinutes: number;
}

export interface FloorRoom {
  id: string;
  name: string;
  suite: string;
  category: 'emergency' | 'diagnostics' | 'clinical' | 'amenities' | 'surgical';
  departmentMatch?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  waitMinutes?: number;
  capacityLabel: string;
  leadPhysician?: string;
  description: string;
  directions: string[];
  pathPoints: string;
}

export interface HospitalFloor {
  level: number;
  label: string;
  subtitle: string;
  originLabel: string;
  originX: number;
  originY: number;
  rooms: FloorRoom[];
}

export interface LabReport {
  id: string;
  title: string;
  date: string;
  doctor: string;
  department: string;
  status: 'Normal' | 'Reviewed' | 'Stable';
  summary: string;
  metrics: { label: string; value: string; range: string }[];
}

export interface Prescription {
  id: string;
  name: string;
  dosage: string;
  instructions: string;
  refillsLeft: number;
  doctor: string;
  pharmacy: string;
  lastFilled: string;
}

export interface InsurancePlan {
  id: string;
  provider: string;
  planTypes: string[];
  erCopay: string;
  specialistCopay: string;
  telehealthCopay: string;
  status: 'In-Network';
}
