
export type UserRole = 'GURU' | 'PEGAWAI';

export enum AssetStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED'
}

export enum DamageSeverity {
  LOW = 'Rendah',
  MEDIUM = 'Sederhana',
  HIGH = 'Tinggi'
}

export type DamageStatus = 'Baru' | 'Dalam Tindakan' | 'Selesai';
export type MovementStatus = 'Menunggu' | 'Diluluskan' | 'Ditolak';

export interface Asset {
  id: string;
  name: string;
  type: 'Harta Modal' | 'Aset Bernilai Rendah';
  location: string;
  serialNumber?: string;
  remarks: string;
  teacherName: string;
  registeredAt: string;
  status: AssetStatus;
}

export interface DamageReport {
  id: string;
  location: string;
  date: string;
  time: string;
  assetName: string;
  damageType: string;
  severity: DamageSeverity;
  reportedBy: string;
  status: DamageStatus;
}

export interface MovementRequest {
  id: string;
  assetType: string;
  serialNumber: string;
  officerName: string;
  date: string;
  newLocation: string;
  purpose: string;
  status: MovementStatus;
  requestedBy: string;
}

export interface KewForm {
  code: string;
  title: string;
  category: string;
}
