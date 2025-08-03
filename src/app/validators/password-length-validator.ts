import {BaseValidator} from "./base-validator";

export class  PasswordLengthValidator extends BaseValidator {
  protected handle(value: any): string | null {
    return typeof value === 'string' && value.length < 8
      ? 'Contraseña muy corta'
      : null;
  }
}
