export type AppointmentStatus = 'Programada' | 'Completada' | 'Cancelada' | 'No Asistió';


export interface Appointment {
id: string;
petId: string;
ownerId: string;
vetId?: string;
reason: string;
start: string; // ISO datetime
end?: string; // ISO datetime
status: AppointmentStatus;
}
