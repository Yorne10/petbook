import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { DataService } from '../../core/services/data.service';


@Component({
standalone: true,
selector: 'app-record-form',
imports: [CommonModule, ReactiveFormsModule, RouterModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
templateUrl: './record-form.component.html'
})
export class RecordFormComponent {
private fb = inject(FormBuilder);
private router = inject(Router);
data = inject(DataService); // público


form = this.fb.group({
petId: ['', Validators.required],
date: [new Date().toISOString().substring(0,10), Validators.required],
weightKg: [null],
diagnosis: [''],
treatment: [''],
vaccines: [''],
allergies: [''],
notes: ['']
});


ngOnInit(){
const pets = this.data.pets$.value;
if (pets.length) this.form.patchValue({ petId: pets[0].id });
}


save(){
const v = this.form.value;
this.data.upsertRecord({
petId: v.petId!,
date: new Date(v.date!).toISOString(),
weightKg: v.weightKg ?? undefined,
diagnosis: v.diagnosis ?? undefined,
treatment: v.treatment ?? undefined,
vaccines: v.vaccines ? v.vaccines.split(',').map(x=>x.trim()) : undefined,
allergies: v.allergies ? v.allergies.split(',').map(x=>x.trim()) : undefined,
notes: v.notes ?? undefined,
});
this.router.navigate(['/records']);
}
}
