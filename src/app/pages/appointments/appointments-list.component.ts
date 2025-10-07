import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { DataService } from '../../core/services/data.service';


@Component({
standalone: true,
selector: 'app-appointments-list',
imports: [CommonModule, RouterModule, MatTableModule, MatButtonModule, MatSelectModule],
templateUrl: './appointments-list.component.html',
styleUrl: './appointments-list.component.scss'
})
export class AppointmentsListComponent {
private data = inject(DataService);
appts$ = this.data.appointments$; owners$ = this.data.owners$; pets$ = this.data.pets$;
displayedColumns = ['date','pet','owner','reason','status','actions'];
ownerName(id: string){ return this.owners$.value.find(o=>o.id===id)?.fullName || '—'; }
petName(id: string){ return this.pets$.value.find(p=>p.id===id)?.name || '—'; }
remove(id: string){ this.data.deleteAppointment(id); }
}
