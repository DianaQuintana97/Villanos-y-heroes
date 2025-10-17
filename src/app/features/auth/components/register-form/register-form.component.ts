import { Component, inject, output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { AuthLogin } from '../../interfaces/auth-login.interface';

@Component({
  selector: 'app-register-form',
  imports: [ReactiveFormsModule],
  templateUrl: './register-form.component.html',
})
export class RegisterFormComponent {
  sendRegister = output<AuthLogin>();//evento de salida
  readonly #formBuilder = inject(FormBuilder);//inyeccion de dependencias
  public message = '';

  //definicion del formulario reactivo
  public registerForm: FormGroup = this.#formBuilder.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });


  register() {
    if(this.registerForm.invalid){
      this.message = "Please correct all errors and resubmit the form";
    }else{
      const register: AuthLogin  = this.registerForm.value;//capturamos los valores del formulario
      this.sendRegister.emit(register);//emitimos el evento con los datos del formulario
    }
  }
}