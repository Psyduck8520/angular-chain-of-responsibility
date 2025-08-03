import { Component } from '@angular/core';
import { RequiredValidator } from './validators/required-validator';
import { EmailFormatValidator } from './validators/email-format-validator';
import { PasswordLengthValidator } from './validators/password-length-validator';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'angular-chain-of-responsibility';
  email:string =  '';
  password:string =  '';

  emailError: string | null = null;
  passwordError: string | null = null;

  validateForm(){
    //Cadena de validación para email
     const emailValidator  = new RequiredValidator();
     emailValidator.setNext(new EmailFormatValidator());

     //Cadena de validación para  password
      const passwordValidator = new RequiredValidator();
      passwordValidator.setNext(new PasswordLengthValidator());

      //Ejecutar validaciones
      this.emailError = emailValidator.validate(this.email);
      this.passwordError = passwordValidator.validate(this.password);

  }
}
