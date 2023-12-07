import {Injectable} from "@angular/core";
import {ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree} from "@angular/router";
import {map, Observable} from "rxjs";
import {UserService} from "../../../service/user.service";
import {CommonService} from "../../../service/common-service";
import {Location} from "@angular/common";

@Injectable({
  providedIn: 'root'
})
export class RouteGuard implements CanActivate {
  
  constructor(private router: Router,
              private userService: UserService,
              private commonService: CommonService,
              private location: Location) {
  }
  
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.userService.getCurrentLoginUser$().pipe(map(user => {
      if (user?.role?.name !== 'role_user') {
        return true;
      } else {
        this.commonService.error(() => {
          this.location.back()
        }, "当前没有权限访问")
        return false;
      }
    }));
  }
}
