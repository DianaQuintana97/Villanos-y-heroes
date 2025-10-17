import { AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn } from "@angular/forms";
//lista de nombres inválidos
const INVALID_NAME = ["lovelace", "hopper", "ritchie", "hamilton", "knuth"];
//validador asíncrono personalizado
//AsyncValidatorFn: es el tipo que Angular espera para validadores asíncronos (devuelven una Promise o un Observable).
//control: AbstractControl: es el campo del formulario que se está validando
  export const heroNameValidator: AsyncValidatorFn = async (control: AbstractControl): Promise<ValidationErrors | null> => {
    const forbidden = INVALID_NAME.includes(control.value.toLowerCase());
    return forbidden ? { heroNameValid: { value: control.value } }: null;
  };