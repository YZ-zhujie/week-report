import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {AbstractControl, FormControl, FormGroup, ValidationErrors, Validators} from '@angular/forms';
import {CommonValidator} from '../../../common/validator/common-validator';
import {UserService} from '../../../service/user.service';
import {CommonService} from "../../../service/common-service";

@Component({
  selector: 'app-password-change',
  templateUrl: './password-change.component.html',
  styleUrls: ['./password-change.component.css']
})
export class PasswordChangeComponent implements OnInit {
  formGroup: FormGroup;

  constructor(private route: ActivatedRoute,
              private router: Router,
              private commonValidator: CommonValidator,
              private userService: UserService,
              private commonService: CommonService) {
  }

  ngOnInit(): void {
    this.formGroup = new FormGroup({
      oldPassword: new FormControl<string>('', [Validators.required], this.commonValidator.oldPasswordValidator()),
      newPassword: new FormControl<string>('', [Validators.minLength(6), Validators.maxLength(20)]),
      newPasswordAgain: new FormControl<string>('', [Validators.minLength(6), Validators.maxLength(20)])
    }, {validators: this.commonValidator.passwordMatchValidator});
  }

  onSubmit() {
    const oldPassword = this.formGroup.get('oldPassword').value;
    const newPassword = this.formGroup.get('newPassword').value;
    this.userService.updatePassword(newPassword, oldPassword).subscribe({
      next: () => {
        this.commonService.success(() => {
          this.onClose();
        }, '修改成功');
      },
      error: () => {
        this.commonService.error(() => {
        }, '修改失败');
      }
    });
  }

  onClose() {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  /**
   * 同步验证
   * 验证 电话号码 的格式
   */
  contactPhone(control: AbstractControl): ValidationErrors | null {
    const phone = control.value;
    if (/^1\d{10}$/.test(phone)) {
      return null;
    }
    return phone === '' ? {required: '电话号码为空'} : {phone: '电话号码格式不符合'};
  }

}
