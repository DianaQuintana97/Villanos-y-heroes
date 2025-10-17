import { computed, Injectable, signal } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
// Servicio para manejar el token en el localStorage
export class TokenStorageService {
    #isLogin = signal<boolean>(false); // señal para el estado de login
    readonly islogin = computed(() => this.#isLogin());
    #token = localStorage.getItem('herores-token') || '';// obtener el token del localStorage
    // Si ya existe un token, se considera que el usuario está logueado
    constructor() {
        if (this.token) {
            this.#isLogin.set(true);
        }
    }
    // Guardar el token en el localStorage
    set token(token: string) {
        this.#token = token;
        localStorage.setItem('herores-token', token);
        const logged =  (token !== '');
        this.#isLogin.set(logged);
    }

    get token(): string {
        return this.#token;
    }

    logout() {
        this.token = '';// eliminar el token
    }

}