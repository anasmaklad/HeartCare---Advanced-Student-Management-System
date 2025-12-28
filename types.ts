
export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT'
}

export enum ViewMode {
  DASHBOARD = 'DASHBOARD',
  STUDENTS_LIST = 'STUDENTS_LIST',
  ANALYTICS = 'ANALYTICS',
  MEDICAL_AI = 'MEDICAL_AI',
  USER_MANAGEMENT = 'USER_MANAGEMENT'
}

export interface MedicalReport {
  id: string;
  diagnosis: string;
  doctorName: string;
  reportDate: string;
  treatmentPlan: string;
  hearingLevelLeft: number;
  hearingLevelRight: number;
}

export interface MedicalInfo extends Omit<MedicalReport, 'id'> {}

export interface AcademicRecord {
  grade: string;
  attendance: number;
  progressNotes: string;
}

export interface Student {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  medicalInfo: MedicalInfo;
  medicalHistory: MedicalReport[];
  academicRecord: AcademicRecord;
  enrollmentDate: string;
}

export interface AppUser {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  lastActive: string;
}

export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
  timestamp: number;
}
