import { Component, ResourceStatus, computed, effect, inject, signal } from '@angular/core';

import { AuthLogin } from '../../interfaces/auth-login.interface';
import { AuthService } from '../../services/auth.services';
import { HttpErrorResponse } from '@angular/common/http';
import { LoginFormComponent } from '../../components/login-form/login-form.component';
import { NEVER } from 'rxjs';
import { Router } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { HEROES_PAGES } from '../../../heroes/heroes.routes';

@Component({
  selector: 'app-login',
  imports: [LoginFormComponent],
  template: `
<div class="flex flex-col items-center bg-cyan-500">
  <h3 class="text-2xl font-bold text-white">Login Page!</h3>
  <app-login-form (sendLogin)="login($event)" />
  <h3 class="text-white">{{ errorMessage }}</h3>
</div>`,
})
export class LoginComponent {
  readonly #authService = inject(AuthService);//inyección del servicio de autenticación
  readonly #router = inject(Router);//inyección del router para navegación
  public errorMessage = "";
  readonly loginSignal = signal<AuthLogin>({ username: '', password: '' });//señal para almacenar los datos de login
  readonly loginResource = rxResource({
    request: () => this.loginSignal(),
    loader: () => this.#isLoginEmpty(this.loginSignal()) ? NEVER : this.#authService.login(this.loginSignal()),
  });//recurso reactivo para manejar el proceso de login basado en la señal loginSignal 


  errorLoginEffect = effect(() => {
    if(this.loginResource.error()){
       this.errorMessage = (this.loginResource.error() as HttpErrorResponse).error.msg;
    }
  });//efecto para manejar errores de login y actualizar el mensaje de error

    isLoginResourceCompleted = computed(() => this.loginResource.status() === ResourceStatus.Resolved);//computado para verificar si el recurso de login se ha completado

  navigateEffect = effect(() => {
    if(this.isLoginResourceCompleted()){
      this.#router.navigate([HEROES_PAGES.HERO]);
    }
  });//efecto para navegar a la página principal de héroes tras un login exitoso

  #isLoginEmpty(login: AuthLogin): boolean {
    return login.username === '' || login.password === '';
  }

  login(login: AuthLogin){
    this.loginSignal.set(login);
  }

}