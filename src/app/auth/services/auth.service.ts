import { Injectable, computed, inject, signal } from '@angular/core';
import { CredentialsDto } from '../dto/credentials.dto';
import { LoginResponseDto } from '../dto/login-response.dto';
import { HttpClient } from '@angular/common/http';
import { API } from '../../../config/api.config';
import { Observable, tap } from 'rxjs';
import { ConnectedUser } from '../model/connected-user';

@Injectable({
  providedIn: 'root',
})

export class AuthService {
  private http = inject(HttpClient);
  #user = signal<ConnectedUser | null>(null);
  user = this.#user.asReadonly();
  isAuthenticated = computed(() => !!this.#user());

  constructor() {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this.#user.set(JSON.parse(storedUser));
    }
  }

  login(credentials: CredentialsDto): Observable<LoginResponseDto> {
    return this.http.post<LoginResponseDto>(API.login, credentials).pipe(
      tap((response) => {
        const connectedUser: ConnectedUser = {
          id: response.userId,
          email: credentials.email,
        };
        this.#user.set(connectedUser);
        localStorage.setItem('token', response.id);
        localStorage.setItem('user', JSON.stringify(connectedUser));
      }),
    );
  }

  logout() {
    this.#user.set(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
}
