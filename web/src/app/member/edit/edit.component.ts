import {Component, OnInit} from '@angular/core';
import {UserService} from "../../../service/user.service";
import {ActivatedRoute, Router} from "@angular/router";
import {CommonService} from "../../../service/common-service";
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {Role} from "../../../entity/role";
import {User} from "../../../entity/user";
import {filter, map, skip, takeUntil} from "rxjs";
import {BaseComponent} from "../../../share/component/base-component";
import {CommonValidator} from "../../../common/validator/common-validator";

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.css']
})
export class EditComponent extends BaseComponent implements OnInit {
  user: User;
  formGroup: FormGroup;
  id: number;

  key = {
    name: 'name',
    username: 'username',
    role: 'role',
    contactPhone: 'contactPhone'
  }

  constructor(private userService: UserService,
              private route: ActivatedRoute,
              private router: Router,
              private commonService: CommonService,
              private commonValidator: CommonValidator) {
    super();
  }

  ngOnInit(): void {
    this.initFromGroup();
    this.route.params.pipe(filter(v => v.hasOwnProperty('id')))
      .subscribe(v => {
          this.id = +v['id'];
          this.userService.getById(this.id);
        }
      );
    this.initDetail();
  }

  initFromGroup(): void {
     this.formGroup = new FormGroup({
      name: new FormControl<string>('', Validators.required),
      username: new FormControl<string>('', [Validators.required, this.commonValidator.username]),
      contactPhone: new FormControl<string>('', [Validators.required, this.commonValidator.phone]),
      role: new FormControl<Role>(null, Validators.required),
    });
  }

  initDetail(): void {
    this.userService.select(UserService.getById).pipe(takeUntil(this.ngOnDestroy$))
      .subscribe((value => {
        if (value !== null) {
          this.user = value;
          if (this.user) {
            this.setFormGroup();
          }
        }
      }))
  }

  onSubmit() {
    const user = this.formGroup.value as User;
    this.userService.updateAction(this.id, user).subscribe({
      next: () => {
        this.commonService.success(() => {
          this.onClose();
        }, '修改成功');
      }, error: (err) => {
        this.commonService.error(() => {
          this.onClose();
        }, '', '修改失败', err);
      }
    });
  }

  onClose() {
    this.router.navigate(['../../'], {relativeTo: this.route})
  }


  setFormGroup(): void {
    this.formGroup.get(this.key.name).setValue(this.user.name);
    this.formGroup.get(this.key.username).setValue(this.user.username);
    this.formGroup.get(this.key.role).setValue(this.user.role);
    this.formGroup.get(this.key.contactPhone).setValue(this.user.contactPhone);

    this.formGroup.get(this.key.username).addAsyncValidators(this.commonValidator.userUniqueUsername(this.user.username));
    this.formGroup.get(this.key.contactPhone).addAsyncValidators(this.commonValidator.userUniqueContactPhone(this.user.contactPhone));
  }

}
