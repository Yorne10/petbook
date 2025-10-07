import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { DataService } from '../../core/services/data.service';
import { Species } from '../../core/models/pet.model';

@Component({
  standalone: true,
  selector: 'app-pet-form',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './pet-form.component.html'
})
export class PetFormComponent {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  data = inject(DataService);

  id = this.route.snapshot.paramMap.get('id');
  species: Species[] = ['Perro','Gato','Ave','Conejo','Reptil','Otro'];

  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    species: ['Perro' as Species, Validators.required],
    breed: [''],
    sex: ['M' as 'M' | 'H'],
    birthDate: [''],
    ownerId: ['', Validators.required],
    notes: [''],
  });

  ngOnInit(){
    const owners = this.data.owners$.value;
    if (owners.length) this.form.patchValue({ ownerId: owners[0].id });
    if (this.id){
      const current = this.data.pets$.value.find(p => p.id === this.id);
      if (current) this.form.patchValue(current);
    }
  }

  save(){
    const v = this.form.getRawValue(); // sin nulls
    this.data.upsertPet({
      id: this.id ?? undefined,
      ...v
    });
    this.router.navigate(['/pets']);
  }
}
