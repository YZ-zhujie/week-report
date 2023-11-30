import {Directive, Input, OnDestroy, OnInit, TemplateRef, ViewContainerRef} from '@angular/core';
import {first, Subject, takeUntil} from 'rxjs';
import {UserService} from '../../service/user.service';

/**
 * 权限指令
 */
@Directive({
  selector: '[appAuthority]'
})
export class AuthorityDirective implements OnInit, OnDestroy {
  @Input('appAuthority') authority: string;

  private ngUserSubject$ = new Subject<void>();
  private showing = false;

  constructor(private templateRef: TemplateRef<any>,
              private viewContainer: ViewContainerRef,
              private userService: UserService) {
  }

  ngOnInit(): void {
    this.userService.getCurrentLoginUser$().pipe(takeUntil(this.ngUserSubject$)).subscribe((user => {
      if (!this.showing && user && user?.role?.name?.toUpperCase() === this?.authority.toUpperCase()) {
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
