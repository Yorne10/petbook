import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';


export const routes: Routes = [
{
path: '',
canActivate: [AuthGuard],
loadComponent: () => import('./layout/shell.component').then(m => m.ShellComponent),
children: [
{ path: '', pathMatch: 'full', redirectTo: 'dashboard' },
{ path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent) },
{ path: 'owners', loadComponent: () => import('./pages/owners/owners-list.component').then(m => m.OwnersListComponent) },
{ path: 'owners/new', loadComponent: () => import('./pages/owners/owner-form.component').then(m => m.OwnerFormComponent) },
{ path: 'owners/:id/edit', loadComponent: () => import('./pages/owners/owner-form.component').then(m => m.OwnerFormComponent) },


{ path: 'pets', loadComponent: () => import('./pages/pets/pets-list.component').then(m => m.PetsListComponent) },
{ path: 'pets/new', loadComponent: () => import('./pages/pets/pet-form.component').then(m => m.PetFormComponent) },
{ path: 'pets/:id/edit', loadComponent: () => import('./pages/pets/pet-form.component').then(m => m.PetFormComponent) },


{ path: 'appointments', loadComponent: () => import('./pages/appointments/appointments-list.component').then(m => m.AppointmentsListComponent) },
{ path: 'appointments/new', loadComponent: () => import('./pages/appointments/appointment-form.component').then(m => m.AppointmentFormComponent) },


{ path: 'records', loadComponent: () => import('./pages/records/records-list.component').then(m => m.RecordsListComponent) },
{ path: 'records/new', loadComponent: () => import('./pages/records/record-form.component').then(m => m.RecordFormComponent) },
]
},
{ path: 'login', loadComponent: () => import('./pages/auth/login.component').then(m => m.LoginComponent) },
{ path: '**', redirectTo: '' }
];
