import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environments';

@Injectable({
  providedIn: 'root',
})

export class AuthService {
  constructor(private http: HttpClient) {}

  login(data: any): Observable<any> {
    return this.http.post(`${environment.apiUrl}api/auth/login`, data);
  }

  register(data: any): Observable<any> {
    return this.http.post(`${environment.apiUrl}api/auth/register`, data);
  }
}
