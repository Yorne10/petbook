import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { DataService } from '../../core/services/data.service';
import { AsyncPipe } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-appointment-form',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, AsyncPipe],
  templateUrl: './appointment-form.component.html'
})
export class AppointmentFormComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  data = inject(DataService);

  // <- no-nullable: los controles nunca contienen null
  form = this.fb.nonNullable.group({
    petId: ['', Validators.required],
    ownerId: ['', Validators.required],
    reason: ['', Validators.required],
    start: ['', Validators.required],
    status: ['Programada' as 'Programada' | 'Completada' | 'Cancelada' | 'No Asistió']
  });

  ngOnInit(){
    const owners = this.data.owners$.value; const pets = this.data.pets$.value;
    if (owners.length) this.form.patchValue({ ownerId: owners[0].id });
    if (pets.length) this.form.patchValue({ petId: pets[0].id });
  }

  save(){
    const v = this.form.getRawValue(); // sin nulls
    this.data.upsertAppointment({
      petId: v.petId,
      ownerId: v.ownerId,
      reason: v.reason,
      start: v.start,
      status: v.status
    });
    this.router.navigate(['/appointments']);
  }
}
