import {OnDestroy, Pipe, PipeTransform} from '@angular/core';
import {UserService} from "../../service/user.service";
import {Subject} from 'rxjs';

/**
 * 角色权限管道
 */
@Pipe({
  name: 'hasAuthority'
})
export class HasAuthorityPipe implements PipeTransform, OnDestroy {
  private ngUserSubject$ = new Subject<void>();
  private hasAuthority = false;
  constructor(private userService: UserService) {
  }

  transform(value: string): boolean {
    this.hasAuthority = this.userService.currentLoginUser?.role.name.toUpperCase() === value.toUpperCase();
    return this.hasAuthority;
  }

  ngOnDestroy(): void {
    this.ngUserSubject$.next();
    this.ngUserSubject$.complete();
  }

}
