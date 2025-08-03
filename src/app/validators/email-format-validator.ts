import {BaseValidator} from "./base-validator";

export class  EmailFormatValidator extends  BaseValidator{
   protected handle(value: any): string | null {
     return !/^\S+@\S+\.\S+$/.test(value) ? 'Email inválido' : null;
   }
}
