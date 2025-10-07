import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DataService } from '../../core/services/data.service';


@Component({
standalone: true,
selector: 'app-owners-list',
imports: [CommonModule, RouterModule, MatTableModule, MatButtonModule, MatIconModule],
templateUrl: './owners-list.component.html',
styleUrl: './owners-list.component.scss'
})
export class OwnersListComponent {
private data = inject(DataService);
owners$ = this.data.owners$;
displayedColumns = ['fullName','phone','email','actions'];
remove(id: string){ this.data.deleteOwner(id); }
}
