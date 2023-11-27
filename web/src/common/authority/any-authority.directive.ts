import {Directive, Input, OnInit, TemplateRef, ViewContainerRef} from '@angular/core';
import {UserService} from '../../service/user.service';

/**
 * any权限指令
 */
@Directive({
  selector: '[appAnyAuthority]'
})
export class AnyAuthorityDirective implements OnInit {
  private showing = false;
  constructor(private readonly templateRef: TemplateRef<any>,
              private viewContainer: ViewContainerRef,
              private userService: UserService) {
  }

  @Input('appAnyAuthority') authorities: string[];

  ngOnInit(): void {
    const currentUser = this.userService.currentLoginUser;
    if (currentUser) {
      if (this.authorities.map(v => v.toUpperCase()).includes(currentUser.role?.name.toUpperCase())) {
        if (!this.showing) {
          this.viewContainer.createEmbeddedView(this.templateRef);
          this.showing = true;
        }
      }
    } else if (this.showing) {
      this.showing = false;
      this.viewContainer.clear();
    }
  }
}
