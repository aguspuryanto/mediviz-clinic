
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Stethoscope, 
  Settings, 
  FileText, 
  Activity, 
  CreditCard, 
  Database, 
  ShieldCheck,
  Package
} from 'lucide-react';

export const MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} />, roles: ['SUPER_ADMIN', 'CLINIC_ADMIN', 'DOCTOR'] },
  { id: 'patients', label: 'Pasien', icon: <Users size={20} />, roles: ['CLINIC_ADMIN', 'DOCTOR', 'NURSE'] },
  { id: 'encounters', label: 'Pelayanan (Poli)', icon: <Stethoscope size={20} />, roles: ['DOCTOR', 'NURSE'] },
  { id: 'pharmacy', label: 'Farmasi & KFA', icon: <Package size={20} />, roles: ['PHARMACIST', 'CLINIC_ADMIN'] },
  { id: 'satusehat', label: 'SatuSehat Hub', icon: <Activity size={20} />, roles: ['CLINIC_ADMIN'] },
  { id: 'billing', label: 'Keuangan & Fee', icon: <CreditCard size={20} />, roles: ['CLINIC_ADMIN'] },
  { id: 'tenants', label: 'Tenants (SaaS)', icon: <ShieldCheck size={20} />, roles: ['SUPER_ADMIN'] },
  { id: 'settings', label: 'Pengaturan', icon: <Settings size={20} />, roles: ['CLINIC_ADMIN'] },
];

export const DEPARTMENTS = [
  { id: 'POLI_UMUM', name: 'Poli Umum' },
  { id: 'POLI_GIGI', name: 'Poli Gigi' },
  { id: 'POLI_KIA', name: 'Poli KIA/Anak' },
  { id: 'POLI_SPESIALIS', name: 'Poli Spesialis' },
];

export const SATU_SEHAT_MODULES = [
  'Patient', 'Practitioner', 'Organization', 'Location', 'Encounter', 
  'Condition', 'Observation', 'Procedure', 'MedicationRequest', 'MedicationDispense'
];
