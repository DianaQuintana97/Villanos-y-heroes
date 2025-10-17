import { Injectable, inject } from "@angular/core";

import { AuthLogin } from "../interfaces/auth-login.interface";
import { HttpClient } from '@angular/common/http';
import { map, Observable } from "rxjs";
import { TokenStorageService } from "../../../shared/services/token-storage.service";
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  readonly API_ENDPOINT = "http://localhost:9000/user";
  readonly #httpClient = inject(HttpClient);
  readonly #tokenStorageService = inject(TokenStorageService);// token storage service
 // Simula un backend 
  login(user: AuthLogin): Observable<AuthLogin> {
    return this.#httpClient
    .post<AuthLogin>(`${this.API_ENDPOINT}/login`, user)// peticion post al endpoint de login
    .pipe(// Guardar el token en el localStorage , pipe para transformar la respuesta
      map((resp: any) => {// map para transformar la respuesta
      this.#tokenStorageService.token = resp.token;
      return resp;
    }));
  }

  register(user: AuthLogin): Observable<AuthLogin> {
    return this.#httpClient.post<AuthLogin>(`${this.API_ENDPOINT}/register`, user);
  }
}