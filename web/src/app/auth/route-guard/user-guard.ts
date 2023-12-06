import {Injectable} from "@angular/core";
import {
  ActivatedRoute,
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree
} from "@angular/router";
import {filter, map, Observable, switchMap} from "rxjs";
import {CommonService} from "../../../service/common-service";
import {UserService} from "../../../service/user.service";
import {Location} from "@angular/common";

@Injectable({
  providedIn: 'root'
})
export class UserGuard implements CanActivate {
  
  constructor(private commonService: CommonService,
              private route: ActivatedRoute,
              private userService: UserService,
              private location: Location) {
  }
  
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.userService.getCurrentLoginUser$().pipe(
      switchMap(user => {
        return this.route.params.pipe(
          map(params => {
            const contextId = route.paramMap.get('contextId');
            const questionMarkIndex = contextId.indexOf('?');
            const userId = questionMarkIndex !== -1 ? contextId.substring(questionMarkIndex + 1) : null ;
            const match = contextId.match(/(\d+)$/); // 正则表达式匹配最后的数字
            
            if (user.role.name === 'role_user') {
              if (userId !== user.id.toString()) {
                this.commonService.error(() => {
                  this.location.back();
                }, '当前没有权限访问');
                return false;
              } else {
                return true;
              }
            } else {
              return true;
            }
          })
        );
      })
    );
  }
}
