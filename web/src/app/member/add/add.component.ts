import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {User} from "../../../entity/user";
import {Role} from "../../../entity/role";
import {UserService} from "../../../service/user.service";
import {ActivatedRoute, Router} from "@angular/router";
import {CommonService} from "../../../service/common-service";
import {CommonValidator} from "../../../common/validator/common-validator";

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.css']
})
export class AddComponent implements OnInit {

  constructor(private userService: UserService,
              private route: ActivatedRoute,
              private router: Router,
              private commonService: CommonService,
              private commonValidator: CommonValidator) {
  }


  formGroup  = new FormGroup({
    name: new FormControl<string>('', Validators.required),
    username: new FormControl<string>('', [Validators.required, this.commonValidator.username], [this.commonValidator.userUniqueUsername()]),
    contactPhone: new FormControl<string>('', [Validators.required, this.commonValidator.phone], this.commonValidator.userUniqueContactPhone()),
    role: new FormControl<Role>(null, Validators.required),
  });

  ngOnInit(): void {
  }

  onSubmit() {
    const user = this.formGroup.value as User;

    this.userService.addAction(user).subscribe({
      next: () => {
        this.commonService.success(() => {
          this.onClose();
        }, '添加成功');
      }, error: (err) => {
        this.commonService.error(() => {
          this.onClose();
        }, '', '添加失败', err);
      }
    });
  }

  onClose() {
    this.router.navigate(['../'], {relativeTo: this.route})
  }
}
