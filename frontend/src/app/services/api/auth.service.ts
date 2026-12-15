import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000';
  // Login panna user, refresh pannalum irukum
  user = signal<{ id: string; name: string; email: string } | null>(
    JSON.parse(localStorage.getItem('user') || 'null')
  );
  get token() {
    return localStorage.getItem('token');
  }
  register(data: {
    name: string;
    phone: string;
    email: string;
    password: string;
  }):
   Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, data);
  }
  login(data: { email: string; password: string }):
   Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, data).pipe
    (
      tap(res => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
        this.user.set(res.user);
      })
    );
  }
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.user.set(null);
  }
}
