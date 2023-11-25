import {Component, OnInit} from '@angular/core';
import {User} from "../../../entity/user";
import {Router} from "@angular/router";
import {UserService} from "../../../service/user.service";
import {BaseComponent} from "../../../share/component/base-component";
import {takeUntil} from "rxjs";
import {environment} from 'src/environments/environment';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent extends BaseComponent implements OnInit {
  
  currentUser: User;
  
  environment = environment;
  
  
  constructor(private router: Router,
              private userService: UserService) {
    super();
  }
  
  ngOnInit(): void {
    this.userService.getCurrentLoginUser$()
      .pipe(takeUntil(this.ngOnDestroy$))
      .subscribe({
        next: (user) => {
          this.currentUser = user;
        }
      });
  }
  
  onLogout(): void {
    this.userService.logout()
      .subscribe({
        next: () => {
          this.router.navigateByUrl('login').then();
        }, error: () => {
          this.router.navigateByUrl('login').then();
        }
      });
  }
  
}
