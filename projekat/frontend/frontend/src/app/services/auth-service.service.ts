import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {
  hasRole(role: string): boolean {
    return !!sessionStorage.getItem(role);
  }

  constructor() { }
}
