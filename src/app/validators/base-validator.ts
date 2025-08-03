 export abstract class BaseValidator {
    protected next: BaseValidator | null = null;
    protected abstract handle(value:any):string | null ;
    setNext(next: BaseValidator ): BaseValidator {
      this.next = next;
      return next;
    }

    validate(value:any):string | null {
      const result = this.handle(value)
      return result ?? this.next?.validate(value) ?? null;
    }
 }
