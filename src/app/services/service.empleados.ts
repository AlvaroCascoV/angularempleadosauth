import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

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
    localStorage.setItem('accessToken', token);
  }

  getToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  removeToken(): void {
    localStorage.removeItem('accessToken');
  }

  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  //   // Get headers with token for authenticated requests
  //   getAuthHeaders(): HttpHeaders {
  //     const token = this.getToken();
  //     return new HttpHeaders()
  //       .set('Content-type', 'application/json')
  //       .set('Authorization', `Bearer ${token}`);
  //   }

  //   getEmpleados(): Observable<Array> {
  //     let request = 'api/empleados';
  //     let url = environment.urlApiEmpleados + request;
  //     return this._http.get<Array>(url);
  //   }
}
