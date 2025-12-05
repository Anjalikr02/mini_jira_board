import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly STORAGE_KEY = 'jira_mini_auth';

  constructor(private router: Router) {}

  login(email: string, password: string): boolean {
    if (email === 'admin@test.com' && password === 'admin123') {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify({ email }));
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem(this.STORAGE_KEY);
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.STORAGE_KEY);
  }
}
