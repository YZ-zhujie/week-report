import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup} from "@angular/forms";
import {User} from "../../../entity/user";
import {Role} from "../../../entity/role";
import {UserService} from "../../../service/user.service";
import {ActivatedRoute, Router} from "@angular/router";
import {CommonService} from "../../../service/common-service";

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.css']
})
export class AddComponent implements OnInit {

  constructor(private userService: UserService,
              private route: ActivatedRoute,
              private router: Router,
              private commonService: CommonService) {
  }


  formGroup  = new FormGroup({
    name: new FormControl<string>(''),
    username: new FormControl<string>(''),
    contactPhone: new FormControl<string>(''),
    role: new FormControl<Role>(null),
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
