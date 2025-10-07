import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DataService } from '../../core/services/data.service';


@Component({
standalone: true,
selector: 'app-pets-list',
imports: [CommonModule, RouterModule, MatTableModule, MatButtonModule, MatIconModule],
templateUrl: './pets-list.component.html',
styleUrl: './pets-list.component.scss'
})
export class PetsListComponent {
private data = inject(DataService);
pets$ = this.data.pets$; owners$ = this.data.owners$;
displayedColumns = ['name','species','owner','actions'];
ownerName(ownerId: string){ return this.owners$.value.find(o=>o.id===ownerId)?.fullName || '—'; }
remove(id: string){ this.data.deletePet(id); }
}
