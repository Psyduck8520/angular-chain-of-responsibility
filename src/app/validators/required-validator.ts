import {BaseValidator} from "./base-validator";

export class RequiredValidator  extends  BaseValidator{
  protected handle(value:any):string | null {
    return !value ? 'Campo obligatorio' : null;
  }
}
