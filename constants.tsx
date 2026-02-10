
import React from 'react';
import { 
  LayoutDashboard, 
  ClipboardCheck, 
  FileText, 
  AlertTriangle, 
  Move, 
  Printer,
  Package
} from 'lucide-react';
import { KewForm } from './types';

// Data integrated from the provided teacher list images
export const LOCATION_TEACHER_MAP: Record<string, string> = {
  // BLOK A
  "Hentian Selesa (L) - Blok A": "Syed Ahmad Afiq Hasif bin Syed Ab Rahaman",
  "Hentian Selesa (P) - Blok A": "Zalhusyaini bt Hamzah",
  "Bilik Gerakan": "Tuan Nur Mastura bt Tuan Mohamed Hazirin",
  "Anjung Santapan": "Norazila bt Mohamed",
  "Bilik Pengawas": "Yarni bt Mohd Daud",
  "Bilik Pengurusan HEM": "Zakina bt Harun",
  "Bilik Kesihatan": "Ruzilawati bt Mohamad",
  "Bilik PJPK": "Mohd Kaziran bin Kadir",
  "Bilik Peperiksaan": "Nor Sharmy Suharmila bt Hassan",
  "Bilik Pengurusan Kokurikulum": "Cik Ku Fatimah bt Che Ku Yen",
  "Bilik Pengurusan Kurikulum": "Rozemah bt Sabtu",
  "Bilik Data dan Makmal Komputer": "Khairany bt Ab Azib",
  "Bilik PSS": "Jazilah bt Wan Mohd Kasim",
  "Bilik APD": "Siti Hanum bt Zahudi",
  "Bilik Kaunseling": "Wan Mohd Ruzaimin bin Wan Ariffin",
  
  // BLOK B
  "Dewan Cendikia": "Zalhusyaini bt Hamzah",
  "Bilik STEM": "Zalhusyaini bt Hamzah",
  "Hentian Selesa (GL) - Blok B": "Wan Mohd Ruzaimin bin Wan Ariffin",
  "Hentian Selesa (MP) - Blok B": "Norasyiqin bt Mohamad",

  // BLOK C
  "Hentian Selesa (GL) - Blok C": "Mohd Kaziran bin Kadir",
  "Hentian Selesa (GP) - Blok C": "Tina bt Zainal Abidin",
  "Hentian Selesa (ML) / OKU / Sukan": "Ridhauddin bin Mohamed",
  "Bengkel RGD": "Cik Ku Fatimah bt Che Ku Yen",
  "Hentian Selesa Ting 6": "Eliza bt Elias",

  // BLOK D
  "Hentian Selesa (MP) - Blok D": "Siti Hanum bt Zahudi",
  "Bilik Seminar Ruqayyah/SAL": "Nik Hasifah bt Nik Mustapha",
  "Bilik Muet": "Aziza bt Ab Rahman",
  "Bilik Kerja Kursus": "Mohd Eddie Mufti bin Mat Radzali",
  "Bilik Koperasi": "Wan Zarinah bt Wan Zin",
  "Bilik Seni Visual": "Suriana bt Md Lazim",
  "Bilik SRT": "Rohimah bt Che Mod",
  "Bilik Guru": "Tina bt Zainal Abidin",
  "Musalla Al'Aizza": "Zaiton bt Zakaria",

  // GURU KELAS / TINGKATAN
  "1 ARIF": "NORLAYLA BT IBRAHIM",
  "1 BESTARI": "NIK HASIFAH BT NIK MUSTAPHA",
  "1 CERDAS": "SALWANIE BT MAZLAN",
  "1 DEDIKASI": "RIDHAUDDIN BIN MOHAMED",
  "1 ELIT": "SITI SARAF BT RONI",
  "2 ARIF": "SITI HANUM BT ZAHUDI",
  "2 BESTARI": "NIK FATNI BT NIK ABDULLAH",
  "2 CERDAS": "NOR AZIAH BT ZAKARIA",
  "2 DEDIKASI": "SYED AHMAD AFIQ HASIF BIN SYED AB RAHMAN",
  "2 ELIT": "NOR ASHIKIN BT MOHD RAZALI",
  "3 ARIF": "ZALHUSYAINI BT HAMZAH",
  "3 BESTARI": "RUZILAWATI BT MOHAMAD",
  "3 CERDAS": "RAHANI BT JUSOH",
  "3 DEDIKASI": "RUSLIA BT TALIB",
  "3 ELIT": "MOHD HAZIM BIN MOHD GHAZALI",
  "4 ARIF": "ZAITON BT ZAKARIA",
  "4 BESTARI": "NOR AMALINA BT MD NAWI",
  "4 CERDAS": "WAN SHAFIEN BIN WAN MOHAMED",
  "4 DEDIKASI": "SURIANI BT MAT YATIM",
  "4 ELIT": "MUNIRAH BT MUSTAPHA",
  "5 ARIF": "ZAHARAH BT HAMZAH",
  "5 BESTARI": "ZALINA BT BIDIN",
  "5 CERDAS": "NOR'ELINA BT CHE KEREMA",
  "5 DEDIKASI": "HASHIDAH B ABDULLAH",
  "5 ELIT": "NURSYUHADA BT SHUKRI",
  "6 BAWAH 1": "NIK ROHANI BT NIK MUSTAPHA",
  "6 BAWAH 2": "HASNALIZA BT MD FAUZI",
  "6 BAWAH 3": "HALIMAHTUSAADIAH BT ALAF DIN",
  "6 ATAS 1": "NURHARYANI BT MOHAMMED NOR",
  "6 ATAS 2": "ADNAN BIN ABDUL RAHMAN",
  "6 ATAS 3": "ELIZA BT ELIAS"
};

export const LOCATIONS = Object.keys(LOCATION_TEACHER_MAP).sort();

// Helper to categorize locations
export const CLASSES = LOCATIONS.filter(loc => /^[1-6]/.test(loc));
export const SPECIAL_ROOMS = LOCATIONS.filter(loc => !/^[1-6]/.test(loc));

export const ASSET_TYPES = [
  "Harta Modal",
  "Aset Bernilai Rendah"
];

export const KEW_FORMS: KewForm[] = [
  { code: 'KEW.PA-1', title: 'Borang Laporan Penerimaan Aset Alih', category: 'Penerimaan' },
  { code: 'KEW.PA-2', title: 'Daftar Harta Modal', category: 'Penerimaan' },
  { code: 'KEW.PA-3', title: 'Daftar Aset Alih Bernilai Rendah (Inventori)', category: 'Penerimaan' },
  { code: 'KEW.PA-4', title: 'Senarai Daftar Harta Modal', category: 'Penerimaan' },
  { code: 'KEW.PA-5', title: 'Senarai Daftar Inventori', category: 'Penerimaan' },
  { code: 'KEW.PA-6', title: 'Senarai Aset Alih', category: 'Penggunaan' },
  { code: 'KEW.PA-7', title: 'Senarai Aset Alih di Lokasi', category: 'Penggunaan' },
  { code: 'KEW.PA-8', title: 'Daftar Pergerakan Aset', category: 'Penggunaan' },
  { code: 'KEW.PA-9', title: 'Borang Bawa Keluar Aset', category: 'Penggunaan' },
  { code: 'KEW.PA-10', title: 'Laporan Pemeriksaan Aset Alih', category: 'Pemeriksaan' },
  { code: 'KEW.PA-11', title: 'Sijil Tahunan Pemeriksaan Aset', category: 'Pemeriksaan' },
  { code: 'KEW.PA-12', title: 'Laporan Kerosakan Aset Alih', category: 'Pemeriksaan' },
];

export const MOCK_ASSETS = [
  {
    id: '1',
    name: 'Projektor Epson EB-X06',
    type: 'Harta Modal',
    location: 'Bilik Data dan Makmal Komputer',
    serialNumber: 'SN-EPS-9912',
    remarks: 'Berfungsi dengan baik',
    teacherName: 'Khairany bt Ab Azib',
    registeredAt: '2024-01-15',
    status: 'VERIFIED'
  },
  {
    id: '2',
    name: 'Kerusi Plastik Biru',
    type: 'Aset Bernilai Rendah',
    location: '1 ARIF',
    serialNumber: '-',
    remarks: 'Keadaan baru',
    teacherName: 'NORLAYLA BT IBRAHIM',
    registeredAt: '2024-02-10',
    status: 'VERIFIED'
  }
];
