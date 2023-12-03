import {Directive, Input, OnInit, TemplateRef, ViewContainerRef} from '@angular/core';
import {UserService} from '../../service/user.service';
import {Subject, takeUntil} from "rxjs";

/**
 * any权限指令
 */
@Directive({
  selector: '[appAnyAuthority]'
})
export class AnyAuthorityDirective implements OnInit {
  private ngUserSubject$ = new Subject<void>();
  private showing = false;
  constructor(private readonly templateRef: TemplateRef<any>,
              private viewContainer: ViewContainerRef,
              private userService: UserService) {
  }

  @Input('appAnyAuthority') authorities: string[];

  ngOnInit(): void {
    this.userService.getCurrentLoginUser$().pipe(takeUntil(this.ngUserSubject$)).subscribe((user => {
      if (!this.showing && user && this?.authorities.includes(user.role.name)) {
        this.showing = true;
        this.viewContainer.createEmbeddedView(this.templateRef);
      } else if (this.showing) {
        this.showing = false;
        this.viewContainer.clear();
      }
    }));
  }

  ngOnDestroy(): void {
    this.ngUserSubject$.next();
    this.ngUserSubject$.complete();
  }
}
