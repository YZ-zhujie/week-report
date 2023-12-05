import {Component, Input} from '@angular/core';
import {UserService} from "../../../service/user.service";

@Component({
  selector: 'app-user-phone',
  templateUrl: './user-phone.component.html',
  styleUrls: ['./user-phone.component.css']
})
export class UserPhoneComponent {
  @Input()
  user = {} as { id: number; phone: string; dirtyPhone: string };

  constructor(private userService: UserService) {
  }

  /**
   * 显示完整的手机号
   * @param id 患者id
   */
  onShowPhone(id: number) {
    this.userService.getPhone(id).subscribe((data) => {
      this.user.phone = data;
    });
  }
}
