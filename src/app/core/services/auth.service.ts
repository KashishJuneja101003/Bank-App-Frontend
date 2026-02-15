import { HttpClient } from "@angular/common/http";
import { LoginRequest, LoginResponse, RegisterRequest, AuthResponse } from "../../shared/models/auth.model";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({ providedIn: 'root' })
export class AuthService {

  private baseUrl = 'http://localhost:8080/employees/auth';

  constructor(private http: HttpClient) {}

  register(payload: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, payload);
  }

  login(data: LoginRequest) {
    return this.http.post<LoginResponse>(`${this.baseUrl}/login`, data);
  }

  saveAuth(response: AuthResponse | LoginResponse) {
  localStorage.setItem('token', response.token);
  localStorage.setItem('role', response.role);

  // Optional: save name or email if available
  if ('name' in response && response.name) {
    localStorage.setItem('name', response.name);
  }

  if ('email' in response && response.email) {
    localStorage.setItem('email', response.email);
  }
}


  getToken() {
    return localStorage.getItem('token');
  }

  getRole() {
    return localStorage.getItem('role');
  }

  logout() {
    localStorage.clear();
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
