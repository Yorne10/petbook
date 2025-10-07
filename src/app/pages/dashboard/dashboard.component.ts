import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { DataService } from '../../core/services/data.service';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [AsyncPipe, MatCardModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  data = inject(DataService);
  owners$ = this.data.owners$; pets$ = this.data.pets$; appts$ = this.data.appointments$; records$ = this.data.records$;
}
