import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Empleado } from '../models/empleados';

@Injectable()
export class ServiceEmpleados {
  constructor(private _http: HttpClient) {}

  loginPost(user: string, pass: string): Observable<any> {
    let loginInfo = {
      userName: user,
      password: pass,
    };
    let json = JSON.stringify(loginInfo);
    let header = new HttpHeaders().set('Content-type', 'application/json');
    let request = 'auth/login';
    let url = environment.urlApiEmpleados + request;
    return this._http.post(url, json, { headers: header });
  }

  setToken(token: string): void {
    environment.accessToken = token;
  }

  getToken(): string | null {
    return environment.accessToken;
  }

  removeToken(): void {
    environment.accessToken = null;
  }

  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  getAuthHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders()
      .set('Content-type', 'application/json')
      .set('Authorization', `Bearer ${token}`);
  }

  getUsuario(): Observable<Empleado> {
    let request = 'api/empleados/perfilempleado';
    let url = environment.urlApiEmpleados + request;
    let header = this.getAuthHeaders();
    return this._http.get<Empleado>(url, { headers: header });
  }

  getSubordinados(): Observable<Array<Empleado>> {
    let request = '/api/Empleados/Subordinados';
    let url = environment.urlApiEmpleados + request;
    let header = this.getAuthHeaders();
    return this._http.get<Array<Empleado>>(url, { headers: header });
  }
}
