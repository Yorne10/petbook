import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { v4 as uuid } from 'uuid';
import { Owner } from '../models/owner.model';
import { Pet } from '../models/pet.model';
import { Vet } from '../models/vet.model';
import { Appointment } from '../models/appointment.model';
import { MedicalRecordEntry } from '../models/medical-record.model';

@Injectable({ providedIn: 'root' })
export class DataService {
  owners$ = new BehaviorSubject<Owner[]>([]);
  pets$ = new BehaviorSubject<Pet[]>([]);
  vets$ = new BehaviorSubject<Vet[]>([]);
  appointments$ = new BehaviorSubject<Appointment[]>([]);
  records$ = new BehaviorSubject<MedicalRecordEntry[]>([]);

  constructor() {
    const owner: Owner = { id: uuid(), fullName: 'Juan Pérez', phone: '555-123-4567', email: 'juan@example.com' };
    const pet: Pet = { id: uuid(), name: 'Luna', species: 'Perro', breed: 'Labrador', sex: 'H', ownerId: owner.id };
    const vet: Vet = { id: uuid(), fullName: 'Dra. Sofía Méndez', license: 'MVZ-12345', specialties: ['General', 'Vacunas'] };
    const appt: Appointment = { id: uuid(), petId: pet.id, ownerId: owner.id, vetId: vet.id, reason: 'Vacunación', start: new Date().toISOString(), status: 'Programada' };
    const rec: MedicalRecordEntry = { id: uuid(), petId: pet.id, date: new Date().toISOString(), diagnosis: 'Chequeo sano', vaccines: ['Rabia'], notes: 'Buen estado general.' };

    this.owners$.next([owner]);
    this.pets$.next([pet]);
    this.vets$.next([vet]);
    this.appointments$.next([appt]);
    this.records$.next([rec]);
  }

  // Owners
  upsertOwner(o: Partial<Owner> & { id?: string }) {
    const list = [...this.owners$.value];
    if (!o.id) { o.id = uuid(); list.push(o as Owner); }
    else { const i = list.findIndex(x => x.id === o.id); if (i > -1) list[i] = { ...(list[i]), ...(o as Owner) }; }
    this.owners$.next(list);
    return o.id!;
  }
  deleteOwner(id: string) { this.owners$.next(this.owners$.value.filter(x => x.id !== id)); }

  // Pets
  upsertPet(p: Partial<Pet> & { id?: string }) {
    const list = [...this.pets$.value];
    if (!p.id) { p.id = uuid(); list.push(p as Pet); }
    else { const i = list.findIndex(x => x.id === p.id); if (i > -1) list[i] = { ...(list[i]), ...(p as Pet) }; }
    this.pets$.next(list);
    return p.id!;
  }
  deletePet(id: string) { this.pets$.next(this.pets$.value.filter(x => x.id !== id)); }

  // Appointments
  upsertAppointment(a: Partial<Appointment> & { id?: string }) {
    const list = [...this.appointments$.value];
    if (!a.id) { a.id = uuid(); a.status = a.status ?? 'Programada'; list.push(a as Appointment); }
    else { const i = list.findIndex(x => x.id === a.id); if (i > -1) list[i] = { ...(list[i]), ...(a as Appointment) }; }
    this.appointments$.next(list);
    return a.id!;
  }
  deleteAppointment(id: string) { this.appointments$.next(this.appointments$.value.filter(x => x.id !== id)); }

  // Records
  upsertRecord(r: Partial<MedicalRecordEntry> & { id?: string }) {
    const list = [...this.records$.value];
    if (!r.id) { r.id = uuid(); list.push(r as MedicalRecordEntry); }
    else { const i = list.findIndex(x => x.id === r.id); if (i > -1) list[i] = { ...(list[i]), ...(r as MedicalRecordEntry) }; }
    this.records$.next(list);
    return r.id!;
  }
  deleteRecord(id: string) { this.records$.next(this.records$.value.filter(x => x.id !== id)); }
}
