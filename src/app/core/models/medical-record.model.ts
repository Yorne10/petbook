export interface MedicalRecordEntry {
id: string;
petId: string;
date: string; // ISO
weightKg?: number;
diagnosis?: string;
treatment?: string;
vaccines?: string[];
allergies?: string[];
nextVisit?: string; // ISO
notes?: string;
}
