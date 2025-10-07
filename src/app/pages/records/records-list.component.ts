import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { DataService } from '../../core/services/data.service';


@Component({
standalone: true,
selector: 'app-records-list',
imports: [CommonModule, RouterModule, MatTableModule, MatButtonModule],
templateUrl: './records-list.component.html',
styleUrl: './records-list.component.scss'
})
export class RecordsListComponent {
private data = inject(DataService);
records$ = this.data.records$; pets$ = this.data.pets$;
displayedColumns = ['date','pet','diagnosis','treatment','actions'];
petName(id: string){ return this.pets$.value.find(p=>p.id===id)?.name || '—'; }
remove(id: string){ this.data.deleteRecord(id); }
}
