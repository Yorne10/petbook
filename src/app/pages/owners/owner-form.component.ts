import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { DataService } from '../../core/services/data.service';

@Component({
  standalone: true,
  selector: 'app-owner-form',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './owner-form.component.html'
})
export class OwnerFormComponent {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  data = inject(DataService);

  id = this.route.snapshot.paramMap.get('id');

  form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    phone: ['', [Validators.required]],
    email: [''],
    address: ['']
  });

  ngOnInit(){
    if (this.id){
      const current = this.data.owners$.value.find(o => o.id === this.id);
      if (current) this.form.patchValue(current);
    }
  }

  save(){
    const v = this.form.getRawValue(); // sin nulls
    this.data.upsertOwner({ id: this.id ?? undefined, ...v });
    this.router.navigate(['/owners']);
  }
}
