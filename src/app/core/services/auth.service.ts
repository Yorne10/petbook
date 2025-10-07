// src/app/core/services/auth.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

const KEY = 'pb_logged';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _logged$ = new BehaviorSubject<boolean>(localStorage.getItem(KEY) === '1');
  logged$ = this._logged$.asObservable();

  get isLogged(): boolean { return this._logged$.value; }

  login() {
    localStorage.setItem(KEY, '1');
    this._logged$.next(true);
  }

  logout() {
    localStorage.removeItem(KEY);
    this._logged$.next(false);
  }
}

