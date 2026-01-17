
export enum AppRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  CLINIC_ADMIN = 'CLINIC_ADMIN',
  DOCTOR = 'DOCTOR',
  NURSE = 'NURSE',
  PHARMACIST = 'PHARMACIST'
}

export enum SatuSehatStatus {
  UNSYNCED = 'UNSYNCED',
  PENDING = 'PENDING',
  SYNCED = 'SYNCED',
  FAILED = 'FAILED'
}

export interface Tenant {
  id: string;
  name: string;
  expiryDate: string;
  userQuota: number;
  activeUsers: number;
  features: string[]; // ['EMR', 'SATU_SEHAT', 'BILLING', 'PHARMACY']
  isActive: boolean;
}

export interface Patient {
  id: string;
  nik: string;
  name: string;
  birthDate: string;
  gender: 'M' | 'F';
  address: string;
  satuSehatId?: string;
}

export interface Encounter {
  id: string;
  patientId: string;
  practitionerId: string;
  department: string;
  status: 'ARRIVED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  timestamp: string;
  satuSehatStatus: SatuSehatStatus;
  diagnosis?: string;
  procedure?: string;
  medication?: string[];
}

export interface Practitioner {
  id: string;
  nik: string;
  name: string;
  specialty: string;
  baseFee: number;
  performanceBonus: number;
}
