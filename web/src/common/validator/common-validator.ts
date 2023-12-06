import {AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn} from "@angular/forms";
import {map, Observable, of } from "rxjs";
import {Injectable} from "@angular/core";
import {UserService} from "../../service/user.service";

@Injectable({
  providedIn: "root"
})
export class CommonValidator {
  static userService: UserService;

  constructor(userService: UserService,){
    CommonValidator.userService = userService;
  }



  /**
   * 规定名称长度
   */
  lengthRangeValidator(minLength: number, maxLength?: number): ValidatorFn {
    return (control: AbstractControl): { [key: string]: boolean } | null => {
      const value = control.value as string;

      if (value && (value.length < minLength || value.length > maxLength)) {
        if (value.length < minLength) {
          return { 'minlength': true };
        }
        else {
          return { 'maxlength': true };
        }
      }

      return null;
    };
  }

  /**
   * 指定长度
   */
  exactLengthValidator(exactLength: number): ValidatorFn {
    return (control: AbstractControl): { [key: string]: boolean } | null => {
      const value = control.value as string;

      if (value && value.length !== exactLength) {
        return { 'exactLength': true };
      }

      return null;
    };
  }









  /**
   * 同步验证
   * 验证 电话号码 的格式
   */
  phone(control: AbstractControl): ValidationErrors | null {
    const phone = control.value;
    if (/^1\d{10}$/.test(phone)) {
      return null;
    }
    return phone === '' ? {required: '电话号码为空'} : {phone: '电话号码格式不符合'};
  }

  /**
   * 同步验证
   * 验证 学号的格式
   */
  username(control: AbstractControl): ValidationErrors | null {
    const studentNumber = control.value;
    if (/\d{10}$/.test(studentNumber)) {
      return null;
    }
    return {phone: '学号格式不符合！'};
  }

  /**
   * 验证2次密码是否相等
   */
  passwordMatchValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
    const newPassword = control.get('newPassword');
    const newPasswordAgain = control.get('newPasswordAgain');
    return newPassword && newPasswordAgain && newPassword.value === newPasswordAgain.value ? null : {
      passwordMismatch: true
    };
  };

  /**
   * 验证原密码是否正确
   */
  oldPasswordValidator(): AsyncValidatorFn {
    return (ctrl: AbstractControl): Promise<ValidationErrors | null> | Observable<ValidationErrors | null> => {
      return CommonValidator.userService.checkPasswordIsRight(ctrl.value)
        .pipe(map(data => {
          return data ? {passwordError: true} : null;
        }));
    };
  }



  /**
   * 用户的用户名是否存在
   */
  userUniqueUsername(initValue?: string): (control: AbstractControl) => Observable<ValidationErrors | null> {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      const username = control.value;
      console.log('username', username)
      if (username === '' || username?.trim() === initValue) {
        return of(null);
      }
      return CommonValidator.userService.existsByUsername(username)
        .pipe(map(data => {
          return data ? {uniqueUsername: data} : null;
        }));
    };
  }

  /**
   * 用户手机号是否已经存在
   */
  userUniqueContactPhone(initValue?: string): (control: AbstractControl) => Observable<ValidationErrors | null> {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      const contactPhone = control.value;
      if (contactPhone === '' || contactPhone?.trim() === initValue) {
        return of(null);
      }
      return CommonValidator.userService.contactPhoneExist(contactPhone)
        .pipe(map(data => {
          return data ? {uniqueContactPhone: data} : null;
        }));
    };
  }
}
