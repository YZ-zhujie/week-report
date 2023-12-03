import {Component, OnInit} from '@angular/core';
import {FormGroup, UntypedFormBuilder, Validators} from "@angular/forms";
import {ActivatedRoute, Router} from "@angular/router";
import {UserService} from "../../../service/user.service";
import {CommonValidator} from "../../../common/validator/common-validator";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  /** 登录表单对象 */
  loginForm: FormGroup;

  /** 错误信息 */
  errorInfo: string | undefined;

  constructor(
    private builder: UntypedFormBuilder,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private userService: UserService,
    private commonValidator: CommonValidator
  ) {
    /** 创建登录表单 */
    this.loginForm = this.builder.group({
      username: ['', [Validators.minLength(10),
        Validators.maxLength(10),
        Validators.pattern('\\d+'),
        Validators.required, this.commonValidator.userUniqueUsername]],
      password: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.errorInfo = '';
    this.loginForm.valueChanges
      .subscribe(() => {
        this.errorInfo = '';
      });
  }

  login(): void {
    const user = {
      username: this.loginForm.get('username').value as string,
      password: this.loginForm.get('password').value as string,
    };

    this.userService.login(user)
      .subscribe({
        next: () => {
          this.userService.initCurrentLoginUser(() => {
            this.router.navigateByUrl('dashboard').then();
          });
        }, error: (err) => {
          console.log('发生错误', err);
          this.errorInfo = '登录失败，请检查您填写的信息是否正确';
        }
      });
  }
}
