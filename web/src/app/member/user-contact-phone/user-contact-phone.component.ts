import {Component, Input} from '@angular/core';
import {UserService} from "../../../service/user.service";

/**
 * 手机号组件
 */
@Component({
  selector: 'user-contact-phone',
  templateUrl: './user-contact-phone.component.html',
  styleUrls: ['./user-contact-phone.component.css']
})
export class UserContactPhoneComponent {

  authorities = ['ROLE_ADMIN', 'user:getContactPhone'];

  @Input()
  user = {} as { id: number; contactPhone: string; dirtyContactPhone: string };

  constructor(private userService: UserService) {
  }

  onShowContactPhone(id: number): void {
    this.userService.getContactPhone(id).subscribe((data) => {
      this.user.contactPhone = data;
    });
  }
}
